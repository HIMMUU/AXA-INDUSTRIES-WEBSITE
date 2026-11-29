import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { OrderStatus, ProductStatus, Prisma } from '@axa/db';
import { OrdersRepository } from './repositories/orders.repository';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { CheckoutOrderDto } from './dto/checkout-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    private readonly ordersRepository: OrdersRepository,
    private readonly prisma: PrismaService
  ) {}

  async getOrders(params: {
    page?: number;
    limit?: number;
    q?: string;
    status?: OrderStatus;
    customerId?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) {
    return this.ordersRepository.findOrders(params);
  }

  async getOrderById(id: string) {
    const order = await this.ordersRepository.findById(id);
    if (!order) {
      throw new NotFoundException(`Order with ID "${id}" not found`);
    }
    return order;
  }

  async createOrder(dto: CreateOrderDto) {
    // Verify customer exists
    const customer = await this.prisma.customer.findUnique({
      where: { id: dto.customerId }
    });
    if (!customer) {
      throw new BadRequestException(`Customer with ID "${dto.customerId}" not found`);
    }

    // Verify products & compute prices
    const productIds = dto.items.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } }
    });

    const productMap = new Map(products.map((p) => [p.id, p]));

    let calculatedTotal = 0;
    const resolvedItems = dto.items.map((item) => {
      const product = productMap.get(item.productId);
      if (!product) {
        throw new BadRequestException(`Product with ID "${item.productId}" not found`);
      }
      const itemPrice = item.price !== undefined ? item.price : Number(product.price);
      calculatedTotal += itemPrice * item.quantity;

      return {
        productId: item.productId,
        quantity: item.quantity,
        price: itemPrice
      };
    });

    const orderNumber = await this.ordersRepository.generateOrderNumber();

    return this.ordersRepository.createOrder({
      ...dto,
      items: resolvedItems,
      orderNumber,
      totalAmount: calculatedTotal
    });
  }

  async createCheckoutOrder(dto: CheckoutOrderDto) {
    const phoneDigits = dto.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      throw new BadRequestException('Enter a valid phone number.');
    }
    const normalizedPhone = dto.phone.trim().replace(/[^\d+]/g, '');
    const address = [dto.addressLine1, dto.addressLine2, dto.city, dto.state, dto.postalCode, dto.country]
      .filter(Boolean)
      .join(', ');

    return this.prisma.$transaction(async (tx) => {
      const productIds = dto.items.map((item) => item.productId);
      const products = await tx.product.findMany({
        where: {
          id: { in: productIds },
          status: ProductStatus.PUBLISHED,
          deletedAt: null
        },
        select: { id: true, price: true }
      });

      if (products.length !== productIds.length) {
        throw new BadRequestException('One or more selected products are unavailable. Refresh the catalogue and try again.');
      }

      const productMap = new Map(products.map((product) => [product.id, product]));
      const orderItems = dto.items.map((item) => {
        const product = productMap.get(item.productId);
        if (!product) {
          throw new BadRequestException('One or more selected products are unavailable. Refresh the catalogue and try again.');
        }
        return {
          productId: product.id,
          quantity: item.quantity,
          price: product.price
        };
      });
      const totalAmount = orderItems.reduce(
        (sum, item) => sum.plus(item.price.mul(item.quantity)),
        new Prisma.Decimal(0)
      );

      const customer = await tx.customer.upsert({
        where: { phone: normalizedPhone },
        create: {
          name: dto.name.trim(),
          company: dto.company?.trim() || null,
          phone: normalizedPhone,
          email: dto.email.trim().toLowerCase(),
          gst: dto.gst?.trim() || null,
          addressLine1: dto.addressLine1.trim(),
          addressLine2: dto.addressLine2?.trim() || null,
          city: dto.city.trim(),
          state: dto.state.trim(),
          country: dto.country.trim(),
          postalCode: dto.postalCode.trim(),
          address,
          status: 'ACTIVE',
          deletedAt: null
        },
        update: {
          name: dto.name.trim(),
          company: dto.company?.trim() || null,
          email: dto.email.trim().toLowerCase(),
          gst: dto.gst?.trim() || null,
          addressLine1: dto.addressLine1.trim(),
          addressLine2: dto.addressLine2?.trim() || null,
          city: dto.city.trim(),
          state: dto.state.trim(),
          country: dto.country.trim(),
          postalCode: dto.postalCode.trim(),
          address,
          status: 'ACTIVE',
          deletedAt: null
        },
        select: { id: true }
      });

      const orderCount = await tx.order.count();
      const orderNumber = `ORD-${new Date().getFullYear()}-${(orderCount + 1).toString().padStart(5, '0')}`;
      const checkoutNote = 'Storefront checkout request. Online payment was not collected.';
      const notes = dto.notes?.trim()
        ? `${checkoutNote}\n\nCustomer note: ${dto.notes.trim()}`
        : checkoutNote;

      return tx.order.create({
        data: {
          orderNumber,
          customerId: customer.id,
          totalAmount,
          status: OrderStatus.PENDING,
          notes,
          items: {
            create: orderItems
          }
        },
        select: {
          id: true,
          orderNumber: true,
          totalAmount: true,
          status: true,
          createdAt: true
        }
      });
    });
  }

  async updateOrder(id: string, dto: UpdateOrderDto) {
    await this.getOrderById(id);
    return this.ordersRepository.updateOrder(id, dto);
  }

  async updateStatus(id: string, status: OrderStatus) {
    await this.getOrderById(id);
    return this.ordersRepository.updateStatus(id, status);
  }

  async deleteOrder(id: string) {
    await this.getOrderById(id);
    await this.ordersRepository.softDeleteOrder(id);
    return {
      success: true,
      message: `Order "${id}" soft-deleted successfully`
    };
  }

  async bulkActions(dto: { ids: string[]; action: 'delete' | 'confirm' | 'complete' | 'cancel' }) {
    if (!dto.ids || dto.ids.length === 0) {
      throw new BadRequestException('No order IDs provided for bulk action');
    }

    switch (dto.action) {
      case 'delete':
        await this.ordersRepository.softDeleteBulk(dto.ids);
        return { success: true, message: `Soft-deleted ${dto.ids.length} orders` };
      case 'confirm':
        await this.ordersRepository.updateBulkStatus(dto.ids, OrderStatus.CONFIRMED);
        return { success: true, message: `Updated ${dto.ids.length} orders to CONFIRMED` };
      case 'complete':
        await this.ordersRepository.updateBulkStatus(dto.ids, OrderStatus.COMPLETED);
        return { success: true, message: `Updated ${dto.ids.length} orders to COMPLETED` };
      case 'cancel':
        await this.ordersRepository.updateBulkStatus(dto.ids, OrderStatus.CANCELLED);
        return { success: true, message: `Updated ${dto.ids.length} orders to CANCELLED` };
      default:
        throw new BadRequestException(`Unknown bulk action "${dto.action}"`);
    }
  }

  async exportOrdersCsv(dto?: { ids?: string[]; status?: OrderStatus }) {
    const where: any = { deletedAt: null };
    if (dto?.ids && dto.ids.length > 0) where.id = { in: dto.ids };
    if (dto?.status) where.status = dto.status;

    const orders = await this.prisma.order.findMany({
      where,
      include: { customer: true, items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    });

    const headers = ['Order Number', 'Customer Name', 'Phone', 'Email', 'Total Amount', 'Status', 'Item Count', 'Created At'];
    const rows = orders.map((o) => [
      `"${o.orderNumber}"`,
      `"${o.customer?.name || ''}"`,
      `"${o.customer?.phone || ''}"`,
      `"${o.customer?.email || ''}"`,
      `"${o.totalAmount}"`,
      `"${o.status}"`,
      `"${o.items.length}"`,
      `"${new Date(o.createdAt).toISOString()}"`
    ]);

    return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  }
}

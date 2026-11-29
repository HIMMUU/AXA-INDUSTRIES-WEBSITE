import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateNested
} from 'class-validator';
import { Type } from 'class-transformer';

export class CheckoutOrderItemDto {
  @ApiProperty({ example: 'uuid-product-id' })
  @IsUUID()
  productId: string;

  @ApiProperty({ example: 2, minimum: 1, maximum: 99 })
  @IsInt()
  @Min(1)
  @Max(99)
  quantity: number;
}

export class CheckoutOrderDto {
  @ApiProperty({ example: 'Alex Mercer' })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({ example: 'AXA Tech Corp' })
  @IsString()
  @IsOptional()
  @Matches(/\S/)
  @MaxLength(150)
  company?: string;

  @ApiProperty({ example: 'alex.mercer@example.com' })
  @IsEmail()
  @MaxLength(254)
  email: string;

  @ApiProperty({ example: '+91 9876543210' })
  @IsString()
  @Matches(/^(?=(?:\D*\d){7,15}$)[+]?[\d\s()-]{7,20}$/)
  phone: string;

  @ApiPropertyOptional({ example: '27AAAAA0000A1Z5', description: 'Optional GSTIN for business billing' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  gst?: string;

  @ApiProperty({ example: '124 Industrial Park, Sector 4' })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(200)
  addressLine1: string;

  @ApiPropertyOptional({ example: 'Near Main Plaza' })
  @IsString()
  @IsOptional()
  @Matches(/\S/)
  @MaxLength(200)
  addressLine2?: string;

  @ApiProperty({ example: 'Mumbai' })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(100)
  city: string;

  @ApiProperty({ example: 'Maharashtra' })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(100)
  state: string;

  @ApiProperty({ example: '400001' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^(?=.*[A-Za-z0-9])[A-Za-z0-9 -]{3,12}$/)
  postalCode: string;

  @ApiProperty({ example: 'India', default: 'India' })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(100)
  country: string;

  @ApiProperty({ type: [CheckoutOrderItemDto], minItems: 1, maxItems: 50 })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(50)
  @ArrayUnique((item: CheckoutOrderItemDto) => item.productId)
  @ValidateNested({ each: true })
  @Type(() => CheckoutOrderItemDto)
  items: CheckoutOrderItemDto[];

  @ApiPropertyOptional({ example: 'Please call before delivery.' })
  @IsString()
  @IsOptional()
  @MaxLength(1000)
  notes?: string;
}

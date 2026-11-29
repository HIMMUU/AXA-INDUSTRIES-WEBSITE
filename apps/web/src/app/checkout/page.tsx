'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Loader2, LockKeyhole, MapPin, PackageCheck } from 'lucide-react';
import { formatCurrency } from '@axa/utils';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useCart } from '@/providers/cart-provider';
import { ApiUrlConfigurationError, getApiBaseUrl } from '@/lib/api-url';

interface CheckoutForm {
  name: string;
  company: string;
  email: string;
  phone: string;
  gst: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  notes: string;
}

interface CheckoutResponse {
  success?: unknown;
  message?: unknown;
  data?: { id?: unknown; orderNumber?: unknown };
}

const initialForm: CheckoutForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  gst: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
  notes: ''
};

function isCheckoutResponse(value: unknown): value is CheckoutResponse {
  return typeof value === 'object' && value !== null;
}

export default function CheckoutPage() {
  const { items: storedItems, subtotal: storedSubtotal, clearCart } = useCart();
  const [isCartHydrated, setIsCartHydrated] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  useEffect(() => {
    setIsCartHydrated(true);
  }, []);

  const items = isCartHydrated ? storedItems : [];
  const subtotal = isCartHydrated ? storedSubtotal : 0;

  const updateField = (field: keyof CheckoutForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || items.length === 0) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const apiUrl = getApiBaseUrl();
      const response = await fetch(`${apiUrl}/v1/orders/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: items.map(({ productId, quantity }) => ({ productId, quantity }))
        })
      });
      const result: unknown = await response.json();

      if (!response.ok || !isCheckoutResponse(result) || result.success !== true) {
        const message =
          isCheckoutResponse(result) && typeof result.message === 'string'
            ? result.message
            : 'We could not submit your order request. Please review your details and try again.';
        throw new Error(message);
      }

      const submittedOrderNumber = result.data?.orderNumber;
      if (typeof submittedOrderNumber !== 'string' || !submittedOrderNumber) {
        throw new Error('The server did not confirm the order reference. Please contact AXA before submitting again.');
      }

      setOrderNumber(submittedOrderNumber);
      clearCart();
    } catch (error) {
      console.error('Checkout submission failed.', error);
      setErrorMessage(
        error instanceof ApiUrlConfigurationError || error instanceof Error
          ? error.message
          : 'We could not submit your order request. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    'mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-white/15 dark:bg-white/5 dark:text-white';
  const labelClassName = 'block text-xs font-semibold text-neutral-700 dark:text-neutral-300';

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0A0A0C] dark:text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        {orderNumber ? (
          <section className="mx-auto max-w-2xl rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center sm:p-12">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" aria-hidden="true" />
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">Request received</p>
            <h1 className="mt-2 text-3xl font-extrabold">Thank you for your order request</h1>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              Your request <strong>{orderNumber}</strong> has been sent to the AXA team. We will confirm final pricing, GST, delivery, availability and payment arrangements with you.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-xl bg-neutral-100 px-4 py-3 text-sm font-semibold dark:bg-white/5">
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              No online payment was collected.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/products" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500">Continue browsing</Link>
              <Link href="/" className="rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold dark:border-white/15">Back to home</Link>
            </div>
          </section>
        ) : items.length === 0 ? (
          <section className="mx-auto max-w-2xl rounded-3xl border border-neutral-200 p-10 text-center dark:border-white/10">
            <PackageCheck className="mx-auto h-12 w-12 text-neutral-400" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-bold">Your cart is empty</h1>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">Add equipment to your cart before continuing to checkout.</p>
            <Link href="/products" className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500">Browse products</Link>
          </section>
        ) : (
          <>
            <Link href="/cart" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300">
              <ArrowLeft className="h-4 w-4" /> Back to cart
            </Link>
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Checkout</p>
              <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Contact & delivery details</h1>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
                Submit your equipment request. AXA will confirm the final quote and payment arrangements directly with you.
              </p>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMessage && (
                  <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
                    {errorMessage}
                  </p>
                )}

                <section className="rounded-2xl border border-neutral-200 p-5 dark:border-white/10 sm:p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs text-white">1</span> Contact information</h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className={labelClassName}>Full name *
                      <input className={inputClassName} autoComplete="name" required maxLength={100} value={form.name} onChange={(event) => updateField('name', event.target.value)} />
                    </label>
                    <label className={labelClassName}>Company / institution
                      <input className={inputClassName} autoComplete="organization" maxLength={150} value={form.company} onChange={(event) => updateField('company', event.target.value)} />
                    </label>
                    <label className={labelClassName}>Email address *
                      <input className={inputClassName} type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={(event) => updateField('email', event.target.value)} />
                    </label>
                    <label className={labelClassName}>Phone number *
                      <input className={inputClassName} type="tel" autoComplete="tel" required pattern="[+]?[0-9 ()-]{7,20}" title="Enter a valid phone number" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} />
                    </label>
                    <label className={`${labelClassName} sm:col-span-2`}>GSTIN (optional, for business billing)
                      <input className={inputClassName} autoComplete="off" maxLength={20} value={form.gst} onChange={(event) => updateField('gst', event.target.value)} />
                    </label>
                  </div>
                </section>

                <section className="rounded-2xl border border-neutral-200 p-5 dark:border-white/10 sm:p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs text-white">2</span><MapPin className="h-4 w-4" aria-hidden="true" /> Delivery address</h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className={`${labelClassName} sm:col-span-2`}>Address line 1 *
                      <input className={inputClassName} autoComplete="address-line1" required maxLength={200} value={form.addressLine1} onChange={(event) => updateField('addressLine1', event.target.value)} />
                    </label>
                    <label className={`${labelClassName} sm:col-span-2`}>Address line 2 / landmark
                      <input className={inputClassName} autoComplete="address-line2" maxLength={200} value={form.addressLine2} onChange={(event) => updateField('addressLine2', event.target.value)} />
                    </label>
                    <label className={labelClassName}>City *
                      <input className={inputClassName} autoComplete="address-level2" required maxLength={100} value={form.city} onChange={(event) => updateField('city', event.target.value)} />
                    </label>
                    <label className={labelClassName}>State / province *
                      <input className={inputClassName} autoComplete="address-level1" required maxLength={100} value={form.state} onChange={(event) => updateField('state', event.target.value)} />
                    </label>
                    <label className={labelClassName}>PIN / postal code *
                      <input className={inputClassName} autoComplete="postal-code" required pattern="[A-Za-z0-9 -]{3,12}" title="Enter a valid postal code" value={form.postalCode} onChange={(event) => updateField('postalCode', event.target.value)} />
                    </label>
                    <label className={labelClassName}>Country *
                      <input className={inputClassName} autoComplete="country-name" required maxLength={100} value={form.country} onChange={(event) => updateField('country', event.target.value)} />
                    </label>
                    <label className={`${labelClassName} sm:col-span-2`}>Order notes / delivery instructions
                      <textarea className={inputClassName} rows={3} maxLength={1000} value={form.notes} onChange={(event) => updateField('notes', event.target.value)} />
                    </label>
                  </div>
                </section>

                <button
                  type="submit"
                  disabled={isSubmitting || items.length === 0}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                  {isSubmitting ? 'Submitting request…' : 'Submit order request'}
                </button>
                <p className="text-center text-xs text-neutral-500">
                  Submitting requests a sales confirmation; it does not charge you or confirm a paid order.
                </p>
              </form>

              <aside className="h-fit rounded-2xl border border-neutral-200 p-5 dark:border-white/10 lg:sticky lg:top-28">
                <h2 className="text-lg font-bold">Order summary</h2>
                <ul className="mt-4 divide-y divide-neutral-200 dark:divide-white/10">
                  {items.map((item) => (
                    <li key={item.productId} className="flex justify-between gap-4 py-3 text-sm">
                      <span className="min-w-0">
                        <span className="block font-semibold">{item.name}</span>
                        <span className="text-xs text-neutral-500">Qty {item.quantity}</span>
                      </span>
                      <span className="shrink-0 font-semibold">{formatCurrency(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-sm dark:border-white/10">
                  <span className="font-semibold">Indicative subtotal</span>
                  <strong>{formatCurrency(subtotal)}</strong>
                </div>
                <p className="mt-2 text-xs text-neutral-500">GST, delivery and final pricing will be confirmed by AXA Industries.</p>
                <div className="mt-5 rounded-xl bg-neutral-100 p-3 text-xs leading-relaxed text-neutral-600 dark:bg-white/5 dark:text-neutral-300">
                  <LockKeyhole className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                  Payment gateway is not enabled. No card, UPI or payment details are requested here.
                </div>
              </aside>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

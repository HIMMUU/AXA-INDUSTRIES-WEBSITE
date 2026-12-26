import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hygiene Equipment, Water Coolers & Vending Machines | AXA Industries',
  description:
    'Browse AXA Industries sanitary napkin vending machines, 2-in-1 combo units, incinerators, Voltas commercial water coolers (80 L to 150 L), and automated vending equipment.',
  alternates: { canonical: 'https://axaindustries.com/products' },
  openGraph: {
    type: 'website',
    url: 'https://axaindustries.com/products',
    title: 'Hygiene Equipment, Water Coolers & Vending Machines | AXA Industries',
    description:
      'Browse AXA Industries sanitary napkin vending machines, 2-in-1 combo units, incinerators, Voltas commercial water coolers (80 L to 150 L), and automated vending equipment.'
  }
};

export default function ProductsLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

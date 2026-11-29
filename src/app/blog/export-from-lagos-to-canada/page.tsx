import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { SocialShare } from '@/components/social-share';
import {
  Plane,
  Clock,
  CheckCircle2,
  MapPin,
  HelpCircle,
  Zap,
  Check,
  Phone,
  Calculator,
  ExternalLink,
  DollarSign,
  XCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'Export from Lagos to Canada: 2026 City Rates, Transit Times & Complete Guide | County Cargo',
  description:
    'Complete 2026 guide to exporting and shipping parcels, dried Nigerian foodstuffs, fashion, personal effects, and commercial cargo from Lagos to Toronto, Calgary, Edmonton, Vancouver, Montreal & across Canada. Value air cargo from ₦15,200/kg (10kg min) and 3–5 day Express.',
  keywords:
    'export from lagos to canada, ship from lagos to canada, lagos to canada cargo rates, lagos to toronto shipping, lagos to calgary cargo, lagos to vancouver air freight, send foodstuff from lagos to canada, county cargo lagos ladipo oshodi',
  alternates: {
    canonical: 'https://countycargo.com/blog/export-from-lagos-to-canada',
  },
  openGraph: {
    title: 'Export from Lagos to Canada: 2026 City Rates, Transit Times & Complete Guide | County Cargo',
    description:
      'Ship cartons, dried Nigerian foodstuffs, fashion, and commercial cargo from our Ladipo-Oshodi, Lagos hub to Toronto, Calgary, Edmonton, Vancouver, Montreal, and nationwide across Canada.',
    url: 'https://countycargo.com/blog/export-from-lagos-to-canada',
    siteName: 'County Cargo',
    type: 'article',
    publishedTime: '2026-11-29T09:30:00.000Z',
    modifiedTime: '2026-11-29T09:30:00.000Z',
    authors: ['County Cargo Lagos & Canada Logistics Team'],
    images: [
      {
        url: 'https://countycargo.com/images/blog/lagos-to-toronto-cargo-freight.jpg',
        width: 1200,
        height: 675,
        alt: 'County Cargo Lagos Hub dispatching international air cargo from Lagos to Toronto and Canada',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Export from Lagos to Canada: 2026 City Rates, Transit Times & Step-by-Step Guide',
    description:
      'Direct Lagos airport air cargo rates to Calgary (₦15,200/kg), Toronto & Ontario (₦15,300/kg), Edmonton (₦15,300/kg), Vancouver (₦15,500/kg), Montreal (₦15,900/kg) & more.',
    images: ['https://countycargo.com/images/blog/lagos-to-toronto-cargo-freight.jpg'],
  },
};

const cityRates = [
  { city: 'Calgary', province: 'Alberta', rate: '₦15,200/kg', tenKg: '₦152,000', transit: '10–15 working days' },
  { city: 'Toronto', province: 'Ontario', rate: '₦15,300/kg', tenKg: '₦153,000', transit: '10–15 working days' },
  { city: 'Ontario (Other Cities)', province: 'Ontario', rate: '₦15,300/kg', tenKg: '₦153,000', transit: '10–15 working days' },
  { city: 'Edmonton', province: 'Alberta', rate: '₦15,300/kg', tenKg: '₦153,000', transit: '10–15 working days' },
  { city: 'Vancouver', province: 'British Columbia', rate: '₦15,500/kg', tenKg: '₦155,000', transit: '10–15 working days' },
  { city: 'Montreal', province: 'Quebec', rate: '₦15,900/kg', tenKg: '₦159,000', transit: '10–15 working days' },
  { city: 'British Columbia (Regional)', province: 'British Columbia', rate: '₦19,100/kg', tenKg: '₦191,000', transit: '10–15 working days' },
  { city: 'Saskatchewan', province: 'Saskatchewan', rate: '₦19,100/kg', tenKg: '₦191,000', transit: '10–15 working days' },
];

const faqs = [
  {
    question: 'How much does it cost to ship cargo from Lagos to Canada in 2026?',
    answer:
      'Value Air Cargo from Lagos to Canada starts from ₦15,200/kg for Calgary, ₦15,300/kg for Toronto, Ontario, and Edmonton, ₦15,500/kg for Vancouver, ₦15,900/kg for Montreal, and ₦19,100/kg for regional British Columbia and Saskatchewan (10kg minimum chargeable weight). For urgent documents and parcels under 10kg, Express Priority Air Courier starts from 0.5kg with delivery in 3–5 working days.',
  },
  {
    question: 'Where is the County Cargo drop-off office in Lagos?',
    answer:
      'Our Lagos export hub is located at Suite F8, Magnet Shopping Plaza, 525 Agege Motor Road, Ladipo-Oshodi, Lagos—minutes from Murtala Muhammed International Airport (LOS). You can also schedule doorstep collection across Ikeja, Victoria Island, Ikoyi, Lekki, Ajah, Surulere, Yaba, Gbagada, and Festac by calling +234 811 000 0421.',
  },
  {
    question: 'How long does air cargo from Lagos to Canada take?',
    answer:
      'Express Priority Air Courier from Lagos to Canadian addresses takes 3–5 working days door-to-door. Consolidated Value Air Cargo takes approximately 10–15 working days from dispatch, covering export clearance at Lagos airport, international transit, Canadian customs clearance, and doorstep delivery.',
  },
  {
    question: 'Can I ship Nigerian foodstuffs and fashion from Lagos to Canada?',
    answer:
      'Yes. Dehydrated Nigerian foodstuffs (garri, yam flour, egusi, ogbono, dried crayfish, smoked dried fish, suya spice, dried pepper, dry zobo) and fashion items (Ankara, Aso-Ebi, ready-to-wear, shoes, bags) are regularly exported from our Lagos hub. All foodstuffs must be completely dry, vacuum- or double-sealed in clear bags, and labelled in English to meet CBSA and CFIA rules.',
  },
  {
    question: 'How is volumetric weight calculated on Lagos to Canada shipments?',
    answer:
      'Airlines charge by whichever is greater: actual scale weight or volumetric weight. Volumetric weight in kilograms is calculated as (Length × Width × Height in cm) ÷ 5,000. Packing clothes, fabrics, and dry foodstuffs tightly in sturdy right-sized cartons keeps your chargeable weight low.',
  },
];

export default function ExportFromLagosToCanadaPage() {
  const articleUrl = 'https://countycargo.com/blog/export-from-lagos-to-canada';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://countycargo.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://countycargo.com/blog' },
          { '@type': 'ListItem', position: 3, name: 'Export from Lagos to Canada', item: articleUrl },
        ],
      },
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: 'How to Export and Ship from Lagos to Canada: 2026 City Rates, Transit Times & Complete Guide',
        description:
          'Complete 2026 guide to exporting parcels, dried Nigerian foodstuffs, fashion, personal effects, and commercial cargo from Lagos to Toronto, Calgary, Edmonton, Vancouver, Montreal, and across Canada.',
        image: 'https://countycargo.com/images/blog/lagos-to-toronto-cargo-freight.jpg',
        datePublished: '2026-11-29T09:30:00.000Z',
        dateModified: '2026-11-29T09:30:00.000Z',
        inLanguage: 'en-CA',
        author: {
          '@type': 'Organization',
          name: 'County Cargo Lagos & Canada Logistics Team',
          url: 'https://countycargo.com',
        },
        publisher: {
          '@type': 'Organization',
          name: 'County Cargo',
          url: 'https://countycargo.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://countycargo.com/county-logo.png',
          },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={schema} />
      <Header />

      <main className="pt-20 sm:pt-24 pb-16">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: 'Export from Lagos to Canada' },
            ]}
          />

          {/* Header */}
          <header className="mt-6 mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Lagos Export Guide &bull; Lagos &rarr; Canada
              </span>
              <span className="text-gray-400 text-xs">&bull;</span>
              <span className="text-gray-500 text-xs flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-primary" /> Updated November 2026
              </span>
              <span className="text-gray-400 text-xs">&bull;</span>
              <span className="text-gray-500 text-xs flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" /> Direct Lagos Airport Rates
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              How to Export and Ship from Lagos to Canada: 2026 City Rates, Transit Times &amp; Complete Guide
            </h1>

            <p className="mt-4 text-lg sm:text-xl text-gray-600 leading-relaxed font-medium">
              Direct air cargo from our Ladipo-Oshodi, Lagos hub to Toronto, Calgary, Edmonton, Vancouver, Montreal, and every Canadian province—with transparent per-kg city rates, CBSA/CFIA foodstuff compliance, and doorstep delivery.
            </p>

            <div className="mt-6">
              <SocialShare
                title="How to Export and Ship from Lagos to Canada: 2026 City Rates, Transit Times & Complete Guide"
                url={articleUrl}
              />
            </div>
          </header>

          {/* Featured 16:9 Image */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-10 shadow-lg border border-gray-100">
            <Image
              src="/images/blog/lagos-to-toronto-cargo-freight.jpg"
              alt="County Cargo Lagos Hub dispatching international air cargo from Lagos to Toronto and across Canada"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>

          {/* Rate Highlights Snapshot */}
          <section className="mb-12 bg-gradient-to-br from-blue-50/80 via-slate-50 to-blue-50/50 border border-blue-200/70 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Lagos to Canada Export Snapshot (2026)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Value Air Cargo</p>
                <p className="text-xl font-extrabold text-primary mt-1">From ₦15,200/kg</p>
                <p className="text-xs text-gray-500 mt-0.5">Min 10kg &bull; 10–15 Days</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Express Courier</p>
                <p className="text-xl font-extrabold text-emerald-700 mt-1">3–5 Days</p>
                <p className="text-xs text-gray-500 mt-0.5">From 0.5kg &bull; Door-to-Door</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Lagos Drop-Off</p>
                <p className="text-xl font-extrabold text-blue-800 mt-1">Ladipo-Oshodi</p>
                <p className="text-xs text-gray-500 mt-0.5">Suite F8, Magnet Plaza</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Canada Delivery</p>
                <p className="text-xl font-extrabold text-amber-700 mt-1">Nationwide</p>
                <p className="text-xs text-gray-500 mt-0.5">Toronto, Calgary, BC &amp; More</p>
              </div>
            </div>
          </section>

          {/* Main Body */}
          <div className="prose prose-lg max-w-none text-gray-700 space-y-10">
            {/* Section 1: Introduction & Lagos Hub */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Fast, Direct Air Export from Lagos to Canada
              </h2>
              <p>
                Lagos is Nigeria&apos;s primary international air gateway, giving exporters, fashion designers in Lekki and Victoria Island, foodstuff merchants in Mile 12 and Oke-Arin, and families across Ikeja, Surulere, and Yaba the lowest per-kilogram air freight rates to Canada. Because shipments depart directly via Murtala Muhammed International Airport (LOS), Lagos consignments skip domestic inter-city transfer fees and move straight into weekly consolidation flights.
              </p>
              <p>
                Whether your recipient lives in the Greater Toronto Area (Toronto, Brampton, Mississauga, Vaughan), Ottawa, Calgary, Edmonton, Vancouver, Montreal, or Saskatoon, <strong>County Cargo</strong> handles inspection, export documentation, Canadian customs brokerage, and postal-code doorstep delivery. Shipping from the Federal Capital Territory instead? Check our{' '}
                <Link href="/blog/export-from-abuja-to-canada" className="text-primary font-semibold hover:underline">
                  Abuja to Canada Shipping Guide
                </Link>
                .
              </p>

              <div className="bg-blue-50 border-l-4 border-primary rounded-r-xl p-6 my-6 not-prose">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-1">
                      County Cargo Lagos Export Hub — Ladipo-Oshodi
                    </h3>
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-1">
                      <strong>Address:</strong> Suite F8, Magnet Shopping Plaza, 525 Agege Motor Road, Ladipo-Oshodi, Lagos 102214
                    </p>
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                      <strong>Telephone / WhatsApp:</strong>{' '}
                      <a href="tel:+2348110000421" className="text-primary font-semibold hover:underline">
                        +234 811 000 0421
                      </a>{' '}
                      &nbsp;|&nbsp; <strong>Hours:</strong> Mon–Fri 9:00 AM – 5:00 PM, Sat 10:00 AM – 2:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: City-Specific Rates Table */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                2026 Lagos to Canada Value Air Cargo Rates by City
              </h2>
              <p>
                Our Value Export tier provides transparent city-specific per-kilogram pricing from Lagos to Canada with a <strong>10 kg minimum chargeable weight</strong> and doorstep delivery across Canadian provinces:
              </p>

              <div className="overflow-x-auto not-prose my-6 rounded-xl border border-gray-200 shadow-xs">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="py-3.5 px-4 font-semibold">Canadian City / Region</th>
                      <th className="py-3.5 px-4 font-semibold">Province</th>
                      <th className="py-3.5 px-4 font-semibold">Lagos Rate / kg</th>
                      <th className="py-3.5 px-4 font-semibold">10 kg Min Total</th>
                      <th className="py-3.5 px-4 font-semibold">Est. Transit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {cityRates.map((row) => (
                      <tr key={row.city} className="hover:bg-blue-50/40 transition-colors">
                        <td className="py-3 px-4 font-semibold text-gray-900">{row.city}</td>
                        <td className="py-3 px-4 text-gray-600">{row.province}</td>
                        <td className="py-3 px-4 font-bold text-primary">{row.rate}</td>
                        <td className="py-3 px-4 text-gray-800">{row.tenKg}</td>
                        <td className="py-3 px-4 text-gray-600">{row.transit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-sm text-gray-600">
                <em>
                  Note: Chargeable weight is whichever is higher between actual scale weight and volumetric weight{' '}
                  <strong>((Length × Width × Height in cm) ÷ 5,000)</strong>. Any Canadian import duties or GST/HST assessed by CBSA depend on declared value and product classification. Calculate your exact shipment cost live on the{' '}
                  <a
                    href="https://ship.countycargo.com/shipping-calculator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:underline"
                  >
                    Ship County Cargo Calculator
                  </a>
                  .
                </em>
              </p>
            </section>

            {/* Section 3: Service Tiers Comparison */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Value Air Cargo vs. Express Priority Courier from Lagos to Canada
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose my-6">
                <div className="bg-white border-2 border-primary/30 rounded-2xl p-6 shadow-sm hover:border-primary transition-colors flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full uppercase">
                      Best Value for 10kg+
                    </span>
                    <Plane className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Value Export Air Cargo</h3>
                  <div className="my-4">
                    <span className="text-3xl font-extrabold text-primary">From ₦15,200</span>
                    <span className="text-gray-500 text-sm"> / kg (Lagos origin)</span>
                    <p className="text-sm text-gray-600 mt-1 font-medium">Direct Lagos airport dispatch &amp; export handling</p>
                  </div>
                  <ul className="space-y-2.5 text-sm text-gray-700 mb-6 flex-grow">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Transit Time:</strong> 10–15 working days</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Minimum Weight:</strong> 10 kg chargeable weight</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Ideal For:</strong> Dried Nigerian foodstuffs, Aso-Ebi &amp; fashion boutiques, skincare/shea butter, family care boxes, and commercial stock</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Delivery:</strong> Tracked doorstep delivery across Canada</span>
                    </li>
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                    <Link href="/shipping-from-nigeria-to-canada">Calculate Lagos to Canada Rate</Link>
                  </Button>
                </div>

                <div className="bg-white border-2 border-emerald-500/30 rounded-2xl p-6 shadow-sm hover:border-emerald-500 transition-colors flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase">
                      Fastest 3–5 Days
                    </span>
                    <Zap className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Express Priority Air Courier</h3>
                  <div className="my-4">
                    <span className="text-3xl font-extrabold text-emerald-700">3–5 Working Days</span>
                    <p className="text-sm text-gray-600 mt-1 font-medium">Priority Doorstep Courier from 0.5 kg / 1 kg</p>
                  </div>
                  <ul className="space-y-2.5 text-sm text-gray-700 mb-6 flex-grow">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Transit Time:</strong> 3–5 working days door-to-door</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Minimum Weight:</strong> From 0.5 kg (no 10 kg minimum)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Ideal For:</strong> WES/university transcripts, immigration &amp; legal documents, wedding outfits, e-commerce samples, and urgent parcels</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Tracking:</strong> Real-time milestone updates directly to Canadian doorstep</span>
                    </li>
                  </ul>
                  <Button asChild className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold">
                    <Link href="/express-export">Get Express Canada Quote</Link>
                  </Button>
                </div>
              </div>
            </section>

            {/* Section 4: Step-by-Step Lagos Export Process */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                5 Simple Steps to Ship from Lagos to Canada
              </h2>
              <div className="space-y-4 not-prose my-6">
                {[
                  {
                    num: '1',
                    title: 'Organise Your Packing List & Dry Food Packaging',
                    desc: 'Prepare an itemised packing list with quantities and values. Keep all foodstuffs completely dehydrated, double-sealed in transparent airtight bags, and clearly labelled in English.',
                  },
                  {
                    num: '2',
                    title: 'Drop Off at Ladipo-Oshodi or Request Lagos Pickup',
                    desc: 'Visit Suite F8, Magnet Shopping Plaza, 525 Agege Motor Road, Ladipo-Oshodi, Lagos, or call +234 811 000 0421 to schedule doorstep collection from Ikeja, Lekki, VI, Ikoyi, Surulere, Yaba, or Ajah.',
                  },
                  {
                    num: '3',
                    title: 'Security Screening, CBSA Check & Weighing',
                    desc: 'Our Lagos export officers verify compliance with CBSA/CFIA regulations, pack items in heavy-duty export cartons if needed, and record both scale and volumetric weights.',
                  },
                  {
                    num: '4',
                    title: 'Confirm Canadian City Tier & Complete Payment',
                    desc: 'Select Value Air Cargo (from ₦15,200/kg, 10kg min) or Express Courier (3–5 days, from 0.5kg), provide the recipient’s Canadian address, postal code, email, and phone number, and settle your invoice.',
                  },
                  {
                    num: '5',
                    title: 'Track Every Milestone to Canadian Doorstep Delivery',
                    desc: 'Follow your consignment online from Murtala Muhammed Airport departure through Canadian customs clearance to final delivery in Ontario, Alberta, British Columbia, Quebec, or Saskatchewan.',
                  },
                ].map((step) => (
                  <div
                    key={step.num}
                    className="p-5 bg-slate-50 border border-gray-200 rounded-xl flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                      {step.num}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base">{step.title}</h3>
                      <p className="text-gray-600 text-sm mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: CBSA & CFIA Foodstuff Rules */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <ShieldCheck className="w-7 h-7 text-primary shrink-0" />
                CBSA &amp; CFIA Customs Rules for Lagos to Canada Exports
              </h2>
              <p>
                Every shipment landing in Canada is inspected by the <strong>Canada Border Services Agency (CBSA)</strong> and, where food or plant materials are included, reviewed under <strong>CFIA</strong> import standards. Review our full{' '}
                <Link href="/blog/customs-documents-shipping-nigeria-to-canada" className="text-primary font-semibold hover:underline">
                  Canada Customs Documents Guide
                </Link>{' '}
                and{' '}
                <Link href="/blog/permitted-prohibited-items-nigeria-to-canada" className="text-primary font-semibold hover:underline">
                  Permitted &amp; Prohibited Items List
                </Link>{' '}
                before packing:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose my-6">
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3 text-emerald-900 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Accepted Exports from Lagos to Canada</span>
                  </div>
                  <ul className="text-sm text-emerald-950 space-y-2">
                    <li>&bull; <strong>Dry Nigerian Foodstuffs:</strong> Garri, poundo yam, egusi, ogbono, dried crayfish, smoked dried catfish/stockfish, suya spice (yaji), dried pepper, locust beans (iru), and dry hibiscus (zobo).</li>
                    <li>&bull; <strong>Fashion &amp; Commercial Textiles:</strong> Bespoke Aso-Ebi, Ankara, adire, ready-to-wear lines, leather footwear, and handbags.</li>
                    <li>&bull; <strong>Beauty &amp; Natural Care:</strong> Leak-proof sealed shea butter, black soap, hair extensions/wigs, and packaged cosmetics.</li>
                    <li>&bull; <strong>Documents &amp; Personal Effects:</strong> Academic transcripts, books, household goods, and personal clothing.</li>
                  </ul>
                </div>

                <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3 text-rose-900 font-bold">
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span>Prohibited Items (Not Accepted)</span>
                  </div>
                  <ul className="text-sm text-rose-950 space-y-2">
                    <li>&bull; <strong>Meat &amp; Poultry Products:</strong> Fresh, frozen, or dried beef (kilishi/suya meat), goat, chicken, pork, or bushmeat.</li>
                    <li>&bull; <strong>Fresh Produce &amp; Wet Foods:</strong> Fresh fruits, raw yams/tubers with soil, wet stews, palm oil in unsealed containers, and dairy.</li>
                    <li>&bull; <strong>Hazardous Goods:</strong> Flammable liquids, aerosols, loose lithium batteries, explosives, and corrosive chemicals.</li>
                    <li>&bull; <strong>Restricted Valuables &amp; Contraband:</strong> Cash/currency, narcotics, weapons, and counterfeit designer items.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6: FAQs */}
            <section className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <HelpCircle className="w-6 h-6 text-primary" />
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Frequently Asked Questions: Lagos to Canada Shipping
                </h2>
              </div>
              <Accordion type="single" collapsible className="w-full bg-white rounded-xl border border-gray-200 p-4 shadow-2xs not-prose">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-primary text-base">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700 text-sm leading-relaxed pt-2">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            {/* CTA Banner */}
            <section className="mt-12 p-8 bg-gradient-to-br from-primary via-blue-900 to-slate-900 text-white rounded-2xl not-prose shadow-xl text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    Ready to Export from Lagos to Canada?
                  </h2>
                  <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-xl">
                    Visit our Lagos Hub at Suite F8, Magnet Shopping Plaza, Ladipo-Oshodi, or calculate your exact Canadian city shipping rate online now.
                  </p>
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs sm:text-sm text-blue-200">
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-emerald-400" /> Lagos Hub: <strong className="text-white">+234 811 000 0421</strong>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <ExternalLink className="w-4 h-4 text-emerald-400" /> Portal: <strong className="text-white">ship.countycargo.com</strong>
                    </span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
                  <Button asChild size="lg" className="bg-white text-primary hover:bg-blue-50 font-bold w-full sm:w-auto shadow-md">
                    <Link href="/shipping-from-nigeria-to-canada">
                      <Calculator className="w-4 h-4 mr-2" />
                      Calculate Canada Rate
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 w-full sm:w-auto">
                    <Link href="/blog/export-from-abuja-to-canada">
                      Abuja to Canada Guide
                    </Link>
                  </Button>
                </div>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

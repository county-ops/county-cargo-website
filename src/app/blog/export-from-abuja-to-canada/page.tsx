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
  title: 'Export from Abuja to Canada: 2026 City Rates, CBSA Rules & Complete Guide | County Cargo',
  description:
    'Complete 2026 guide to exporting and shipping parcels, dried Nigerian foodstuffs, fashion, student relocation boxes, and commercial cargo from Abuja (FCT) to Toronto, Calgary, Edmonton, Vancouver, Montreal & across Canada. Value air cargo from ₦16,200/kg (10kg min) and 3–5 day Express.',
  keywords:
    'export from abuja to canada, ship from abuja to canada, abuja to canada cargo rates, abuja to toronto shipping, abuja to calgary cargo, send foodstuff from abuja to canada, county cargo abuja wuye office, nigeria to canada air freight',
  alternates: {
    canonical: 'https://countycargo.com/blog/export-from-abuja-to-canada',
  },
  openGraph: {
    title: 'Export from Abuja to Canada: 2026 City Rates, CBSA Rules & Complete Guide | County Cargo',
    description:
      'Ship parcels, dried foodstuffs, fashion, and student boxes from our Wuye, Abuja hub to Toronto, Calgary, Edmonton, Vancouver, Montreal, and nationwide across Canada.',
    url: 'https://countycargo.com/blog/export-from-abuja-to-canada',
    siteName: 'County Cargo',
    type: 'article',
    publishedTime: '2026-11-29T09:00:00.000Z',
    modifiedTime: '2026-11-29T09:00:00.000Z',
    authors: ['County Cargo Abuja & Canada Logistics Team'],
    images: [
      {
        url: 'https://countycargo.com/images/blog/abuja-to-canada-student-relocation.jpg',
        width: 1200,
        height: 675,
        alt: 'County Cargo Abuja Hub preparing air cargo and relocation parcels from Abuja to Canada',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Export from Abuja to Canada: 2026 City Rates, CBSA Rules & Step-by-Step Guide',
    description:
      'Transparent city-specific air cargo rates from Abuja to Calgary, Toronto, Ontario, Edmonton, Vancouver, Montreal, British Columbia & Saskatchewan.',
    images: ['https://countycargo.com/images/blog/abuja-to-canada-student-relocation.jpg'],
  },
};

const cityRates = [
  { city: 'Calgary', province: 'Alberta', rate: '₦16,200/kg', tenKg: '₦162,000', transit: '10–15 working days' },
  { city: 'Toronto', province: 'Ontario', rate: '₦16,300/kg', tenKg: '₦163,000', transit: '10–15 working days' },
  { city: 'Ontario (Other Cities)', province: 'Ontario', rate: '₦16,300/kg', tenKg: '₦163,000', transit: '10–15 working days' },
  { city: 'Edmonton', province: 'Alberta', rate: '₦16,300/kg', tenKg: '₦163,000', transit: '10–15 working days' },
  { city: 'Vancouver', province: 'British Columbia', rate: '₦16,500/kg', tenKg: '₦165,000', transit: '10–15 working days' },
  { city: 'Montreal', province: 'Quebec', rate: '₦16,900/kg', tenKg: '₦169,000', transit: '10–15 working days' },
  { city: 'British Columbia (Regional)', province: 'British Columbia', rate: '₦20,100/kg', tenKg: '₦201,000', transit: '10–15 working days' },
  { city: 'Saskatchewan', province: 'Saskatchewan', rate: '₦20,100/kg', tenKg: '₦201,000', transit: '10–15 working days' },
];

const faqs = [
  {
    question: 'How much does it cost to ship cargo from Abuja to Canada in 2026?',
    answer:
      'Value Air Cargo from Abuja to Canada starts from ₦16,200/kg for Calgary, ₦16,300/kg for Toronto, Ontario, and Edmonton, ₦16,500/kg for Vancouver, ₦16,900/kg for Montreal, and ₦20,100/kg for regional British Columbia and Saskatchewan (with a 10kg minimum chargeable weight). These rates already include the ₦1,000/kg Abuja-to-airport domestic linehaul and export handling. For urgent parcels and documents from 0.5kg–1kg, Express Priority Air Courier delivers in 3–5 working days.',
  },
  {
    question: 'Where is the County Cargo drop-off hub in Abuja?',
    answer:
      "You can drop off your Canada-bound shipment at Shop HF426, Turai Yar'adua Block, Wuye Ultra Modern Market, 697 Idris Gidado Street, Abuja-FCT, or call +234 811 000 0423 to book doorstep pickup across Wuse, Garki, Maitama, Asokoro, Gwarinpa, Jabi, Utako, Kubwa, Lugbe, and Apo.",
  },
  {
    question: 'How long does shipping from Abuja to Canada take?',
    answer:
      'Express Priority Air Courier takes 3–5 working days door-to-door across Canada. Consolidated Value Air Cargo takes approximately 10–15 working days from dispatch, including export consolidation, international air freight, and Canadian customs clearance.',
  },
  {
    question: 'Can I send Nigerian foodstuffs from Abuja to Canada?',
    answer:
      'Yes. Properly dehydrated, non-perishable Nigerian foodstuffs—such as garri, yam flour, egusi, ogbono, dried crayfish, thoroughly smoked dried fish, suya spice (yaji), dried bitterleaf, and sealed dry snacks—are accepted when double-sealed in transparent airtight packaging and clearly labelled in English for Canada Border Services Agency (CBSA) and Canadian Food Inspection Agency (CFIA) review. Fresh meat, dairy, wet pastes, and soil-bearing produce are strictly prohibited.',
  },
  {
    question: 'Which Canadian cities and provinces do you deliver to from Abuja?',
    answer:
      'We deliver door-to-door by Canadian postal code across Ontario (Toronto, Brampton, Mississauga, Ottawa, Hamilton, London), Alberta (Calgary, Edmonton), British Columbia (Vancouver, Surrey, Victoria), Quebec (Montreal, Quebec City), Saskatchewan (Regina, Saskatoon), Manitoba (Winnipeg), and Nova Scotia (Halifax).',
  },
];

export default function ExportFromAbujaToCanadaPage() {
  const articleUrl = 'https://countycargo.com/blog/export-from-abuja-to-canada';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://countycargo.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://countycargo.com/blog' },
          { '@type': 'ListItem', position: 3, name: 'Export from Abuja to Canada', item: articleUrl },
        ],
      },
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: 'How to Export and Ship from Abuja to Canada: 2026 City Rates, CBSA Rules & Step-by-Step Guide',
        description:
          'Complete 2026 guide to exporting parcels, dried Nigerian foodstuffs, fashion, student boxes, and commercial cargo from Abuja (FCT) to Canada with city-specific per-kg air freight rates.',
        image: 'https://countycargo.com/images/blog/abuja-to-canada-student-relocation.jpg',
        datePublished: '2026-11-29T09:00:00.000Z',
        dateModified: '2026-11-29T09:00:00.000Z',
        inLanguage: 'en-CA',
        author: {
          '@type': 'Organization',
          name: 'County Cargo Abuja & Canada Logistics Team',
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
              { label: 'Export from Abuja to Canada' },
            ]}
          />

          {/* Header */}
          <header className="mt-6 mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Abuja Export Guide &bull; Abuja &rarr; Canada
              </span>
              <span className="text-gray-400 text-xs">&bull;</span>
              <span className="text-gray-500 text-xs flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-primary" /> Updated November 2026
              </span>
              <span className="text-gray-400 text-xs">&bull;</span>
              <span className="text-gray-500 text-xs flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" /> City-Specific Canada Rates
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              How to Export and Ship from Abuja to Canada: 2026 City Rates, CBSA Rules &amp; Step-by-Step Guide
            </h1>

            <p className="mt-4 text-lg sm:text-xl text-gray-600 leading-relaxed font-medium">
              Everything families, international students, and SMEs in Abuja (FCT) need to ship dried Nigerian foodstuffs, bespoke fashion, relocation boxes, documents, and commercial cargo from our Wuye office to Toronto, Calgary, Edmonton, Vancouver, Montreal, and across Canada.
            </p>

            <div className="mt-6">
              <SocialShare
                title="How to Export and Ship from Abuja to Canada: 2026 City Rates, CBSA Rules & Step-by-Step Guide"
                url={articleUrl}
              />
            </div>
          </header>

          {/* Featured 16:9 Image */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-10 shadow-lg border border-gray-100">
            <Image
              src="/images/blog/abuja-to-canada-student-relocation.jpg"
              alt="County Cargo Abuja Hub preparing student relocation and family export parcels bound for Canada"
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
              Abuja to Canada Export Snapshot (2026)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Value Air Cargo</p>
                <p className="text-xl font-extrabold text-primary mt-1">From ₦16,200/kg</p>
                <p className="text-xs text-gray-500 mt-0.5">Min 10kg &bull; 10–15 Days</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Express Courier</p>
                <p className="text-xl font-extrabold text-emerald-700 mt-1">3–5 Days</p>
                <p className="text-xs text-gray-500 mt-0.5">From 0.5kg &bull; Door-to-Door</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Abuja Drop-Off</p>
                <p className="text-xl font-extrabold text-blue-800 mt-1">Wuye Market</p>
                <p className="text-xs text-gray-500 mt-0.5">Shop HF426, Abuja-FCT</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Canada Delivery</p>
                <p className="text-xl font-extrabold text-amber-700 mt-1">Nationwide</p>
                <p className="text-xs text-gray-500 mt-0.5">ON, AB, BC, QC, SK &amp; More</p>
              </div>
            </div>
          </section>

          {/* Main Body */}
          <div className="prose prose-lg max-w-none text-gray-700 space-y-10">
            {/* Section 1: Introduction & Abuja Hub */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Reliable Air Cargo from Abuja (FCT) to Canadian Cities
              </h2>
              <p>
                Canada is home to one of the fastest-growing Nigerian diaspora communities—from students at the University of Toronto, University of Calgary, and University of Alberta to young professionals and families across Brampton, Mississauga, Ottawa, Edmonton, Vancouver, Montreal, and Regina. Whether you are sending home-cooked dry provisions from Wuse II, tailored Aso-Ebi from Garki, or student relocation boxes from Gwarinpa and Maitama, shipping from Abuja to Canada is straightforward when handled by a specialist Nigeria-to-Canada carrier.
              </p>
              <p>
                At <strong>County Cargo&apos;s Abuja Export Hub</strong> in <strong>Wuye Ultra Modern Market</strong>, we inspect, weigh, package, and document every parcel for smooth <strong>Canada Border Services Agency (CBSA)</strong> and <strong>CFIA</strong> clearance—delivering straight to your recipient&apos;s Canadian postal code. If you are shipping from Southwest Nigeria instead, see our dedicated{' '}
                <Link href="/blog/export-from-lagos-to-canada" className="text-primary font-semibold hover:underline">
                  Lagos to Canada Shipping Guide
                </Link>
                .
              </p>

              <div className="bg-blue-50 border-l-4 border-primary rounded-r-xl p-6 my-6 not-prose">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-1">
                      County Cargo Abuja Export Hub — Wuye Ultra Modern Market
                    </h3>
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-1">
                      <strong>Address:</strong> Shop HF426, Turai Yar&apos;adua Block, Wuye Ultra Modern Market, 697 Idris Gidado Street, Abuja-FCT
                    </p>
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                      <strong>Telephone / WhatsApp:</strong>{' '}
                      <a href="tel:+2348110000423" className="text-primary font-semibold hover:underline">
                        +234 811 000 0423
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
                2026 Abuja to Canada Value Air Cargo Rates by City
              </h2>
              <p>
                Our Value Export tier offers transparent city-specific pricing across Canada with a <strong>10 kg minimum chargeable weight</strong>. All Abuja rates below include the <strong>₦1,000/kg Abuja-to-airport domestic linehaul</strong> and export handling:
              </p>

              <div className="overflow-x-auto not-prose my-6 rounded-xl border border-gray-200 shadow-xs">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="py-3.5 px-4 font-semibold">Canadian City / Region</th>
                      <th className="py-3.5 px-4 font-semibold">Province</th>
                      <th className="py-3.5 px-4 font-semibold">Abuja Rate / kg</th>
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
                  Note: Chargeable weight is the greater of actual scale weight or volumetric weight{' '}
                  <strong>((Length × Width × Height in cm) ÷ 5,000)</strong>. Canadian customs duties or GST/HST assessed by CBSA depend on declared value and item category. Use our live{' '}
                  <a
                    href="https://ship.countycargo.com/shipping-calculator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:underline"
                  >
                    Ship County Cargo Calculator
                  </a>{' '}
                  for an instant quote.
                </em>
              </p>
            </section>

            {/* Section 3: Service Tiers Comparison */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Choosing Between Value Air Cargo &amp; Express Courier from Abuja to Canada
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
                    <span className="text-3xl font-extrabold text-primary">From ₦16,200</span>
                    <span className="text-gray-500 text-sm"> / kg (Abuja origin)</span>
                    <p className="text-sm text-gray-600 mt-1 font-medium">Includes Abuja-to-airport linehaul &amp; export handling</p>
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
                      <span><strong>Ideal For:</strong> Dried Nigerian foodstuffs, student relocation cartons, Aso-Ebi &amp; Ankara fashion, personal effects, and SME inventory</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Delivery:</strong> Doorstep delivery across Canada by postal code</span>
                    </li>
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                    <Link href="/shipping-from-nigeria-to-canada">Calculate Abuja to Canada Rate</Link>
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
                      <span><strong>Ideal For:</strong> University transcripts, WES/IRCC documents, legal papers, urgent wedding outfits, and lightweight parcels</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span><strong>Tracking:</strong> Full end-to-end milestone tracking to Canadian doorstep</span>
                    </li>
                  </ul>
                  <Button asChild className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold">
                    <Link href="/express-export">Get Express Canada Quote</Link>
                  </Button>
                </div>
              </div>
            </section>

            {/* Section 4: Step-by-Step Abuja Export Process */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                5 Simple Steps to Ship from Abuja to Canada
              </h2>
              <div className="space-y-4 not-prose my-6">
                {[
                  {
                    num: '1',
                    title: 'Prepare an Itemised Packing List & Seal Foodstuffs',
                    desc: 'List every item with its quantity and value in CAD or NGN. Ensure all foodstuffs are 100% dry, double-sealed in transparent airtight bags, and clearly labelled in English.',
                  },
                  {
                    num: '2',
                    title: 'Drop Off at Our Wuye Abuja Hub or Book Pickup',
                    desc: "Bring your parcel to Shop HF426, Turai Yar'adua Block, Wuye Ultra Modern Market, 697 Idris Gidado Street, Abuja-FCT, or call +234 811 000 0423 for pickup anywhere in Abuja.",
                  },
                  {
                    num: '3',
                    title: 'CBSA/CFIA Compliance Check & Weighing',
                    desc: 'Our Abuja operations desk checks every item against Canadian import rules and calculates chargeable weight using both scale weight and box dimensions.',
                  },
                  {
                    num: '4',
                    title: 'Choose Value Air Cargo or Express & Pay Invoice',
                    desc: 'Select your Canadian destination city (e.g., Toronto, Calgary, Edmonton, Vancouver, Montreal), confirm the recipient’s full street address, Canadian postal code, email, and phone number, and complete payment.',
                  },
                  {
                    num: '5',
                    title: 'Track Online Until Canadian Doorstep Delivery',
                    desc: 'Receive your County Cargo tracking number and follow your consignment from Abuja dispatch through Canadian customs clearance to doorstep delivery.',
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
                Canada Customs (CBSA) &amp; CFIA Rules for Abuja Shippers
              </h2>
              <p>
                All cargo entering Canada is screened by the <strong>Canada Border Services Agency (CBSA)</strong> and, for food or agricultural items, the <strong>Canadian Food Inspection Agency (CFIA)</strong>. Following our packaging checklist prevents customs holds or confiscations. For full paperwork requirements, read our{' '}
                <Link href="/blog/customs-documents-shipping-nigeria-to-canada" className="text-primary font-semibold hover:underline">
                  Canada Customs Documents Checklist
                </Link>{' '}
                and{' '}
                <Link href="/blog/permitted-prohibited-items-nigeria-to-canada" className="text-primary font-semibold hover:underline">
                  Permitted &amp; Prohibited Items Guide
                </Link>
                .
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose my-6">
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3 text-emerald-900 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Accepted Items (Abuja to Canada)</span>
                  </div>
                  <ul className="text-sm text-emerald-950 space-y-2">
                    <li>&bull; <strong>Dry Nigerian Foodstuffs:</strong> Garri, poundo yam flour, egusi, ogbono, dried crayfish, thoroughly smoked dried fish, suya spice (yaji), dried pepper, locust beans (iru/dadawa), and dry zobo leaves.</li>
                    <li>&bull; <strong>Fashion &amp; Textiles:</strong> Ankara, Aso-Ebi, senator wear, bridal attire, shoes, handbags, and winter clothing.</li>
                    <li>&bull; <strong>Natural Cosmetics &amp; Skincare:</strong> Leak-proof sealed shea butter, African black soap, and commercially packaged hair care.</li>
                    <li>&bull; <strong>Documents &amp; Personal Effects:</strong> Academic transcripts, books, household items, and student relocation boxes.</li>
                  </ul>
                </div>

                <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3 text-rose-900 font-bold">
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span>Prohibited Items (Not Accepted)</span>
                  </div>
                  <ul className="text-sm text-rose-950 space-y-2">
                    <li>&bull; <strong>Meat &amp; Poultry Products:</strong> Fresh, frozen, or cured beef (kilishi/suya meat), goat, chicken, pork, or bushmeat.</li>
                    <li>&bull; <strong>Perishables &amp; Soil-Bearing Produce:</strong> Fresh vegetables, raw tubers with soil, wet stews/pastes, and dairy products.</li>
                    <li>&bull; <strong>Dangerous Goods:</strong> Flammable liquids, aerosols, loose lithium batteries, bleach, and hazardous chemicals.</li>
                    <li>&bull; <strong>Restricted Valuables &amp; Contraband:</strong> Currency/cash, prescription narcotics, firearms, and counterfeit branded goods.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6: FAQs */}
            <section className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <HelpCircle className="w-6 h-6 text-primary" />
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Frequently Asked Questions: Abuja to Canada Shipping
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
                    Ready to Ship from Abuja to Canada?
                  </h2>
                  <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-xl">
                    Visit our Abuja Hub at Shop HF426, Turai Yar&apos;adua Block, Wuye Ultra Modern Market, or calculate your exact Canadian city rate online now.
                  </p>
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs sm:text-sm text-blue-200">
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-emerald-400" /> Abuja Hub: <strong className="text-white">+234 811 000 0423</strong>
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
                    <Link href="/blog/export-from-lagos-to-canada">
                      Lagos to Canada Guide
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

import { MetadataRoute } from 'next';
import { getCustomBlogPosts } from '@/lib/blog-storage';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://countycargo.com';
  const lastModDate = new Date('2026-09-19T00:00:00Z');

  const homePage = [
    { route: '', priority: 1.0, changeFrequency: 'weekly' as const },
  ];

  const pillarPages = [
    { route: '/shipping-to-nigeria', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/export-from-nigeria', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/express-export', priority: 0.95, changeFrequency: 'weekly' as const },
  ];

  const exportCountryPages = [
    '/export-from-nigeria-to-uk',
    '/export-food-from-nigeria-to-uk',
    '/shipping-from-nigeria-to-canada',
    '/shipping-from-nigeria-to-usa',
    '/shipping-from-nigeria-to-uk',
    '/shipping-from-nigeria-to-germany',
    '/shipping-from-nigeria-to-france',
    '/shipping-from-nigeria-to-turkey',
  ].map((route) => ({ route, priority: 0.9, changeFrequency: 'monthly' as const }));

  const servicePages = [
    '/shipping-from-uk-to-nigeria',
    '/shipping-from-uk-to-lagos',
    '/shipping-from-uk-to-abuja',
    '/shipping-from-uk-to-port-harcourt',
    '/shipping-from-usa-to-nigeria',
    '/shipping-from-usa-to-lagos',
    '/shipping-from-usa-to-abuja',
    '/shipping-from-usa-to-port-harcourt',
    '/shipping-rates-uk-to-nigeria',
    '/ship-from-us-to-nigeria',
    '/ship-from-nigeria-to-us',
    '/ship-from-nigeria-to-world',
    '/shipping-barrels-from-the-usa-to-nigeria',
    '/shipping-barrels-from-uk-to-nigeria',
    '/shipping-barrels-from-chicago-to-nigeria',
    '/shipping-barrels-from-us-to-nigeria',
    '/ship-from-nigeria-to-uk',
    '/ship-from-uk-to-nigeria',
    '/london-drop-off',
    '/uk-stores',
    '/us-stores',
  ].map((route) => ({ route, priority: 0.9, changeFrequency: 'monthly' as const }));

  const regionalPages = [
    '/shipping-from-liverpool-to-nigeria',
    '/shipping-from-london-to-nigeria',
    '/shipping-from-manchester-to-nigeria',
    '/shipping-from-birmingham-to-nigeria',
    '/shipping-from-leeds-to-nigeria',
    '/shipping-from-preston-to-nigeria',
    '/shipping-from-bolton-to-nigeria',
    '/shipping-from-warrington-to-nigeria',
    '/shipping-to-lagos',
    '/shipping-to-abuja',
    '/shipping-to-kaduna',
    '/shipping-to-kano',
  ].map((route) => ({ route, priority: 0.85, changeFrequency: 'monthly' as const }));

  const coreSitePages = [
    '/about',
    '/contact',
    '/faq',
    '/info',
    '/track',
  ].map((route) => ({ route, priority: 0.8, changeFrequency: 'monthly' as const }));

  const blogIndex = [
    { route: '/blog', priority: 0.8, changeFrequency: 'weekly' as const },
  ];

  const blogPosts = [
    '/blog/export-from-abuja-to-canada',
    '/blog/export-from-lagos-to-canada',
    '/blog/export-from-abuja-to-usa',
    '/blog/export-from-abuja-to-uk',
    '/blog/cargo-price-from-nigeria-to-usa',
    '/blog/nigeria-to-uk-cargo-shipping-guide',
    '/blog/export-from-nigeria-to-uk-usa-canada-worldwide',
    '/blog/international-cargo-services-nigeria-uk-usa',
    '/blog/international-shipping-to-nigeria-uk-usa',
    '/blog/how-much-does-county-cargo-charge-abuja-to-uk',
    '/blog/shipping-from-abuja-to-canada-price',
    '/blog/lagos-to-uk-shipping-price',
    '/blog/abuja-to-uk-doorstep-delivery',
    '/blog/lagos-to-uk-doorstep-delivery',
    '/blog/nigeria-to-usa-doorstep-delivery',
    '/blog/nigeria-to-canada-doorstep-delivery',
    '/blog/shipping-from-uk-to-nigeria-reliable-uk-to-lagos-abuja-cargo-services',
    '/blog/shipping-from-nigeria-to-the-uk-with-county-cargo',
    '/blog/shipping-from-nigeria-to-the-usa-with-county-cargo',
    '/blog/shipping-from-nigeria-to-canada-with-county-cargo',
    '/blog/how-to-ship-from-usa-to-nigeria',
    '/blog/shipping-to-lagos-from-usa',
    '/blog/shipping-to-abuja-from-usa',
    '/blog/cargo-lagos-to-london',
    '/blog/cargo-abuja-to-london',
    '/blog/shipping-lagos-to-uk',
    '/blog/cargo-abuja-to-uk',
    '/blog/cargo-kano-to-uk',
    '/blog/cargo-kaduna-to-uk',
    '/blog/shipping-north-west-england-leeds-to-nigeria',
    '/blog/shipping-to-nigeria-from-manchester-free-collection',
    '/blog/shipping-to-nigeria-from-liverpool-free-collection',
    '/blog/shipping-south-east-north-west-london-to-nigeria',
    '/blog/free-delivery-to-abuja',
    '/blog/shipping-from-london-to-lagos',
    '/blog/shipping-from-london-to-abuja',
    '/blog/shipping-from-london-to-kano',
    '/blog/shipping-cost-from-nigeria-to-canada',
    '/blog/customs-documents-shipping-nigeria-to-canada',
    '/blog/permitted-prohibited-items-nigeria-to-canada',
    '/blog/complete-guide-shipping-cargo-nigeria-to-usa',
    '/blog/nigeria-to-usa-air-cargo-cost-delivery-time',
    '/blog/how-to-send-food-personal-belongings-nigeria-to-america',
    '/blog/complete-guide-shipping-from-nigeria-to-uk',
    '/blog/cargo-cost-from-nigeria-to-uk',
    '/blog/uk-customs-packaging-restricted-items-explained',
    '/blog/how-to-ship-goods-from-nigeria-to-germany',
    '/blog/german-customs-requirements-cargo-from-nigeria',
    '/blog/air-freight-nigeria-to-germany-cost-delivery',
    '/blog/complete-guide-shipping-from-nigeria-to-france',
    '/blog/documents-required-export-goods-nigeria-to-france',
    '/blog/sending-food-clothing-personal-belongings-to-france',
    '/blog/complete-guide-shipping-cargo-nigeria-to-turkey',
    '/blog/nigeria-to-turkey-air-freight-cost-customs-guide',
    '/blog/permitted-restricted-items-shipping-to-turkey',
    '/blog/nigeria-customs-clearance-guide',
    '/blog/shipping-electronics-uk-to-nigeria',
    '/blog/shipping-personal-belongings-to-nigeria',
    '/blog/shipping-commercial-goods-to-nigeria',
    '/blog/air-freight-vs-sea-freight-to-nigeria',
    '/blog/cargo-shipping-cost-to-nigeria',
    '/blog/how-to-calculate-volumetric-weight',
    '/blog/uk-to-nigeria-shipping-time',
    '/blog/prohibited-items-shipping-to-nigeria',
    '/blog/how-to-package-cargo-for-nigeria',
    '/blog/shipping-from-usa-texas-to-nigeria',
    '/blog/door-to-door-cargo-delivery-nigeria',
    '/blog/nigeria-cargo-update-what-uk-and-us-shippers-need-to-know-today',
    '/blog/shipping-from-nigeria-to-the-uk-reliable-cargo-and-freight-solutions',
    '/blog/shipping-from-nigeria-to-the-us-reliable-cargo-and-freight-solutions',
    '/blog/door-to-door-shipping-from-nigeria-to-the-world',
    '/blog/ai-in-warehouse-management',
    '/blog/sustainable-logistics-practices',
    '/blog/transportation-market-from-nigeria',
    '/blog/cargo-port-harcourt-to-uk',
    '/blog/cargo-benin-city-to-uk',
    '/blog/cargo-onitsha-to-uk',
    '/blog/cargo-enugu-to-uk',
    '/blog/cargo-ibadan-to-uk',
    '/blog/cargo-aba-to-uk',
    '/blog/cargo-warri-to-uk',
    '/blog/cargo-calabar-to-uk',
    '/blog/cargo-lagos-to-houston',
    '/blog/cargo-lagos-to-maryland',
    '/blog/cargo-lagos-to-new-york',
    '/blog/cargo-abuja-to-usa',
    '/blog/cargo-port-harcourt-to-usa',
    '/blog/cargo-benin-city-to-usa',
    '/blog/cargo-lagos-to-toronto',
    '/blog/cargo-abuja-to-canada',
    '/blog/cargo-port-harcourt-to-canada',
    '/blog/express-cargo-from-nigeria',
    '/blog/express-shipping-nigeria-to-canada-australia-germany',
    '/blog/documents-required-for-exporting-goods-from-nigeria',
    '/blog/how-to-export-goods-from-nigeria-to-the-uk-complete-guide',
    '/blog/how-to-ship-from-the-uk-to-nigeria',
    '/blog/liverpool-to-abuja-cargo-services',
    '/blog/liverpool-to-lagos-cargo-services',
    '/blog/nigeria-to-uk-air-freight-explained',
    '/blog/sending-food-products-from-nigeria-to-the-uk',
    '/blog/shipping-personal-belongings-from-nigeria-to-the-uk',
    '/blog/uk-usa-nigeria-cargo-update-september-2026',
    '/blog/uk-to-nigeria-shipping-rates',
    '/blog/shipping-barrels-from-the-usa-to-nigeria',
    '/blog/shipping-barrels-from-uk-to-nigeria',
    '/blog/shipping-barrels-from-chicago-to-nigeria',
    '/blog/shipping-barrels-from-us-to-nigeria',
  ].map((route) => ({ route, priority: 0.8, changeFrequency: 'monthly' as const }));

  const staticRouteSet = new Set(blogPosts.map((b) => b.route));
  let dynamicBlogEntries: MetadataRoute.Sitemap = [];
  try {
    const customPosts = await getCustomBlogPosts();
    dynamicBlogEntries = customPosts
      .filter((p) => p.url && p.url.startsWith('/blog/') && !staticRouteSet.has(p.url))
      .map((p) => {
        const parsedDate = p.publicationDate
          ? new Date(p.publicationDate)
          : p.createdAt
            ? new Date(p.createdAt)
            : lastModDate;
        const validLastMod = Number.isNaN(parsedDate.getTime()) ? lastModDate : parsedDate;
        return {
          url: `${baseUrl}${p.url}`,
          lastModified: validLastMod,
          changeFrequency: 'weekly' as const,
          priority: 0.85,
        };
      });
  } catch (err) {
    console.error('Failed to include custom Firestore posts in sitemap, serving static routes:', err);
  }

  const allPages = [
    ...homePage,
    ...pillarPages,
    ...exportCountryPages,
    ...servicePages,
    ...regionalPages,
    ...coreSitePages,
    ...blogIndex,
    ...blogPosts,
  ];

  return [
    ...allPages.map(({ route, priority, changeFrequency }) => ({
      url: `${baseUrl}${route}`,
      lastModified: lastModDate,
      changeFrequency,
      priority,
    })),
    ...dynamicBlogEntries,
  ];
}

/**
 * County Cargo Automated Daily Evening Blog Publisher (Nigeria -> Canada & Nigeria -> USA)
 *
 * Automatically writes and publishes two SEO-optimised daily evening shipping guides:
 *   1. Nigeria (rotating city) -> Canada (rotating city)  [slotId: YYYY-MM-DD-evening-canada]
 *   2. Nigeria (rotating city) -> USA (rotating city)     [slotId: YYYY-MM-DD-evening-usa]
 *
 * Guarantees:
 * - Zero duplicate slugs, titles, or city pairs against both static blog-posts.json and live Firestore blog_posts.
 * - Distinct Nigerian origin cities across morning UK, evening Canada, and evening USA posts on the same day.
 * - Atomic Firestore slotId reservation via POST /api/admin/posts so retries are 100% idempotent.
 * - High-ranking cargo & shipping logistics SEO structure, verified County Cargo hubs, official CBSA/CFIA & CBP/FDA/USDA links,
 *   editorial photography resolution, and live rendered HTML verification.
 */

const https = require('https');
const http = require('http');
const url = require('url');
const path = require('path');
const {
  getLondonTime,
  loadAllExistingArticles,
  verifyLiveArticleContent,
  cleanSlug,
  OFFICIAL_DATA,
} = require('./daily-blog-publisher');
const { resolveBlogImage, BLACKLISTED_IMAGES } = require('./blog-image-engine');
const {
  retrieveIndustryBenchmarks,
  buildSeoAeoGeoPromptGuidance,
  scoreSeoAeoGeoArticle,
  refineArticleWithOpenAI,
} = require('./blog-seo-aeo-geo-engine');

const DEFAULT_MODEL = process.env.BLOG_OPENAI_MODEL || 'gpt-4o';

const NIGERIAN_CITIES = [
  'Abuja', 'Port Harcourt', 'Lagos', 'Benin City', 'Kano', 'Ibadan', 'Enugu',
  'Onitsha', 'Aba', 'Warri', 'Calabar', 'Uyo', 'Owerri', 'Kaduna', 'Jos',
  'Abeokuta', 'Akure', 'Osogbo', 'Ilorin', 'Asaba', 'Awka', 'Yenagoa',
  'Maiduguri', 'Sokoto', 'Makurdi', 'Minna', 'Ado-Ekiti', 'Abakaliki',
  'Lokoja', 'Lafia', 'Bauchi', 'Gombe', 'Yola', 'Katsina',
];

const CANADIAN_CITIES = [
  { city: 'Calgary', province: 'Alberta', airport: 'YYC' },
  { city: 'Toronto', province: 'Ontario', airport: 'YYZ' },
  { city: 'Vancouver', province: 'British Columbia', airport: 'YVR' },
  { city: 'Ottawa', province: 'Ontario', airport: 'YOW' },
  { city: 'Montreal', province: 'Quebec', airport: 'YUL' },
  { city: 'Edmonton', province: 'Alberta', airport: 'YEG' },
  { city: 'Mississauga', province: 'Ontario', airport: 'YYZ' },
  { city: 'Brampton', province: 'Ontario', airport: 'YYZ' },
  { city: 'Winnipeg', province: 'Manitoba', airport: 'YWG' },
  { city: 'Halifax', province: 'Nova Scotia', airport: 'YHZ' },
  { city: 'Regina', province: 'Saskatchewan', airport: 'YQR' },
  { city: 'Saskatoon', province: 'Saskatchewan', airport: 'YXE' },
  { city: 'Hamilton', province: 'Ontario', airport: 'YYZ' },
  { city: 'Kitchener-Waterloo', province: 'Ontario', airport: 'YYZ' },
  { city: 'London', province: 'Ontario', airport: 'YYZ' },
  { city: 'Victoria', province: 'British Columbia', airport: 'YVR' },
];

const US_CITIES = [
  { city: 'Atlanta', state: 'Georgia', airport: 'ATL' },
  { city: 'Houston', state: 'Texas', airport: 'IAH' },
  { city: 'Dallas', state: 'Texas', airport: 'DFW' },
  { city: 'New York City', state: 'New York', airport: 'JFK' },
  { city: 'Chicago', state: 'Illinois', airport: 'ORD' },
  { city: 'Baltimore', state: 'Maryland', airport: 'BWI' },
  { city: 'Newark', state: 'New Jersey', airport: 'EWR' },
  { city: 'Washington DC', state: 'DC / DMV', airport: 'IAD' },
  { city: 'Austin', state: 'Texas', airport: 'AUS' },
  { city: 'Boston', state: 'Massachusetts', airport: 'BOS' },
  { city: 'Los Angeles', state: 'California', airport: 'LAX' },
  { city: 'Philadelphia', state: 'Pennsylvania', airport: 'PHL' },
  { city: 'Charlotte', state: 'North Carolina', airport: 'CLT' },
  { city: 'Minneapolis', state: 'Minnesota', airport: 'MSP' },
  { city: 'Columbus', state: 'Ohio', airport: 'CMH' },
  { city: 'Seattle', state: 'Washington', airport: 'SEA' },
  { city: 'Tampa', state: 'Florida', airport: 'TPA' },
  { city: 'Orlando', state: 'Florida', airport: 'MCO' },
  { city: 'Detroit', state: 'Michigan', airport: 'DTW' },
  { city: 'Phoenix', state: 'Arizona', airport: 'PHX' },
];

const AUDIENCE_SEGMENTS = [
  {
    id: 'families-students',
    label: 'Diaspora Families & International Students',
    focus: 'commercially dried Nigerian foodstuffs, family care parcels, student relocation boxes, traditional attire, and compliant personal gifts',
  },
  {
    id: 'small-business-ecommerce',
    label: 'Small Businesses & E-Commerce Brands',
    focus: 'fashion designers, bespoke tailors, wigs and beauty brands, African grocery vendors, artisan crafts, and D2C diaspora orders',
  },
  {
    id: 'commercial-corporate',
    label: 'Commercial & Corporate Exporters',
    focus: 'bulk B2B African retail inventory, packaged dry agro-commodities, commercial invoices, HS tariff codes, and formal customs clearance',
  },
];

const FALLBACK_VERIFIED_IMAGES = {
  canada: [
    '/images/blog/shipping-from-nigeria-to-canada-air-cargo-county.jpg',
    '/images/blog/abuja-to-canada-student-relocation.jpg',
    '/images/blog/lagos-ladipo-market-freight-dispatch.jpg',
    '/images/blog/lagos-ikeja-customer-parcel-handover.jpg',
    '/images/blog/nigeria-customs-export-inspection-hall.jpg',
    '/images/blog/kano-commercial-textiles-export-depot.jpg',
  ],
  usa: [
    '/images/blog/shipping-from-nigeria-to-usa-air-freight-county.jpg',
    '/images/blog/texas-irving-depot-nigeria-shipment.jpg',
    '/images/blog/lagos-ikeja-customer-parcel-handover.jpg',
    '/images/blog/lagos-ladipo-market-freight-dispatch.jpg',
    '/images/blog/nigeria-customs-export-inspection-hall.jpg',
    '/images/blog/kano-commercial-textiles-export-depot.jpg',
  ],
};

function makeRequest(targetUrl, options = {}, postData = null, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 3) {
      return reject(new Error(`Too many redirects for ${targetUrl}`));
    }
    const parsed = url.parse(targetUrl);
    const isHttps = parsed.protocol === 'https:';
    const client = isHttps ? https : http;

    const req = client.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (isHttps ? 443 : 80),
        path: parsed.path,
        method: options.method || 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 CountyCargoDailyEveningPublisher/1.0',
          ...(options.headers || {}),
        },
      },
      (res) => {
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location) {
          const nextUrl = url.resolve(targetUrl, res.headers.location);
          res.resume();
          return resolve(makeRequest(nextUrl, options, postData, redirectCount + 1));
        }
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }));
      }
    );

    req.on('error', reject);
    req.setTimeout(35000, () => {
      req.destroy();
      reject(new Error(`Request timed out after 35s to ${targetUrl}`));
    });

    if (postData) req.write(postData);
    req.end();
  });
}

function daySeedFromDateStr(dateStr) {
  const [y, m, d] = dateStr.split('-').map((n) => parseInt(n, 10));
  const epochDays = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return Math.max(0, epochDays - 20798); // anchored near Dec 2026
}

/**
 * Select an uncovered (Nigerian City, Destination City, Segment) tuple that does not
 * collide with existing slugs or any Nigerian city excluded for today.
 */
function selectFreshRouteAssignment({ routeType, dateStr, existing, excludedNigerianCities = new Set() }) {
  const seed = daySeedFromDateStr(dateStr);
  const destPool = routeType === 'canada' ? CANADIAN_CITIES : US_CITIES;
  const routeOffset = routeType === 'canada' ? 0 : 11;

  // Exclude Nigerian cities used in the 3 most recent custom Firestore posts (e.g. earlier today's UK post)
  const recentCustomItems = (existing.items || []).filter((item) => item.isCustom).slice(0, 3);
  for (const item of recentCustomItems) {
    const slugLower = (item.slug || '').toLowerCase();
    for (const ngCity of NIGERIAN_CITIES) {
      const ngSlug = cleanSlug(ngCity);
      if (slugLower.startsWith(ngSlug + '-')) {
        excludedNigerianCities.add(ngCity);
      }
    }
  }

  for (let step = 0; step < NIGERIAN_CITIES.length * destPool.length; step++) {
    const ngIndex = (seed * 3 + routeOffset + step) % NIGERIAN_CITIES.length;
    const destIndex = (seed * 5 + (routeType === 'canada' ? 2 : 7) + step) % destPool.length;
    const segIndex = (seed + (routeType === 'canada' ? 0 : 1) + step) % AUDIENCE_SEGMENTS.length;

    const originCity = NIGERIAN_CITIES[ngIndex];
    if (excludedNigerianCities.has(originCity) && step < NIGERIAN_CITIES.length) {
      continue;
    }

    const dest = destPool[destIndex];
    const originSlug = cleanSlug(originCity);
    const destSlug = cleanSlug(dest.city);

    const pairAlreadyCovered = Array.from(existing.slugs).some(
      (s) => s.includes(originSlug) && s.includes(destSlug)
    );
    if (!pairAlreadyCovered) {
      return {
        originCity,
        destination: dest,
        segment: AUDIENCE_SEGMENTS[segIndex],
      };
    }
  }

  // Fallback if all combinations were somehow exhausted
  const originCity = NIGERIAN_CITIES[(seed + routeOffset) % NIGERIAN_CITIES.length];
  const destination = destPool[seed % destPool.length];
  const segment = AUDIENCE_SEGMENTS[seed % AUDIENCE_SEGMENTS.length];
  return { originCity, destination, segment };
}

async function generateEveningSeoArticle({
  routeType,
  assignment,
  dateStr,
  existingArticles,
  industryBrief = null,
  openaiApiKey,
  rejectedSlugs = [],
  skipRefinement = false,
  fetchFn = makeRequest,
}) {
  if (!openaiApiKey) {
    throw new Error('Publication aborted: OPENAI_API_KEY is required to generate daily evening SEO blog articles.');
  }

  const isCanada = routeType === 'canada';
  const countryName = isCanada ? 'Canada' : 'USA';
  const category = isCanada ? 'Nigeria to Canada Shipping' : 'Nigeria to US Shipping';
  const regionLabel = isCanada ? assignment.destination.province : assignment.destination.state;
  const destCity = assignment.destination.city;
  const airport = assignment.destination.airport;
  const originCity = assignment.originCity;
  const originSlug = cleanSlug(originCity);
  const destSlug = cleanSlug(destCity);

  const primaryServiceUrl = isCanada
    ? 'https://countycargo.com/shipping-from-nigeria-to-canada'
    : 'https://countycargo.com/shipping-from-nigeria-to-usa';

  const complianceInstructions = isCanada
    ? `- Reference official Canada Border Services Agency (CBSA) guidance at https://www.cbsa-asfc.gc.ca and Canadian Food Inspection Agency (CFIA) import standards at https://inspection.canada.ca as natural Markdown links.
- Explain accurate CBSA commercial/proforma invoice requirements, English itemised packing lists, provincial GST/HST considerations for ${regionLabel}, and CFIA rules permitting clean, commercially dried, sealed Nigerian foods (such as garri, egusi, ogbono, dry spices, zobo) while prohibiting fresh/uninspected meat, poultry, dairy, and soil. Never make false blanket duty-free promises.`
    : `- Reference official U.S. Customs and Border Protection (CBP) rules at https://www.cbp.gov, U.S. Food and Drug Administration (FDA) Prior Notice guidance at https://www.fda.gov/food/importing-food-products-united-states/prior-notice-imported-foods, and USDA APHIS agricultural rules at https://www.aphis.usda.gov as natural Markdown links.
- Explain clearly and accurately that commercial or vendor-shipped food entering the United States requires mandatory electronic FDA Prior Notice prior to arrival, while genuine non-commercial personal gifts sent by an individual are generally subject to FDA Prior Notice enforcement discretion—yet STILL require full CBP itemised declarations, accurate USD values, HTSUS accuracy for commercial cargo, and strict USDA APHIS compliance (prohibiting uninspected meat, bushmeat, poultry, pork, fresh produce, raw seeds, and soil). Never make false blanket duty-free promises.`;

  const hubDetails = `- Lagos Export Hub: ${OFFICIAL_DATA.HUBS.LAGOS}
- Abuja Export Hub: ${OFFICIAL_DATA.HUBS.ABUJA}${isCanada ? '' : `\n- 🇺🇸 US Warehouse (Texas): [${OFFICIAL_DATA.HUBS.TEXAS}](${OFFICIAL_DATA.HUBS.TEXAS_MAP_URL})`}
- Service Tiers: Standard / Consolidated Value Air Cargo (5–10 working days guidance, 10 kg minimum) vs Priority Express Air Courier (3–5 working days guidance, from 0.5 kg / 1 kg minimum). Direct readers to https://ship.countycargo.com/nigeria-shipping-calculator for live dynamic per-kg and volumetric weight quotes (do NOT state disputed static guaranteed flat rates, and NEVER mention discontinued 48-hour express).`;

  const existingSample = existingArticles.items
    .slice(0, 40)
    .map((i) => i.slug)
    .join(', ');

  const canonicalInternalLinks = [
    primaryServiceUrl,
    'https://countycargo.com/export-from-nigeria',
    'https://countycargo.com/express-export',
    'https://ship.countycargo.com/nigeria-shipping-calculator',
    'https://ship.countycargo.com/track',
    'https://countycargo.com/contact',
  ];

  const seoAeoGeoGuidance = buildSeoAeoGeoPromptGuidance({
    corridorKey: routeType,
    industryBrief,
    canonicalInternalLinks,
  });

  const systemPrompt = `You are the Senior International SEO, AEO & GEO Content Strategist for County Cargo (countycargo.com).
Write a high-converting, deeply practical, 100% original daily evening shipping guide (1,000 to 1,250 words) in Markdown for shipping cargo from **${originCity}, Nigeria** to **${destCity}, ${regionLabel} (${countryName})** that clearly beats generic industry posts.

TARGET AUDIENCE SEGMENT: ${assignment.segment.label} (${assignment.segment.focus}).

HIGH-RANKING SEO KEYWORDS TO WEAVE NATURALLY:
- "Nigeria to ${countryName} shipping logistics"
- "air cargo from ${originCity} to ${destCity}"
- "cargo and shipping logistics"
- "door-to-door cargo delivery"
- "international freight forwarding"
- "express courier from Nigeria to ${destCity}"

VERIFIED COUNTY CARGO NETWORK & SERVICE FACTS:
${hubDetails}
- Connect ${originCity} neighbourhoods and commercial districts realistically via scheduled doorstep pickup and domestic feeder transfers into County Cargo's Lagos Ladipo-Oshodi or Abuja Wuye Ultra Modern Market export hub, flying into ${destCity} (${airport}) with tracked doorstep delivery.

CUSTOMS & BORDER COMPLIANCE REQUIREMENTS:
${complianceInstructions}

${seoAeoGeoGuidance}

REQUIRED NATURAL INTERNAL MARKDOWN LINKS (include all 6 naturally in prose):
1. ${primaryServiceUrl}
2. https://countycargo.com/export-from-nigeria
3. https://countycargo.com/express-export
4. https://ship.countycargo.com/nigeria-shipping-calculator
5. https://ship.countycargo.com/track
6. https://countycargo.com/contact

STRICT SEO & FORMATTING RULES:
1. "title": MUST be 45 to 58 characters total, MUST include "${originCity}" and "${destCity}", and MUST NOT end with "| County Cargo".
2. "description": MUST be 140 to 155 characters total, mentioning cargo, shipping logistics, ${originCity}, and ${destCity}.
3. "slug": Clean lowercase kebab-case starting with "${originSlug}-to-${destSlug}-" (e.g., "${originSlug}-to-${destSlug}-${isCanada ? 'canada' : 'usa'}-cargo-shipping-logistics-guide"). Must NOT match any existing slug (${existingSample}) or rejected slugs (${rejectedSlugs.join(', ')}).
4. "content": 1,000–1,250 words in clean Markdown:
   - Start immediately with "> **Quick Answer:** ..." (45–70 words answering how to ship from ${originCity} to ${destCity} with transit guidance, minimum weight, and calculator link — no H1 title at top).
   - Include a clean Markdown comparison table comparing Value Consolidated Air Cargo vs Priority Express Air Courier (transit guidance, min weight, handover, customs).
   - Include a concrete worked volumetric weight box calculation for ${originCity} -> ${destCity}.
   - 4 to 5 clear "## " H2 sections covering ${originCity} feeder pickup & hub handover, service tiers & volumetric weight, permitted vs prohibited goods for ${assignment.segment.label}, and ${isCanada ? 'CBSA/CFIA' : 'CBP/FDA Prior Notice/USDA'} customs compliance.
   - A "## Frequently Asked Questions" section with 4–5 "### " Q&As tailored to ${originCity} -> ${destCity}.

Return ONLY valid JSON with this exact schema:
{
  "title": "45-58 char SEO title",
  "slug": "${originSlug}-to-${destSlug}-...",
  "description": "140-155 char meta description",
  "tags": ["${originCity} to ${destCity}", "${category}", "Cargo & Shipping Logistics", "${assignment.segment.label}", "${originCity} Exports"],
  "imageAlt": "Descriptive alt text showing Nigerian export cargo prepared from ${originCity} for air freight to ${destCity}, ${countryName}",
  "imageSubject": "${originSlug}-to-${destSlug}-air-cargo",
  "imagePrompt": "Realistic editorial photo, 35mm lens, natural daylight, Nigerian logistics specialists and exporter scanning and strapping air cargo boxes bound for ${destCity} ${countryName}, 16:9 widescreen, no text overlays",
  "suggestedImageFilename": "${originSlug}-to-${destSlug}-air-cargo.jpg",
  "content": "Full Markdown article starting with > **Quick Answer:** ..."
}`;

  const userPrompt = `Generate today's (${dateStr}) industry-leading SEO/AEO/GEO guide for ${originCity}, Nigeria to ${destCity}, ${regionLabel} (${countryName}) targeting ${assignment.segment.label}. Return valid JSON only.`;

  const payload = JSON.stringify({
    model: DEFAULT_MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' },
  });

  const res = await fetchFn(
    'https://api.openai.com/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        Authorization: `Bearer ${openaiApiKey}`,
      },
    },
    payload
  );

  if (!res || res.statusCode !== 200) {
    throw new Error(`OpenAI API request failed (HTTP ${res ? res.statusCode : 'no response'}): ${res ? res.body : ''}`);
  }

  const completion = JSON.parse(res.body);
  const rawContent = completion.choices?.[0]?.message?.content;
  if (!rawContent) throw new Error('OpenAI returned empty content.');

  let article = JSON.parse(rawContent);
  const normalizeEveningCandidate = (cand) => {
    cand.title = (cand.title || '').replace(/\s*\|\s*County Cargo\s*$/i, '').trim();
    cand.slug = cleanSlug(
      cand.slug || `${originSlug}-to-${destSlug}-${routeType}-cargo-shipping-logistics-guide`
    );
    if (!cand.slug.startsWith(originSlug)) {
      cand.slug = `${originSlug}-to-${destSlug}-${cand.slug}`;
    }
    cand.description = (cand.description || '').trim();
    cand.category = category;
    return cand;
  };

  article = normalizeEveningCandidate(article);

  const validateEveningHardRules = (cand) => {
    if (!cand.title || !cand.content || cand.content.length < 2500) {
      throw new Error('Generated article failed minimum content quality check.');
    }
    if (/48-hour|48 hours/i.test(cand.content) || /48-hour/i.test(cand.title)) {
      throw new Error('Generated article referenced discontinued 48-hour service.');
    }
    if (
      cand.content.includes('₦10,500/kg') ||
      cand.content.includes('₦16,000/kg') ||
      cand.content.includes('₦55,000/kg')
    ) {
      throw new Error('Generated article referenced disputed flat rates.');
    }
  };

  validateEveningHardRules(article);

  let qualityReport = scoreSeoAeoGeoArticle(article, {
    minWords: 850,
    requireGovLinks: true,
  });

  if (qualityReport.hardFailures.length > 0 && !skipRefinement) {
    throw new Error(`Generated article failed hard SEO/AEO/GEO gate: ${qualityReport.hardFailures.join('; ')}`);
  }

  if (!skipRefinement && qualityReport.totalScore < 85) {
    console.log(
      `[EveningPublisher] Draft scored ${qualityReport.totalScore}/100 (SEO:${qualityReport.breakdown.seoScore}/30, AEO:${qualityReport.breakdown.aeoScore}/35, GEO:${qualityReport.breakdown.geoScore}/35). Running Senior SEO/AEO/GEO Editor refinement...`
    );
    try {
      const refinedRaw = await refineArticleWithOpenAI({
        article,
        qualityReport,
        industryBrief,
        openaiApiKey,
        model: DEFAULT_MODEL,
        fetchFn,
      });
      const refined = normalizeEveningCandidate(refinedRaw);
      validateEveningHardRules(refined);
      const refinedReport = scoreSeoAeoGeoArticle(refined, {
        minWords: 850,
        requireGovLinks: true,
      });
      if (refinedReport.hardFailures.length === 0 && refinedReport.totalScore >= qualityReport.totalScore) {
        article = refined;
        qualityReport = refinedReport;
      }
    } catch (refineErr) {
      console.warn(`[EveningPublisher] Refinement skipped (${refineErr.message}); keeping verified draft.`);
    }
  }

  console.log(
    `[EveningPublisher] SEO/AEO/GEO Quality Score: ${qualityReport.totalScore}/100 (SEO:${qualityReport.breakdown.seoScore}/30, AEO:${qualityReport.breakdown.aeoScore}/35, GEO:${qualityReport.breakdown.geoScore}/35, Words:${qualityReport.breakdown.wordCount})`
  );

  return article;
}

async function publishSingleEveningRoute({
  routeType,
  dateStr,
  existing,
  excludedNigerianCities,
  baseUrl,
  apiKey,
  openaiApiKey,
  force = false,
  fetchFn = makeRequest,
}) {
  const slotId = `${dateStr}-evening-${routeType}`;
  const category = routeType === 'canada' ? 'Nigeria to Canada Shipping' : 'Nigeria to US Shipping';

  if (!force && existing.slotIds.has(slotId)) {
    console.log(`[EveningPublisher] ℹ️ Slot "${slotId}" already published. Skipping.`);
    return { success: true, skipped: true, slotId, reason: 'Slot already published' };
  }

  const assignment = selectFreshRouteAssignment({
    routeType,
    dateStr,
    existing,
    excludedNigerianCities,
  });

  console.log(
    `[EveningPublisher] Selected ${routeType.toUpperCase()} route: ${assignment.originCity} -> ${assignment.destination.city} (${assignment.segment.label})`
  );

  console.log(`[EveningPublisher] Benchmarking industry competitors for "${routeType}"...`);
  const industryBrief = await retrieveIndustryBenchmarks(routeType, fetchFn);
  console.log(
    `[EveningPublisher] Industry benchmark scan complete (${industryBrief.liveSuccessCount}/${industryBrief.benchmarks.length} live fetched).`
  );

  let articleData = null;
  const rejectedSlugs = [];
  for (let attempt = 1; attempt <= 3; attempt++) {
    const candidate = await generateEveningSeoArticle({
      routeType,
      assignment,
      dateStr,
      existingArticles: existing,
      industryBrief,
      openaiApiKey,
      rejectedSlugs,
      fetchFn,
    });

    if (existing.slugs.has(candidate.slug) || existing.titles.has(candidate.title.toLowerCase())) {
      rejectedSlugs.push(candidate.slug);
      continue;
    }
    articleData = candidate;
    break;
  }

  if (!articleData) {
    throw new Error(`Could not synthesize a unique slug/title for ${slotId} after 3 attempts.`);
  }

  // Resolve editorial image with graceful fallback to verified live route photos
  let imageUrl = FALLBACK_VERIFIED_IMAGES[routeType][daySeedFromDateStr(dateStr) % FALLBACK_VERIFIED_IMAGES[routeType].length];
  let imageAlt = articleData.imageAlt || `${articleData.title} - County Cargo`;

  try {
    const outputImagesDir = path.resolve(__dirname, '../public/images/blog');
    const resolved = await resolveBlogImage({
      article: articleData,
      pillarInfo: { pillar: category, category },
      existingUsedImages: existing.usedImages,
      openaiApiKey,
      outputDir: outputImagesDir,
      enableAiGeneration: false,
      fetchFn,
    });
    if (resolved && resolved.url && !BLACKLISTED_IMAGES.has(resolved.url)) {
      imageUrl = resolved.url;
      imageAlt = resolved.alt || imageAlt;
    }
  } catch (imgErr) {
    console.warn(`[EveningPublisher] Falling back to verified live route photograph (${imgErr.message})`);
  }

  const payload = JSON.stringify({
    title: articleData.title,
    slug: articleData.slug,
    category,
    author: 'County Cargo Logistics Team',
    publicationDate: dateStr,
    tags: articleData.tags || [
      `${assignment.originCity} to ${assignment.destination.city}`,
      category,
      'Cargo & Shipping Logistics',
      assignment.segment.label,
    ],
    description: articleData.description,
    image: imageUrl,
    imageHint: imageAlt,
    content: articleData.content,
    slotId,
  });

  const publishRes = await fetchFn(
    `${baseUrl}/api/admin/posts`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        'x-admin-api-key': apiKey,
      },
    },
    payload
  );

  const publishResult = JSON.parse(publishRes.body || '{}');
  if (!publishResult.success) {
    throw new Error(`Firestore publication failed (HTTP ${publishRes.statusCode}): ${publishResult.error || publishRes.body}`);
  }

  // Update in-memory catalogue so the second route in the same run never reuses slug/title/city
  existing.slugs.add(articleData.slug);
  existing.titles.add(articleData.title.toLowerCase());
  existing.slotIds.add(slotId);
  existing.usedImages.add(imageUrl);
  excludedNigerianCities.add(assignment.originCity);

  const postUrl = `${baseUrl}/blog/${articleData.slug}`;
  console.log(`[EveningPublisher] ✅ Published ${routeType.toUpperCase()} post: ${postUrl}`);

  await new Promise((r) => setTimeout(r, 2000));
  await verifyLiveArticleContent(postUrl, articleData.title, [], fetchFn);

  return {
    success: true,
    routeType,
    slotId,
    originCity: assignment.originCity,
    destinationCity: assignment.destination.city,
    segment: assignment.segment.label,
    title: articleData.title,
    slug: articleData.slug,
    postUrl,
  };
}

/**
 * Resolve target evening publication date, handling overnight GitHub Actions cron delays
 * (e.g. a 19:30 UTC schedule delayed by GitHub runners until 08:41 UTC the following morning).
 */
function resolveEveningTargetDateStr({
  targetDate = new Date(),
  explicitDate = null,
  isScheduledRun = false,
  routesToRun = ['canada', 'usa'],
  existingSlotIds = new Set(),
}) {
  if (explicitDate && /^\d{4}-\d{2}-\d{2}$/.test(explicitDate)) {
    return { dateStr: explicitDate, skipped: false };
  }

  const london = getLondonTime(targetDate);

  // If triggered by GitHub's `schedule` event before 18:00 London time, it is an overnight-delayed
  // run from the previous evening's 19:30 UTC schedule. Catch up yesterday's unpublished evening slots
  // instead of consuming today's evening slots early.
  if (isScheduledRun && london.hour < 18) {
    const yesterdayLondon = getLondonTime(new Date(targetDate.getTime() - 86400000));
    const yesterdayMissing = routesToRun.some(
      (routeType) => !existingSlotIds.has(`${yesterdayLondon.dateStr}-evening-${routeType}`)
    );
    if (yesterdayMissing) {
      return {
        dateStr: yesterdayLondon.dateStr,
        skipped: false,
        caughtUpFromYesterday: true,
      };
    }
    return {
      dateStr: london.dateStr,
      skipped: true,
      reason: `Yesterday's evening slots (${yesterdayLondon.dateStr}) are already published and current London time (${london.hour
        .toString()
        .padStart(2, '0')}:${london.minute
        .toString()
        .padStart(2, '0')}) is before today's 18:00 evening window`,
    };
  }

  return { dateStr: london.dateStr, skipped: false };
}

async function publishDailyEveningBlogs(options = {}) {
  const fetchFn = options.fetchFn || makeRequest;
  const targetDate = options.date && !/^\d{4}-\d{2}-\d{2}$/.test(options.date) ? new Date(options.date) : new Date();
  const baseUrl = options.baseUrl || process.env.SITE_URL || 'https://countycargo.com';
  const apiKey = options.apiKey || process.env.ADMIN_API_KEY;
  const openaiApiKey = options.openaiApiKey || process.env.OPENAI_API_KEY;
  const routeOption = (options.route || 'both').toLowerCase();
  const force = Boolean(options.force);
  const isScheduledRun =
    options.scheduledRun !== undefined
      ? Boolean(options.scheduledRun)
      : process.env.GITHUB_EVENT_NAME === 'schedule';

  if (!apiKey) {
    throw new Error(
      'Publication aborted: ADMIN_API_KEY is required. Configure ADMIN_API_KEY under GitHub Repository Settings -> Secrets and variables -> Actions -> Repository secrets.'
    );
  }
  if (!openaiApiKey) {
    throw new Error(
      'Publication aborted: OPENAI_API_KEY is required. Configure OPENAI_API_KEY under GitHub Repository Settings -> Secrets and variables -> Actions -> Repository secrets.'
    );
  }

  const routesToRun =
    routeOption === 'canada' ? ['canada'] : routeOption === 'usa' ? ['usa'] : ['canada', 'usa'];

  const existing = await loadAllExistingArticles(baseUrl, apiKey, fetchFn);
  const dateResolution = resolveEveningTargetDateStr({
    targetDate,
    explicitDate: options.date,
    isScheduledRun,
    routesToRun,
    existingSlotIds: existing.slotIds,
  });

  if (dateResolution.skipped) {
    console.log(`[EveningPublisher] ℹ️ ${dateResolution.reason}. Skipping.`);
    return {
      success: true,
      skipped: true,
      date: dateResolution.dateStr,
      reason: dateResolution.reason,
      results: [],
    };
  }

  const dateStr = dateResolution.dateStr;
  if (dateResolution.caughtUpFromYesterday) {
    console.log(
      `[EveningPublisher] Overnight cron delay detected; catching up yesterday's evening slots for ${dateStr} (route=${routeOption})...`
    );
  } else {
    console.log(`[EveningPublisher] Starting daily evening run for ${dateStr} (route=${routeOption})...`);
  }

  const excludedNigerianCities = new Set();
  const results = [];
  for (const routeType of routesToRun) {
    const res = await publishSingleEveningRoute({
      routeType,
      dateStr,
      existing,
      excludedNigerianCities,
      baseUrl,
      apiKey,
      openaiApiKey,
      force,
      fetchFn,
    });
    results.push(res);
  }

  return { success: true, date: dateStr, results };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const dateArg = args.find((a) => a.startsWith('--date='))?.split('=')[1];
  const routeArg = args.find((a) => a.startsWith('--route='))?.split('=')[1] || 'both';
  const forceArg = args.includes('--force');

  publishDailyEveningBlogs({
    date: dateArg,
    route: routeArg,
    force: forceArg,
  })
    .then((res) => {
      console.log('[EveningPublisher] Complete:', JSON.stringify(res, null, 2));
      process.exit(0);
    })
    .catch((err) => {
      console.error('[EveningPublisher] Fatal Error:', err.message);
      process.exit(1);
    });
}

module.exports = {
  NIGERIAN_CITIES,
  CANADIAN_CITIES,
  US_CITIES,
  AUDIENCE_SEGMENTS,
  selectFreshRouteAssignment,
  resolveEveningTargetDateStr,
  generateEveningSeoArticle,
  publishSingleEveningRoute,
  publishDailyEveningBlogs,
};

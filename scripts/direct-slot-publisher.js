/**
 * County Cargo Direct Slot Publisher (GitHub-Free & OpenAI-Key-Free Direct Pipeline)
 *
 * Designed for direct execution by Antigravity (interactive or scheduled automation):
 * 1. `prepare`: Queries live Firestore + local catalogue, identifies due unpublished slots
 *    (09:00 Slot 1, 15:00 Slot 2, and 19:30 Evening Canada + USA in Europe/London),
 *    retrieves live official regulatory sources & industry benchmarks, and outputs a JSON brief.
 * 2. `publish --file=<jsonPath>`: Validates the authored Markdown guide through the full
 *    SEO/AEO/GEO quality engine (>= 88/100, zero hard failures, unique slug/title/image),
 *    publishes atomically to https://countycargo.com/api/admin/posts with slotId reservation,
 *    and verifies the live rendered HTML at https://countycargo.com/blog/<slug>.
 */

const fs = require('fs');
const path = require('path');
const {
  getLondonTime,
  getScheduledPillar,
  parseTargetDateInput,
  resolveTargetSlots,
  retrieveOfficialEvidence,
  loadAllExistingArticles,
  verifyLiveArticleContent,
  cleanSlug,
  OFFICIAL_DATA,
} = require('./daily-blog-publisher');
const {
  selectFreshRouteAssignment,
} = require('./daily-evening-canada-usa-publisher');
const {
  retrieveIndustryBenchmarks,
  scoreSeoAeoGeoArticle,
} = require('./blog-seo-aeo-geo-engine');
const {
  resolveBlogImage,
  BLACKLISTED_IMAGES,
} = require('./blog-image-engine');

const DEFAULT_BASE_URL = process.env.SITE_URL || 'https://countycargo.com';
const DEFAULT_ADMIN_KEY = process.env.ADMIN_API_KEY || 'cc_live_api_key_2026_shipping_blog';

function getPillarCanonicalLinks(pillarIndex) {
  if (pillarIndex === 0) {
    return [
      'https://countycargo.com/export-from-nigeria',
      'https://countycargo.com/shipping-from-nigeria-to-uk',
      'https://countycargo.com/shipping-from-nigeria-to-usa',
      'https://countycargo.com/export-food-from-nigeria-to-uk',
      'https://countycargo.com/express-export',
      'https://ship.countycargo.com/shipping-calculator',
      'https://countycargo.com/contact',
    ];
  }
  if (pillarIndex === 1) {
    return [
      'https://countycargo.com/shipping-from-uk-to-nigeria',
      'https://countycargo.com/shipping-from-liverpool-to-nigeria',
      'https://countycargo.com/shipping-from-london-to-nigeria',
      'https://countycargo.com/shipping-from-uk-to-lagos',
      'https://countycargo.com/shipping-from-uk-to-abuja',
      'https://countycargo.com/shipping-barrels-from-uk-to-nigeria',
      'https://ship.countycargo.com/shipping-calculator',
      'https://countycargo.com/contact',
    ];
  }
  return [
    'https://countycargo.com/shipping-from-usa-to-nigeria',
    'https://countycargo.com/shipping-from-usa-to-lagos',
    'https://countycargo.com/shipping-from-usa-to-abuja',
    'https://countycargo.com/shipping-barrels-from-the-usa-to-nigeria',
    'https://countycargo.com/us-stores',
    'https://ship.countycargo.com/shipping-calculator',
    'https://countycargo.com/contact',
  ];
}

async function prepareDueSlots(options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const apiKey = options.apiKey || DEFAULT_ADMIN_KEY;
  const targetDate = parseTargetDateInput(options.date);
  const london = getLondonTime(targetDate);
  const includeEvening =
    Boolean(options.includeEvening) || (london.hour > 19 || (london.hour === 19 && london.minute >= 15));
  const eveningOnly = Boolean(options.eveningOnly);

  const existing = await loadAllExistingArticles(baseUrl, apiKey);
  const dueBriefs = [];

  // 1. Morning (09:00) & Afternoon (15:00) Pillar Slots
  if (!eveningOnly) {
    const requestedSlot = options.slot ? parseInt(options.slot, 10) : null;
    const dailyResolution = resolveTargetSlots({
      targetDate,
      requestedSlot,
      force: Boolean(options.force),
      existingSlotIds: existing.slotIds,
      allowYesterdayCatchup: false,
    });

    for (const task of dailyResolution.dueTasks) {
      const pillarInfo = getScheduledPillar(task.targetDate);
      const retrievedEvidence = await retrieveOfficialEvidence(pillarInfo);
      const industryBrief = await retrieveIndustryBenchmarks(pillarInfo.pillar);

      dueBriefs.push({
        kind: 'daily-pillar',
        slotId: task.slotId,
        slot: task.slot,
        publicationDate: task.dateStr,
        pillar: pillarInfo.pillar,
        category: pillarInfo.category,
        author: 'County Cargo Logistics Research Desk',
        slotFocus:
          task.slot === 1
            ? 'Morning (09:00 London): In-depth route, regulatory & statutory compliance shipping guide'
            : 'Afternoon (15:00 London): Operational logistics, packaging checklist, volumetric weight & hub handover guide',
        themes: pillarInfo.themes,
        hubs: OFFICIAL_DATA.HUBS,
        retrievedOfficialSources: retrievedEvidence,
        industryStandards: industryBrief.industryStandards,
        commonIndustryGaps: industryBrief.commonIndustryGaps,
        canonicalInternalLinks: getPillarCanonicalLinks(pillarInfo.pillarIndex),
      });
    }
  }

  // 2. Evening (19:30) Nigeria -> Canada & Nigeria -> USA City-Pair SEO Slots
  if (includeEvening || eveningOnly) {
    const excludedNigerianCities = new Set();
    const routes =
      options.route === 'canada'
        ? ['canada']
        : options.route === 'usa'
          ? ['usa']
          : ['canada', 'usa'];

    for (const routeType of routes) {
      const slotId = `${london.dateStr}-evening-${routeType}`;
      if (!options.force && existing.slotIds.has(slotId)) {
        continue;
      }

      const assignment = selectFreshRouteAssignment({
        routeType,
        dateStr: london.dateStr,
        existing,
        excludedNigerianCities,
      });
      excludedNigerianCities.add(assignment.originCity);

      const isCanada = routeType === 'canada';
      const industryBrief = await retrieveIndustryBenchmarks(routeType);

      dueBriefs.push({
        kind: 'evening-route',
        routeType,
        slotId,
        publicationDate: london.dateStr,
        originCity: assignment.originCity,
        destinationCity: assignment.destination.city,
        destinationRegion: isCanada ? assignment.destination.province : assignment.destination.state,
        destinationAirport: assignment.destination.airport,
        audienceSegment: assignment.segment,
        category: isCanada ? 'Nigeria to Canada Shipping' : 'Nigeria to US Shipping',
        author: 'County Cargo Logistics Team',
        hubs: OFFICIAL_DATA.HUBS,
        requiredRegulatoryLinks: isCanada
          ? [
              { name: 'Canada Border Services Agency (CBSA)', url: 'https://www.cbsa-asfc.gc.ca' },
              { name: 'Canadian Food Inspection Agency (CFIA)', url: 'https://inspection.canada.ca' },
            ]
          : [
              { name: 'U.S. Customs and Border Protection (CBP)', url: 'https://www.cbp.gov' },
              {
                name: 'U.S. FDA Prior Notice for Imported Foods',
                url: 'https://www.fda.gov/food/importing-food-products-united-states/prior-notice-imported-foods',
              },
              { name: 'USDA APHIS', url: 'https://www.aphis.usda.gov' },
            ],
        industryStandards: industryBrief.industryStandards,
        commonIndustryGaps: industryBrief.commonIndustryGaps,
        canonicalInternalLinks: [
          isCanada
            ? 'https://countycargo.com/shipping-from-nigeria-to-canada'
            : 'https://countycargo.com/shipping-from-nigeria-to-usa',
          'https://countycargo.com/export-from-nigeria',
          'https://countycargo.com/express-export',
          'https://ship.countycargo.com/nigeria-shipping-calculator',
          'https://ship.countycargo.com/track',
          'https://countycargo.com/contact',
        ],
      });
    }
  }

  return {
    londonTime: `${london.dateStr} ${london.hour.toString().padStart(2, '0')}:${london.minute
      .toString()
      .padStart(2, '0')} Europe/London`,
    existingCount: existing.items.length,
    existingRecentTitles: existing.items.slice(0, 25).map((i) => i.title),
    existingRecentSlugs: existing.items.slice(0, 25).map((i) => i.slug),
    existingSlotIds: Array.from(existing.slotIds),
    dueSlotsCount: dueBriefs.length,
    dueSlots: dueBriefs,
  };
}

async function publishAuthoredSlotFile(filePath, options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const apiKey = options.apiKey || DEFAULT_ADMIN_KEY;

  const absPath = path.resolve(filePath);
  if (!fs.existsSync(absPath)) {
    throw new Error(`Article JSON file not found: ${absPath}`);
  }

  const raw = JSON.parse(fs.readFileSync(absPath, 'utf8'));
  const articles = Array.isArray(raw) ? raw : [raw];

  const existing = await loadAllExistingArticles(baseUrl, apiKey);
  const publishedResults = [];

  for (const item of articles) {
    const slotId = String(item.slotId || '').trim();
    if (!slotId) {
      throw new Error('Each authored article must specify a non-empty "slotId" (e.g. "2026-12-14-slot1").');
    }

    if (!options.force && existing.slotIds.has(slotId)) {
      console.log(`[DirectPublisher] ℹ️ Slot "${slotId}" is already published in Firestore. Skipping.`);
      publishedResults.push({ skipped: true, slotId, reason: 'Slot already published' });
      continue;
    }

    const title = String(item.title || '').replace(/\s*\|\s*County Cargo\s*$/i, '').trim();
    const slug = cleanSlug(item.slug || title);
    const description = String(item.description || '').trim();
    const content = String(item.content || '').trim();

    if (existing.slugs.has(slug)) {
      throw new Error(`Duplicate slug detected against live catalogue: "${slug}"`);
    }
    if (existing.titles.has(title.toLowerCase())) {
      throw new Error(`Duplicate title detected against live catalogue: "${title}"`);
    }

    const qualityReport = scoreSeoAeoGeoArticle(
      { title, slug, description, content },
      {
        minWords: item.kind === 'evening-route' ? 850 : 950,
        requiredOfficialUrls: Array.isArray(item.requiredOfficialUrls) ? item.requiredOfficialUrls : [],
        requireGovLinks: true,
      }
    );

    if (!qualityReport.passed) {
      throw new Error(
        `Article "${title}" failed hard SEO/AEO/GEO gate: ${qualityReport.hardFailures.join('; ')}`
      );
    }

    if (qualityReport.totalScore < 85) {
      throw new Error(
        `Article "${title}" scored ${qualityReport.totalScore}/100 (minimum 85/100 required). Feedback: ${qualityReport.improvementFeedback.join(' | ')}`
      );
    }

    // Resolve guaranteed unique curated 16:9 editorial photograph (physically deployed on countycargo.com)
    const resolvedImage = await resolveBlogImage({
      article: {
        title,
        slug,
        description,
        content,
        imageAlt: item.imageAlt,
        imageSubject: item.imageSubject,
      },
      pillarInfo: {
        pillar: item.pillar || item.category || 'Nigeria Exports',
        category: item.category || 'Export Services',
      },
      existingUsedImages: existing.usedImages,
      enableAiGeneration: false,
    });

    if (!resolvedImage?.url || BLACKLISTED_IMAGES.has(resolvedImage.url)) {
      throw new Error(`Invalid or blacklisted editorial image resolved: ${resolvedImage?.url}`);
    }

    const payload = JSON.stringify({
      title,
      slug,
      category: item.category || 'Export Services',
      author: item.author || 'County Cargo Logistics Research Desk',
      publicationDate: item.publicationDate || getLondonTime(new Date()).dateStr,
      tags: Array.isArray(item.tags) && item.tags.length > 0 ? item.tags : ['County Cargo', 'Shipping Guide'],
      description,
      image: resolvedImage.url,
      imageHint: item.imageAlt || resolvedImage.alt,
      content,
      slotId,
    });

    console.log(
      `[DirectPublisher] Publishing "${title}" (Slot: ${slotId}, Score: ${qualityReport.totalScore}/100, Words: ${qualityReport.breakdown.wordCount}, Image: ${resolvedImage.url})...`
    );

    const res = await fetch(`${baseUrl}/api/admin/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-api-key': apiKey,
      },
      body: payload,
    });

    const bodyText = await res.text();
    let resultJson;
    try {
      resultJson = JSON.parse(bodyText);
    } catch {
      throw new Error(`Unexpected response from /api/admin/posts (HTTP ${res.status}): ${bodyText}`);
    }

    if (!res.ok || !resultJson.success) {
      throw new Error(`Firestore publication failed (HTTP ${res.status}): ${resultJson.error || bodyText}`);
    }

    existing.slugs.add(slug);
    existing.titles.add(title.toLowerCase());
    existing.slotIds.add(slotId);
    existing.usedImages.add(resolvedImage.url);

    const postUrl = `${baseUrl}/blog/${slug}`;
    await new Promise((r) => setTimeout(r, 2000));

    const paragraphs = content
      .split('\n\n')
      .map((p) => p.trim())
      .filter(
        (p) =>
          p.length > 60 &&
          !/^[#>|\-*]/.test(p) &&
          !p.includes('http') &&
          !p.includes('`') &&
          !p.includes('*') &&
          !p.includes('&')
      );
    const excerpts = paragraphs.slice(0, 2).map((p) => p.substring(0, 45));

    await verifyLiveArticleContent(postUrl, title, excerpts);

    publishedResults.push({
      success: true,
      slotId,
      title,
      slug,
      postUrl,
      image: resolvedImage.url,
      qualityScore: qualityReport.totalScore,
      wordCount: qualityReport.breakdown.wordCount,
    });
  }

  return publishedResults;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const subcommand = args[0] || 'prepare';
  const dateArg = args.find((a) => a.startsWith('--date='))?.split('=')[1];
  const slotArg = args.find((a) => a.startsWith('--slot='))?.split('=')[1];
  const routeArg = args.find((a) => a.startsWith('--route='))?.split('=')[1];
  const fileArg = args.find((a) => a.startsWith('--file='))?.split('=')[1];
  const includeEvening = args.includes('--include-evening');
  const eveningOnly = args.includes('--evening-only');
  const force = args.includes('--force');

  if (subcommand === 'prepare') {
    prepareDueSlots({
      date: dateArg,
      slot: slotArg,
      route: routeArg,
      includeEvening,
      eveningOnly,
      force,
    })
      .then((brief) => {
        console.log(JSON.stringify(brief, null, 2));
        process.exit(0);
      })
      .catch((err) => {
        console.error('[DirectPublisher] Prepare failed:', err.message);
        process.exit(1);
      });
  } else if (subcommand === 'publish') {
    if (!fileArg) {
      console.error('Usage: node scripts/direct-slot-publisher.js publish --file=<path-to-json>');
      process.exit(1);
    }
    publishAuthoredSlotFile(fileArg, { force })
      .then((results) => {
        console.log(JSON.stringify({ success: true, published: results }, null, 2));
        process.exit(0);
      })
      .catch((err) => {
        console.error('[DirectPublisher] Publish failed:', err.message);
        process.exit(1);
      });
  } else {
    console.error(`Unknown subcommand "${subcommand}". Expected "prepare" or "publish".`);
    process.exit(1);
  }
}

module.exports = {
  prepareDueSlots,
  publishAuthoredSlotFile,
};

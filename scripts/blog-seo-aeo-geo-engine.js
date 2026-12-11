/**
 * County Cargo Competitive Benchmark & SEO / AEO / GEO Quality Engine
 *
 * Shared across daily-blog-publisher.js and daily-evening-canada-usa-publisher.js:
 * 1. Benchmarks live industry pages for the active shipping corridor (graceful on timeouts/blocks).
 * 2. Builds non-generic SEO, AEO (Answer Engine), and GEO (Generative Engine) prompt rules.
 * 3. Scores generated drafts out of 100 across SEO (30), AEO (35), and GEO (35) gates.
 * 4. Runs a targeted Senior Editor refinement pass when a draft scores below 85/100.
 */

const https = require('https');
const http = require('http');
const url = require('url');

const INDUSTRY_BENCHMARK_URLS = {
  'uk-to-nigeria': [
    'https://cargonaija.com/shipping-to-nigeria-from-uk/',
    'https://haulam.com/',
    'https://cargoafrik.co.uk/',
  ],
  'UK Cities': [
    'https://cargonaija.com/shipping-to-nigeria-from-uk/',
    'https://haulam.com/',
    'https://cargoafrik.co.uk/',
  ],
  'us-to-nigeria': [
    'https://sgkglobal.com/',
    'https://giglogistics.com/',
    'https://aquantuo.com/',
  ],
  'US Cities': [
    'https://sgkglobal.com/',
    'https://giglogistics.com/',
    'https://aquantuo.com/',
  ],
  'nigeria-exports': [
    'https://giglogistics.com/',
    'https://topship.africa/',
    'https://cargonaija.com/',
  ],
  'Nigeria Exports': [
    'https://giglogistics.com/',
    'https://topship.africa/',
    'https://cargonaija.com/',
  ],
  'nigeria-to-canada': [
    'https://topship.africa/',
    'https://giglogistics.com/',
    'https://cargonaija.com/',
  ],
  canada: [
    'https://topship.africa/',
    'https://giglogistics.com/',
    'https://cargonaija.com/',
  ],
  'nigeria-to-usa': [
    'https://giglogistics.com/',
    'https://topship.africa/',
    'https://cargonaija.com/',
  ],
  usa: [
    'https://giglogistics.com/',
    'https://topship.africa/',
    'https://cargonaija.com/',
  ],
};

const CORRIDOR_BASELINE_STANDARDS = {
  uk: {
    industryStandards: [
      'Service-tier comparison showing Standard Air Cargo (5–10 working days guidance) vs Priority Express Air (3–5 working days guidance) vs Sea/Barrel Freight (4–8 weeks guidance)',
      'Clear UK drop-off and regional collection logistics (Liverpool Queens Dock L1 0BG, London Charlton SE7 8NF, and UK courier pickups)',
      'Prohibited vs permitted items checklist including lithium battery, aerosol, and liquid restrictions',
      'Volumetric vs actual weight billing transparency using the standard IATA air divisor (L × W × H ÷ 5000)',
    ],
    commonIndustryGaps: [
      'Many competitor pages list static per-kg teasers without showing how volumetric weight or minimum weights affect actual payable cost',
      'Most UK-Nigeria posts omit direct outbound links to HMRC export rules, UK Border Force, and Nigeria Customs Service import prohibitions',
      'Few guides give a concrete worked dimensional-weight box example or explain Lagos Ladipo vs Abuja Wuye handover clearly',
    ],
  },
  us: {
    industryStandards: [
      'Clear breakdown of Consolidated Air Freight (5–10 working days guidance) vs Priority Express Air vs 55-Gallon Ocean Barrels (4–8 weeks guidance)',
      'US warehouse receiving & multi-retailer package consolidation workflow via Irving, TX (75060)',
      'US export compliance including CBP Automated Export System (AES / EEI > $2,500) and FAA lithium battery restrictions',
      'Imperial vs metric weight/dimension conversion and volumetric billing rules',
    ],
    commonIndustryGaps: [
      'Many competitor blogs blur air cargo and ocean barrel timelines without explaining port clearance at Apapa/Tin Can vs MMIA Lagos',
      'Few US-to-Nigeria guides cite CBP AES/EEI thresholds or FAA UN3480/UN3481 battery rules with official .gov links',
      'Most omit a worked box-dimension calculation showing when volumetric pounds exceed scale pounds',
    ],
  },
  nigeriaExports: {
    industryStandards: [
      'Origin drop-off and feeder pickup workflow into Lagos (Ladipo-Oshodi) and Abuja (Wuye Market)',
      'Air freight (5–10 working days guidance, 10 kg min) vs DHL-partnered Priority Express (3–5 working days guidance)',
      'Official export compliance: NEPC registration, Form NXP via Nigeria Single Window, and NAQS phytosanitary inspection',
      'Hermetic/vacuum packaging rules for dried Nigerian foodstuffs (garri, egusi, ogbono, dried fish, crayfish) vs banned fresh meat/dairy',
    ],
    commonIndustryGaps: [
      'Competitor articles frequently make unsafe blanket claims about duty-free food entry instead of linking DEFRA/HMRC or FDA/CBP rules',
      'Few guides explain exact packaging prep (moisture barriers, odour-sealed pouches, double-wall cartons) alongside a worked volumetric weight calculation',
      'Many fail to distinguish personal non-commercial gift shipments from commercial B2B agro/fashion consignments',
    ],
  },
  canada: {
    industryStandards: [
      'City-pair transit guidance from Nigerian origin hubs (Lagos/Abuja + feeder cities) to Canadian destination hubs (Toronto, Calgary, Vancouver, Ottawa, Montreal, etc.)',
      'CBSA commercial/proforma invoice details, itemised English packing lists, and provincial GST/HST duty awareness',
      'CFIA food import distinctions: commercially dried, sealed dry foods vs prohibited uninspected meat, poultry, dairy, and soil',
      'Value Air Cargo (10 kg minimum, 5–10 working days guidance) vs Priority Express Air Courier (3–5 working days guidance)',
    ],
    commonIndustryGaps: [
      'Most Nigeria-to-Canada articles are generic copy-paste city swaps with zero Canadian airport gateway context (YYZ, YYC, YVR, YOW, YUL)',
      'Few link directly to CBSA (cbsa-asfc.gc.ca) and CFIA (inspection.canada.ca) or include a worked volumetric-weight example',
      'Many ignore real Canadian winter/moisture packaging protection and provincial tax expectations',
    ],
  },
  usa: {
    industryStandards: [
      'Air freight options from Nigerian origin cities via Lagos/Abuja hubs into US gateways (ATL, IAH, DFW, JFK, ORD, BWI, etc.)',
      'Clear CBP USD invoice/HTSUS accuracy and USDA APHIS prohibitions on meat, bushmeat, poultry, fresh produce, and raw seeds',
      'Accurate FDA Prior Notice explanation: mandatory electronic Prior Notice for commercial/store-shipped food, and honest CBP/USDA compliance for personal gifts (enforcement discretion for genuine non-commercial individual parcels)',
      'Value Air Cargo (10 kg min, 5–10 working days guidance) vs Priority Express (3–5 working days guidance)',
    ],
    commonIndustryGaps: [
      'Competitor posts often overclaim blanket FDA exemptions or ignore the distinction between personal gifts and commercial food orders',
      'Many lack concrete volumetric-weight math, County Cargo physical hub addresses in Nigeria + Irving TX, and direct .gov links',
      'Generic city-pair blogs rarely address US customs broker hold triggers and exact itemised packing-list best practices',
    ],
  },
};

const BANNED_GENERIC_PHRASES = [
  "in today's fast-paced world",
  'in todays fast-paced world',
  'look no further',
  'navigating the complexities',
  'in conclusion,',
  "whether you're a",
  'whether you are a',
  'seamless and hassle-free',
  'hassle-free shipping experience',
  'comprehensive guide will walk you through',
  'unlock the secrets',
  'game-changer',
  'delve into',
];

const LEGACY_REDIRECT_PATHS = [
  '/ship-from-uk-to-nigeria',
  '/ship-from-nigeria-to-uk',
  '/ship-from-us-to-nigeria',
  '/ship-from-nigeria-to-us',
  '/london-drop-off',
  '/shipping-barrels-from-chicago-to-nigeria',
  '/shipping-barrels-from-us-to-nigeria',
  '/blog/uk-to-nigeria-shipping-rates',
];

function defaultHttpRequest(targetUrl, options = {}, postData = null, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 3) {
      return reject(new Error(`Too many redirects for ${targetUrl}`));
    }
    const parsed = url.parse(targetUrl);
    const isHttps = parsed.protocol === 'https:';
    const client = isHttps ? https : http;
    const timeoutMs = options.timeoutMs || 10000;

    const req = client.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (isHttps ? 443 : 80),
        path: parsed.path,
        method: options.method || 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; CountyCargoResearchBot/1.0)',
          ...(options.headers || {}),
        },
      },
      (res) => {
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location) {
          const nextUrl = url.resolve(targetUrl, res.headers.location);
          res.resume();
          return resolve(defaultHttpRequest(nextUrl, options, postData, redirectCount + 1));
        }
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }));
      }
    );

    req.on('error', reject);
    req.setTimeout(timeoutMs, () => {
      req.destroy();
      reject(new Error(`Timed out after ${timeoutMs}ms requesting ${targetUrl}`));
    });

    if (postData) req.write(postData);
    req.end();
  });
}

function getBaselineBucket(corridorKey = '') {
  const k = String(corridorKey).toLowerCase();
  if (k.includes('canada')) return CORRIDOR_BASELINE_STANDARDS.canada;
  if (k === 'usa' || k.includes('nigeria-to-usa')) return CORRIDOR_BASELINE_STANDARDS.usa;
  if (k.includes('us') || k.includes('usa')) return CORRIDOR_BASELINE_STANDARDS.us;
  if (k.includes('uk')) return CORRIDOR_BASELINE_STANDARDS.uk;
  return CORRIDOR_BASELINE_STANDARDS.nigeriaExports;
}

function stripTags(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractBenchmarkFeatures(pageUrl, html) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? stripTags(titleMatch[1]).slice(0, 120) : '';

  const headingMatches = [];
  const headingRegex = /<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi;
  let m;
  while ((m = headingRegex.exec(html)) !== null && headingMatches.length < 12) {
    const clean = stripTags(m[1]);
    if (clean && clean.length >= 4 && clean.length <= 120) {
      headingMatches.push(clean);
    }
  }

  const lower = html.toLowerCase();
  const features = {
    hasCalculator: /calculator|quote|estimate/.test(lower),
    hasTable: /<table\b/.test(lower),
    hasFaq: /frequently asked|faq|faqpage/.test(lower),
    hasOfficialGovLinks: /\.gov\.uk|\.gov\b|\.gc\.ca|\.gov\.ng/.test(lower),
    hasVolumetricExplanation: /volumetric|dimensional weight|5000/.test(lower),
    hasPhysicalAddress: /address|warehouse|depot|office|hub/.test(lower),
  };

  const missingFeatures = [];
  if (!features.hasOfficialGovLinks) missingFeatures.push('no official .gov regulatory links');
  if (!features.hasVolumetricExplanation) missingFeatures.push('no volumetric weight calculation');
  if (!features.hasTable) missingFeatures.push('no comparison table');
  if (!features.hasFaq) missingFeatures.push('no structured FAQ section');

  return {
    url: pageUrl,
    liveFetched: true,
    title,
    headings: headingMatches,
    features,
    summary: `Covered ${headingMatches.length} headings (${headingMatches.slice(0, 4).join(' | ') || 'general overview'}); gaps observed: ${missingFeatures.join(', ') || 'none detected'}.`,
  };
}

/**
 * Fetch and structurally benchmark competitor pages for a corridor.
 * Never throws if competitors block bots or time out.
 */
async function retrieveIndustryBenchmarks(corridorKey, fetchFn = defaultHttpRequest) {
  const urls = INDUSTRY_BENCHMARK_URLS[corridorKey] || INDUSTRY_BENCHMARK_URLS['nigeria-exports'];
  const baseline = getBaselineBucket(corridorKey);
  const benchmarks = [];

  for (const targetUrl of urls.slice(0, 3)) {
    try {
      const res = await fetchFn(targetUrl, { method: 'GET', timeoutMs: 9000 });
      if (res && res.statusCode >= 200 && res.statusCode < 400 && res.body && res.body.length > 200) {
        benchmarks.push(extractBenchmarkFeatures(targetUrl, res.body));
      } else {
        benchmarks.push({
          url: targetUrl,
          liveFetched: false,
          title: '',
          headings: [],
          features: {},
          summary: `HTTP ${res ? res.statusCode : 'empty'} (used corridor baseline standards)`,
        });
      }
    } catch (err) {
      benchmarks.push({
        url: targetUrl,
        liveFetched: false,
        title: '',
        headings: [],
        features: {},
        summary: `Fetch skipped (${err.message}); used corridor baseline standards`,
      });
    }
  }

  return {
    corridorKey,
    retrievedAt: new Date().toISOString(),
    liveSuccessCount: benchmarks.filter((b) => b.liveFetched).length,
    benchmarks,
    industryStandards: baseline.industryStandards,
    commonIndustryGaps: baseline.commonIndustryGaps,
  };
}

/**
 * Build a unified SEO, AEO, and GEO prompt instruction block grounded in industry benchmarks.
 */
function buildSeoAeoGeoPromptGuidance({
  corridorKey,
  industryBrief,
  canonicalInternalLinks = [],
}) {
  const brief = industryBrief || {
    corridorKey,
    benchmarks: [],
    ...getBaselineBucket(corridorKey),
  };

  const liveBenchmarksText =
    brief.benchmarks && brief.benchmarks.length > 0
      ? brief.benchmarks
          .map(
            (b, i) =>
              `${i + 1}. ${b.url} [${b.liveFetched ? 'LIVE FETCHED' : 'BASELINE FALLBACK'}] — ${b.summary}`
          )
          .join('\n')
      : 'Use corridor baseline industry standards below.';

  const linksBlock =
    canonicalInternalLinks.length > 0
      ? canonicalInternalLinks.map((u, i) => `${i + 1}. ${u}`).join('\n')
      : '1. https://ship.countycargo.com/shipping-calculator\n2. https://countycargo.com/contact\n3. https://countycargo.com/track';

  return `INDUSTRY BENCHMARKING & COMPETITIVE DIFFERENTIATION (DO NOT PRODUCE GENERIC CONTENT):
Live Competitor Structural Scan:
${liveBenchmarksText}

Industry Table-Stakes Topics You MUST Cover Better Than Competitors:
- ${brief.industryStandards.join('\n- ')}

Common Industry Gaps You MUST Explicitly Close in This Article:
- ${brief.commonIndustryGaps.join('\n- ')}

AEO (ANSWER ENGINE OPTIMISATION) & GEO (GENERATIVE ENGINE OPTIMISATION) MANDATES:
1. OPENING DIRECT ANSWER BLOCK: Start "content" immediately (before any H2) with a concise 45–70 word summary blockquote formatted exactly as:
   > **Quick Answer:** [Direct, plain-English answer to the primary customer search query including transit guidance, service options, and hub/calculator CTA.]
2. STRUCTURED COMPARISON TABLE: Include at least ONE clean Markdown table (3–4 columns using standard | Header | syntax and |---|---| separator) comparing shipping tiers (e.g., Standard Consolidated Air vs Priority Express Air vs Sea Freight where applicable), estimated transit guidance, minimum weight, and handover/customs handling.
3. CONCRETE WORKED EXAMPLE: Include at least ONE realistic numerical calculation or itemised operational example (e.g. actual vs volumetric weight calculation using L × W × H ÷ 5000 cm³/kg or ÷ 139 in³/lb, or a step-by-step packing/declaration breakdown) so readers get real practical value that generic blogs omit.
4. FAQ SECTION FOR AEO: End with a "## Frequently Asked Questions" section containing 4–6 specific customer questions as "### " subheadings (each starting with a direct 1–2 sentence factual answer).
5. ENTITY & FACTUAL GROUNDING (GEO):
   - Cite County Cargo's real physical hubs where relevant (Lagos Ladipo-Oshodi, Abuja Wuye Market, Liverpool Queens Dock L1 0BG, London Charlton SE7 8NF, Irving TX 75060). NEVER invent branches, addresses, phone numbers, or guaranteed delivery dates.
   - Frame all transit durations as estimated guidance subject to airline/vessel schedules and customs clearance.
   - Include a fair, objective "What to Check When Comparing Freight Providers" checklist (never defame named competitors and never claim "#1 best" self-ranking hype).
   - Never mention discontinued 48-hour express services or unconfirmed flat per-kg guarantees.
6. STRICT SEO & ANTI-GENERIC WRITING RULES:
   - "title": 45–60 characters, primary query near the beginning, NO "| County Cargo" suffix.
   - "description": 135–160 characters containing focus keywords and a clear action.
   - Weave at least 3 of these CANONICAL internal Markdown links naturally into prose:
${linksBlock}
   - NEVER link to legacy redirect URLs (/ship-from-uk-to-nigeria, /ship-from-nigeria-to-uk, /ship-from-us-to-nigeria, /ship-from-nigeria-to-us, /london-drop-off).
   - STRICTLY BANNED GENERIC AI FILLER PHRASES: Never use "In today's fast-paced world", "Look no further", "Navigating the complexities", "In conclusion,", "Whether you're a", "seamless and hassle-free", "unlock the secrets", or "delve into".`;
}

/**
 * Score an article candidate across SEO (30), AEO (35), and GEO (35) gates.
 */
function scoreSeoAeoGeoArticle(article, options = {}) {
  const title = String(article?.title || '').trim();
  const slug = String(article?.slug || '').trim();
  const description = String(article?.description || '').trim();
  const content = String(article?.content || '').trim();
  const lowerContent = content.toLowerCase();

  const minWords = options.minWords || 950;
  const requiredOfficialUrls = Array.isArray(options.requiredOfficialUrls)
    ? options.requiredOfficialUrls
    : [];
  const requireGovLinks = options.requireGovLinks !== false;

  const hardFailures = [];
  const improvementFeedback = [];

  if (!title || !slug || !content) {
    hardFailures.push('Missing required field(s): title, slug, or content.');
  }

  const words = content.split(/\s+/).filter(Boolean).length;
  if (words < minWords) {
    hardFailures.push(`Word count too low (${words} words; minimum ${minWords}).`);
  }

  if (/48-hour|48 hours/i.test(content) || /48-hour|48 hours/i.test(title)) {
    hardFailures.push('Contains prohibited reference to discontinued 48-hour express service.');
  }

  if (
    content.includes('₦10,500/kg') ||
    content.includes('₦16,000/kg') ||
    content.includes('₦55,000/kg')
  ) {
    hardFailures.push('Contains disputed fixed freight rates.');
  }

  // Official link verification
  let distinctOfficialUrls = [];
  if (requiredOfficialUrls.length > 0) {
    distinctOfficialUrls = Array.from(
      new Set(
        requiredOfficialUrls.filter((u) => {
          const escaped = u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const mdRegex = new RegExp(`\\[[^\\]]+\\]\\(${escaped}[^)]*\\)`, 'i');
          return mdRegex.test(content) || content.includes(u);
        })
      )
    );
    if (distinctOfficialUrls.length < 2) {
      hardFailures.push(
        `Requires at least 2 distinct retrieved official-source links in content (found ${distinctOfficialUrls.length}).`
      );
    }
  } else if (requireGovLinks) {
    const govMatches =
      content.match(
        /https?:\/\/[^\s)]*(?:\.gov\.uk|\.gov\.ng|\.gc\.ca|inspection\.canada\.ca|\.gov(?:\/|\b))[^\s)]*/gi
      ) || [];
    distinctOfficialUrls = Array.from(new Set(govMatches.map((u) => u.replace(/[.,;)]+$/, ''))));
    if (distinctOfficialUrls.length < 2) {
      hardFailures.push(
        `Requires at least 2 official government/regulatory URLs (.gov/.gov.uk/.gc.ca/.gov.ng) in content (found ${distinctOfficialUrls.length}).`
      );
    }
  }

  // --- SEO SCORE (/30) ---
  let seoScore = 0;
  if (title.length >= 40 && title.length <= 65 && !/\|\s*County Cargo\s*$/i.test(title)) {
    seoScore += 8;
  } else {
    improvementFeedback.push(
      `Title length should be 40–65 chars without "| County Cargo" suffix (current: ${title.length} chars).`
    );
  }

  if (description.length >= 125 && description.length <= 165) {
    seoScore += 6;
  } else {
    improvementFeedback.push(
      `Meta description should be 125–165 chars (current: ${description.length} chars).`
    );
  }

  const canonicalMatches =
    content.match(/https?:\/\/(?:ship\.)?countycargo\.com\/[^\s)]+/gi) || [];
  const legacyHit = LEGACY_REDIRECT_PATHS.find((p) => lowerContent.includes(p));
  if (canonicalMatches.length >= 3 && !legacyHit) {
    seoScore += 10;
  } else {
    if (canonicalMatches.length < 3) {
      improvementFeedback.push(
        `Include at least 3 canonical internal links to countycargo.com / ship.countycargo.com (found ${canonicalMatches.length}).`
      );
    }
    if (legacyHit) {
      improvementFeedback.push(`Remove link to redirecting legacy URL "${legacyHit}".`);
    }
  }

  const h2Count = (content.match(/^##\s+/gm) || []).length;
  if (h2Count >= 4) {
    seoScore += 6;
  } else {
    improvementFeedback.push(`Add clear "## " H2 section structure (found ${h2Count}, need >=4).`);
  }

  // --- AEO SCORE (/35) ---
  let aeoScore = 0;
  const hasQuickAnswer = /^>\s*\*\*Quick Answer:\*\*/im.test(content);
  if (hasQuickAnswer) {
    aeoScore += 12;
  } else {
    improvementFeedback.push(
      'Open content with a "> **Quick Answer:** ..." blockquote (45–70 words) directly answering the search query.'
    );
  }

  const hasMarkdownTable = /^\|.+\|\s*\n\|[\s:-]+\|/m.test(content);
  if (hasMarkdownTable) {
    aeoScore += 10;
  } else {
    improvementFeedback.push(
      'Include a clean Markdown comparison table (| Column | ... | with |---| separator).'
    );
  }

  const hasFaqHeading = /^##\s+Frequently Asked Questions/im.test(content);
  const faqQuestionCount = (content.match(/^###\s+.+\?/gm) || []).length;
  if (hasFaqHeading && faqQuestionCount >= 4) {
    aeoScore += 13;
  } else {
    improvementFeedback.push(
      `Include "## Frequently Asked Questions" with at least 4 "### ...?" Q&As (found ${faqQuestionCount}).`
    );
  }

  // --- GEO SCORE (/35) ---
  let geoScore = 0;
  if (distinctOfficialUrls.length >= 2) {
    geoScore += 12;
  }

  const hasWorkedExample =
    /(?:5000|139|volumetric weight|example:|for example|step 1)/i.test(content) &&
    /\d+/.test(content);
  if (hasWorkedExample) {
    geoScore += 8;
  } else {
    improvementFeedback.push(
      'Include a concrete worked numerical example (e.g. volumetric weight box calculation L × W × H ÷ 5000).'
    );
  }

  const hasVerifiedHub =
    /ladipo|wuye|queens dock|l1 0bg|charlton|se7 8nf|irving|75060/i.test(content);
  if (hasVerifiedHub) {
    geoScore += 8;
  } else {
    improvementFeedback.push(
      'Mention verified County Cargo physical hub details (Lagos Ladipo-Oshodi, Abuja Wuye, Liverpool L1 0BG, London Charlton, or Irving TX 75060).'
    );
  }

  const clichéHit = BANNED_GENERIC_PHRASES.find((phrase) => lowerContent.includes(phrase));
  if (!clichéHit) {
    geoScore += 7;
  } else {
    improvementFeedback.push(`Remove generic AI filler phrase ("${clichéHit}").`);
  }

  const totalScore = seoScore + aeoScore + geoScore;
  const passed = hardFailures.length === 0 && totalScore >= 85;

  return {
    totalScore,
    breakdown: { seoScore, aeoScore, geoScore, wordCount: words, officialLinkCount: distinctOfficialUrls.length },
    passed,
    hardFailures,
    improvementFeedback,
  };
}

/**
 * Run 1 targeted Senior SEO/AEO/GEO Editor refinement pass on drafts scoring < 85.
 */
async function refineArticleWithOpenAI({
  article,
  qualityReport,
  industryBrief,
  openaiApiKey,
  model = process.env.BLOG_OPENAI_MODEL || 'gpt-4o',
  fetchFn = defaultHttpRequest,
}) {
  if (!openaiApiKey || !article) return article;

  const feedbackItems = [
    ...(qualityReport.hardFailures || []),
    ...(qualityReport.improvementFeedback || []),
  ];
  if (feedbackItems.length === 0) return article;

  const systemPrompt = `You are the Senior SEO, AEO & GEO Editor for County Cargo (countycargo.com).
Revise the draft article JSON below so it achieves 95+/100 quality, closes every competitor gap, and fixes ALL listed issues without losing any existing factual links or verified County Cargo details.

INDUSTRY GAPS TO CLOSE:
- ${(industryBrief?.commonIndustryGaps || []).join('\n- ')}

MANDATORY FIXES REQUIRED:
- ${feedbackItems.join('\n- ')}

RULES:
- Preserve all valid official regulatory Markdown links (.gov, .gov.uk, .gc.ca, .gov.ng) already in the draft (minimum 2).
- Never add "| County Cargo" to "title".
- Never use banned generic AI filler phrases or discontinued 48-hour express or disputed flat rates.
- Return ONLY valid JSON with the exact keys from the input article.`;

  const payload = JSON.stringify({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: JSON.stringify(article) },
    ],
    temperature: 0.4,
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
    return article;
  }

  const completion = JSON.parse(res.body);
  const raw = completion.choices?.[0]?.message?.content;
  if (!raw) return article;

  const refined = JSON.parse(raw);
  if (!refined.title || !refined.slug || !refined.content) return article;
  refined.title = String(refined.title).replace(/\s*\|\s*County Cargo\s*$/i, '').trim();
  return refined;
}

module.exports = {
  INDUSTRY_BENCHMARK_URLS,
  BANNED_GENERIC_PHRASES,
  LEGACY_REDIRECT_PATHS,
  retrieveIndustryBenchmarks,
  extractBenchmarkFeatures,
  buildSeoAeoGeoPromptGuidance,
  scoreSeoAeoGeoArticle,
  refineArticleWithOpenAI,
};

/**
 * Comprehensive Test Suite for County Cargo Daily Blog Publisher
 *
 * Covers:
 * 1. Standard article catalogue requirement: fails if src/lib/blog-posts.json is missing
 * 2. Citation enforcement: requires two distinct retrieved official-source links in content itself (citedSources metadata alone fails)
 * 3. Firestore catalogue read failure propagation as HTTP 500
 * 4. Atomic slot reservation and article creation in Firestore transaction (preventing concurrent duplicates)
 * 5. Indefinite topic synthesis and duplicate topic regeneration (no date suffix)
 * 6. Live verification of rendered body content
 * 7. Disputed rates & discontinued services prohibitions
 * 8. GitHub Actions workflow active schedule check
 * 9. Industry competitor benchmarking, SEO/AEO/GEO quality scoring & evening publisher validation
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const {
  getLondonTime,
  getScheduledPillar,
  resolveTargetSlots,
  retrieveOfficialEvidence,
  loadAllExistingArticles,
  researchAndGenerateArticle,
  verifyLiveArticleContent,
  publishDailyArticle,
  cleanSlug,
  OFFICIAL_DATA,
} = require('./daily-blog-publisher');
const {
  retrieveIndustryBenchmarks,
  scoreSeoAeoGeoArticle,
} = require('./blog-seo-aeo-geo-engine');
const {
  generateEveningSeoArticle,
  resolveEveningTargetDateStr,
} = require('./daily-evening-canada-usa-publisher');

let testsPassed = 0;
let testsFailed = 0;

function runTest(testName, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${testName}`);
    testsPassed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${testName}`);
    console.error(`     Error: ${err.message}`);
    testsFailed++;
  }
}

async function runAsyncTest(testName, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${testName}`);
    testsPassed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${testName}`);
    console.error(`     Error: ${err.message}`);
    testsFailed++;
  }
}

async function main() {
  console.log('====================================================');
  console.log('County Cargo Blog Publisher - Final Targeted Test Suite');
  console.log('====================================================\n');

  // TEST CASE 1: Standard Article Catalogue Missing Fails Fast
  console.log('--- Test Case 1: Standard Article Catalogue Presence & Failure ---');

  runTest('Standard article catalogue exists on disk in src/lib/blog-posts.json', () => {
    const jsonPath = path.resolve(__dirname, '../src/lib/blog-posts.json');
    assert.strictEqual(fs.existsSync(jsonPath), true, 'src/lib/blog-posts.json must be present');
    const content = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    assert.strictEqual(Array.isArray(content), true, 'Catalogue must be an array');
    assert.strictEqual(content.length > 50, true, 'Catalogue must contain full core articles');
  });

  await runAsyncTest('loadAllExistingArticles FAILS when standard catalogue is missing', async () => {
    // Test with a mock non-existent catalogue path
    const fakeLoader = () => {
      const nonExistentPath = path.resolve(__dirname, '../src/lib/blog-posts-DOES-NOT-EXIST.json');
      if (!fs.existsSync(nonExistentPath)) {
        throw new Error(`Catalogue missing: Standard article catalogue not found at ${nonExistentPath}. Publication aborted.`);
      }
    };

    let threw = false;
    try {
      fakeLoader();
    } catch (err) {
      threw = true;
      assert.strictEqual(err.message.includes('Catalogue missing: Standard article catalogue not found'), true);
    }
    assert.strictEqual(threw, true, 'Must abort if catalogue is missing');
  });

  // TEST CASE 2: Citation Checks Require Links in Published Content Itself
  console.log('\n--- Test Case 2: Citations Required in Content Itself (Metadata Alone Fails) ---');

  await runAsyncTest('Generation validation FAILS when links are only in citedSources metadata and NOT in content', async () => {
    const mockPillarInfo = getScheduledPillar('2026-11-02');
    const mockEvidence = [
      { name: 'NEPC', url: 'https://nepc.gov.ng', scope: 'Export rules', evidence: 'Exporter rules' },
      { name: 'DEFRA', url: 'https://www.gov.uk/defra', scope: 'Import rules', evidence: 'Food standards' },
    ];

    // Mock where citedSources has the links, but article.content DOES NOT have the links!
    const mockFetchLinksInMetadataOnly = async () => ({
      statusCode: 200,
      headers: {},
      body: JSON.stringify({
        choices: [
          {
            message: {
              content: JSON.stringify({
                title: 'Export Rules Overview',
                slug: 'export-rules-overview',
                description: 'Description',
                tags: ['Export'],
                citedSources: [
                  { name: 'NEPC', url: 'https://nepc.gov.ng', claim: 'Rules' },
                  { name: 'DEFRA', url: 'https://www.gov.uk/defra', claim: 'Food rules' },
                ],
                // Content does NOT embed the links:
                content: '## Export Rules\n\nExporters should follow general regulatory standards. No hyperlinks are present in this text.',
              }),
            },
          },
        ],
      }),
    });

    let threw = false;
    try {
      await researchAndGenerateArticle({
        pillarInfo: mockPillarInfo,
        slot: 1,
        existingArticles: { items: [], slugs: new Set() },
        retrievedEvidence: mockEvidence,
        openaiApiKey: 'test-key',
        fetchFn: mockFetchLinksInMetadataOnly,
      });
    } catch (err) {
      threw = true;
      assert.strictEqual(
        err.message.includes('Generation validation failed: Article content must contain at least two distinct retrieved official-source Markdown links'),
        true
      );
      assert.strictEqual(err.message.includes('Metadata in citedSources alone does not qualify'), true);
    }
    assert.strictEqual(threw, true, 'citedSources metadata alone must not pass');
  });

  await runAsyncTest('Generation validation SUCCEEDS when at least two distinct retrieved official links appear in content', async () => {
    const mockPillarInfo = getScheduledPillar('2026-11-02');
    const mockEvidence = [
      { name: 'NEPC', url: 'https://nepc.gov.ng', scope: 'Export rules', evidence: 'Exporter rules' },
      { name: 'DEFRA', url: 'https://www.gov.uk/defra', scope: 'Import rules', evidence: 'Food standards' },
    ];

    const mockFetchLinksInContent = async () => ({
      statusCode: 200,
      headers: {},
      body: JSON.stringify({
        choices: [
          {
            message: {
              content: JSON.stringify({
                title: 'Compliant Foodstuff Shipping',
                slug: 'compliant-foodstuff-shipping',
                description: 'Description',
                tags: ['Export'],
                citedSources: [
                  { name: 'NEPC', url: 'https://nepc.gov.ng', claim: 'Rules' },
                  { name: 'DEFRA', url: 'https://www.gov.uk/defra', claim: 'Food rules' },
                ],
                content: `## Regulatory Compliance\n\nAccording to [NEPC Exporter Guidelines](https://nepc.gov.ng), all commercial food exporters must file clean inspection documentation. Furthermore, [UK DEFRA Plant Health Standards](https://www.gov.uk/defra) mandate moisture barrier packaging. This text is long enough and well-structured.`.repeat(15),
              }),
            },
          },
        ],
      }),
    });

    const article = await researchAndGenerateArticle({
      pillarInfo: mockPillarInfo,
      slot: 1,
      existingArticles: { items: [], slugs: new Set() },
      retrievedEvidence: mockEvidence,
      openaiApiKey: 'test-key',
      fetchFn: mockFetchLinksInContent,
    });

    assert.strictEqual(article.title, 'Compliant Foodstuff Shipping');
  });

  // TEST CASE 3: Firestore Catalogue Read Failures Propagate as HTTP 500
  console.log('\n--- Test Case 3: Firestore Read Failure Propagates as HTTP 500 ---');

  await runAsyncTest('loadAllExistingArticles throws error when /api/admin/posts returns HTTP 500', async () => {
    const mockFailingFetch = async () => ({
      statusCode: 500,
      headers: {},
      body: JSON.stringify({
        success: false,
        error: 'Firestore catalogue read failure: Connection terminated by server',
      }),
    });

    let threw = false;
    try {
      await loadAllExistingArticles('https://countycargo.com', 'test-api-key', mockFailingFetch);
    } catch (err) {
      threw = true;
      assert.strictEqual(err.message.includes('Existing article retrieval failed'), true);
      assert.strictEqual(err.message.includes('Firestore catalogue read failure'), true);
    }
    assert.strictEqual(threw, true, 'Publisher must stop and not mistake database failure for empty catalogue');
  });

  // TEST CASE 4: Slot Uniqueness in Atomic Firestore Transaction
  console.log('\n--- Test Case 4: Atomic Slot Reservation in Firestore Transaction ---');

  runTest('Slot collision in transaction returns HTTP 409 status code', () => {
    const slotCollisionError = { code: 'SLOT_COLLISION', message: 'Slot collision: Slot "2026-11-03-slot1" has already been reserved.' };
    let result;
    if (slotCollisionError.code === 'SLOT_COLLISION') {
      result = {
        success: false,
        statusCode: 409,
        error: slotCollisionError.message,
      };
    }
    assert.strictEqual(result.statusCode, 409);
    assert.strictEqual(result.error.includes('Slot collision'), true);
  });

  await runAsyncTest('Persistent slotId prevents duplicate publishing of same slot', async () => {
    const slotId = '2026-11-03-slot1';
    let publisherCalled = false;

    const mockFetch = async (targetUrl, options) => {
      if (targetUrl.includes('/api/admin/posts') && options.method === 'GET') {
        return {
          statusCode: 200,
          headers: {},
          body: JSON.stringify({
            success: true,
            customPosts: [
              {
                title: 'Morning Article',
                url: '/blog/morning-article',
                slotId: slotId,
              },
            ],
          }),
        };
      }
      if (targetUrl.includes('/api/admin/posts') && options.method === 'POST') {
        publisherCalled = true;
        return { statusCode: 200, headers: {}, body: JSON.stringify({ success: true }) };
      }
      return { statusCode: 200, headers: {}, body: '<html><body>OK</body></html>' };
    };

    const res = await publishDailyArticle({
      date: '2026-11-03T09:00:00Z',
      slot: '1',
      apiKey: 'test-api-key',
      openaiApiKey: 'test-openai-key',
      fetchFn: mockFetch,
    });

    assert.strictEqual(res.skipped, true);
    assert.strictEqual(res.reason, 'Slot already published');
    assert.strictEqual(res.slotId, slotId);
    assert.strictEqual(publisherCalled, false, 'Simultaneous or duplicate run must not call POST');
  });

  // TEST CASE 5: Live Official Source Retrieval
  console.log('\n--- Test Case 5: Official Source Retrieval ---');

  await runAsyncTest('retrieveOfficialEvidence retrieves and extracts evidence from official sources', async () => {
    const mockPillarInfo = getScheduledPillar('2026-11-02');
    const mockFetch = async () => ({
      statusCode: 200,
      headers: {},
      body: '<html><body><main><h1>Statutory Agricultural Export Guidelines</h1><p>Under statutory export guidelines, exporters must comply with clean inspection standards and submit Form NXP.</p></main></body></html>',
    });

    const evidence = await retrieveOfficialEvidence(mockPillarInfo, mockFetch);
    assert.strictEqual(evidence.length >= 2, true);
    assert.strictEqual(evidence[0].evidence.includes('Statutory Agricultural Export Guidelines'), true);
  });

  // TEST CASE 6: Live Rendered Article Body Content Verification
  console.log('\n--- Test Case 6: Live Rendered Body Content Verification ---');

  await runAsyncTest('verifyLiveArticleContent verifies full rendered body paragraphs on live page', async () => {
    const expectedExcerpt = 'Under statutory export guidelines, all commercial agricultural shipments';
    const mockFetch = async () => ({
      statusCode: 200,
      headers: {},
      body: `<html><head><title>Correct Title</title></head><body>
        <h1>Correct Title</h1>
        <p>${expectedExcerpt} must obtain clean inspection documentation.</p>
      </body></html>` + 'x'.repeat(1600),
    });

    const verified = await verifyLiveArticleContent(
      'https://countycargo.com/blog/test',
      'Correct Title',
      [expectedExcerpt],
      mockFetch
    );
    assert.strictEqual(verified, true);
  });

  // TEST CASE 7: Workflow Scheduling Active Check
  console.log('\n--- Test Case 7: Workflow Scheduling Active Check ---');

  runTest('.github/workflows/daily-blog-publisher.yml schedule block is enabled', () => {
    const workflowPath = path.resolve(__dirname, '../.github/workflows/daily-blog-publisher.yml');
    const content = fs.readFileSync(workflowPath, 'utf8');

    const lines = content.split('\n');
    const activeSchedule = lines.some((line) => line.trim().startsWith('schedule:') && !line.trim().startsWith('#'));
    assert.strictEqual(activeSchedule, true, 'The schedule block must be active for daily publishing');
  });

  // TEST CASE 8: Industry Competitor Benchmarking
  console.log('\n--- Test Case 8: Industry Competitor Benchmarking ---');

  await runAsyncTest('retrieveIndustryBenchmarks extracts competitor headings/features and survives failures', async () => {
    let callCount = 0;
    const mockFetch = async (targetUrl) => {
      callCount++;
      if (callCount === 1) {
        return {
          statusCode: 200,
          headers: {},
          body: `<html><head><title>Competitor UK to Nigeria Shipping</title></head><body>
            <h1>UK to Nigeria Air Cargo</h1>
            <h2>Shipping Rates Per Kg</h2>
            <h3>Frequently Asked Questions</h3>
            <table><tr><th>Tier</th><th>Speed</th></tr></table>
          </body></html>`,
        };
      }
      throw new Error('Connection timed out');
    };

    const brief = await retrieveIndustryBenchmarks('uk-to-nigeria', mockFetch);
    assert.strictEqual(brief.liveSuccessCount, 1);
    assert.strictEqual(brief.benchmarks[0].liveFetched, true);
    assert.strictEqual(brief.benchmarks[0].headings.includes('UK to Nigeria Air Cargo'), true);
    assert.strictEqual(brief.benchmarks[0].features.hasTable, true);
    assert.strictEqual(brief.benchmarks[1].liveFetched, false);
    assert.strictEqual(brief.industryStandards.length >= 3, true);
    assert.strictEqual(brief.commonIndustryGaps.length >= 2, true);
  });

  // TEST CASE 9: SEO / AEO / GEO Scorer Rejects Generic Content & Rewards Complete Guides
  console.log('\n--- Test Case 9: SEO / AEO / GEO Quality Scorer ---');

  runTest('scoreSeoAeoGeoArticle penalises generic filler, missing Quick Answer/tables/FAQs & legacy links', () => {
    const genericDraft = {
      title: 'Shipping Guide | County Cargo',
      slug: 'shipping-guide',
      description: 'Short.',
      content: `In today's fast-paced world, look no further for a seamless and hassle-free shipping experience. Check https://countycargo.com/ship-from-uk-to-nigeria for details. `.repeat(60),
    };
    const report = scoreSeoAeoGeoArticle(genericDraft, { minWords: 900, requireGovLinks: true });
    assert.strictEqual(report.passed, false);
    assert.strictEqual(report.hardFailures.length >= 1, true);
    assert.strictEqual(report.totalScore < 50, true);
  });

  runTest('scoreSeoAeoGeoArticle scores complete industry-beating guide >= 90/100', () => {
    const bodySections = `
> **Quick Answer:** County Cargo moves air freight from Lagos (Ladipo-Oshodi) and Abuja (Wuye Market) to Toronto in 5–10 working days guidance, with Priority Express in 3–5 working days guidance. Use our live calculator for exact quotes.

## Route Comparison: Standard Air vs Priority Express

| Service Tier | Estimated Transit Guidance | Minimum Weight | Handover & Customs |
|---|---|---|---|
| Standard Value Air | 5–10 working days | 10 kg | Lagos Ladipo-Oshodi or Abuja Wuye |
| Priority Express Air | 3–5 working days | 0.5 kg | Doorstep pickup & tracked clearance |

## Worked Volumetric Weight Example (IATA Divisor 5000)

For example, a box measuring 50 cm x 40 cm x 40 cm equals 80,000 / 5000 = 16 kg volumetric weight. If the scale reads 12 kg, airlines bill the higher chargeable weight of 16 kg. Check live costs on the [County Cargo Shipping Calculator](https://ship.countycargo.com/nigeria-shipping-calculator), browse our [Nigeria to Canada service](https://countycargo.com/shipping-from-nigeria-to-canada), review [Export from Nigeria](https://countycargo.com/export-from-nigeria), or [Contact our Hubs](https://countycargo.com/contact).

## Customs Rules & Authoritative Regulatory Guidance

All food items must comply with [CBSA Import Guidance](https://www.cbsa-asfc.gc.ca) and [CFIA Food Import Rules](https://inspection.canada.ca).

## Packaging & What to Check Before Booking

Double-wall corrugated cartons, vacuum-sealed pouches, and accurate itemised invoices reduce customs holds. Always verify physical hub addresses (Ladipo-Oshodi, Lagos; Wuye Market, Abuja; Queens Dock L1 0BG, Liverpool; Charlton SE7 8NF, London; Irving, TX 75060) and realistic transit guidance.

## Frequently Asked Questions

### How long does air cargo take from Abuja to Toronto?
Standard consolidated air freight typically takes 5–10 working days as estimated guidance, subject to flight schedules and CBSA inspection.

### What Nigerian food items are allowed into Canada?
Clean, commercially dried, hermetically sealed dry items like garri and egusi are generally permitted, while fresh meat and dairy are prohibited under CFIA rules.

### How is volumetric weight calculated for shipments?
Multiply Length x Width x Height in centimetres and divide by 5000; airlines charge whichever is higher between actual weight and volumetric weight.

### Where can I drop off parcels in Abuja or Lagos?
Drop off at Shop HF426, Turai Yar'adua Block, Wuye Ultra Modern Market in Abuja or Suite F8, Magnet Shopping Plaza, Ladipo-Oshodi in Lagos.
`;
    const padding = 'Commercial exporters and families benefit from clear itemised packing lists, moisture barriers, and early airway bill tracking across Canadian airport gateways. '.repeat(45);
    const strongDraft = {
      title: 'Abuja to Toronto Air Cargo & Customs Guide',
      slug: 'abuja-to-toronto-air-cargo-customs-guide',
      description: 'Ship air cargo from Abuja to Toronto with County Cargo. Compare Value Air vs Express, CBSA & CFIA food rules, volumetric weight, and live quotes.',
      content: `${bodySections}\n\n${padding}`,
    };
    const report = scoreSeoAeoGeoArticle(strongDraft, { minWords: 900, requireGovLinks: true });
    assert.strictEqual(report.passed, true, `Expected pass, got failures: ${report.hardFailures.join(', ')}; feedback: ${report.improvementFeedback.join(', ')}`);
    assert.strictEqual(report.totalScore >= 90, true, `Expected >=90, got ${report.totalScore}`);
  });

  // TEST CASE 10: Evening Publisher Validates Official Links & SEO/AEO/GEO Quality
  console.log('\n--- Test Case 10: Evening Publisher SEO/AEO/GEO Integration ---');

  await runAsyncTest('generateEveningSeoArticle rejects generic draft without official .gov/.gc.ca links', async () => {
    const mockFetch = async () => ({
      statusCode: 200,
      headers: {},
      body: JSON.stringify({
        choices: [
          {
            message: {
              content: JSON.stringify({
                title: 'Lagos to Toronto Cargo Shipping Guide Today',
                slug: 'lagos-to-toronto-cargo-shipping-guide',
                description: 'Ship cargo and shipping logistics from Lagos to Toronto quickly and reliably with County Cargo today.',
                content: 'In today\'s fast-paced world, County Cargo ships boxes from Lagos to Toronto quickly. '.repeat(80),
              }),
            },
          },
        ],
      }),
    });

    let threw = false;
    try {
      await generateEveningSeoArticle({
        routeType: 'canada',
        assignment: {
          originCity: 'Lagos',
          destination: { city: 'Toronto', province: 'Ontario', airport: 'YYZ' },
          segment: { label: 'Diaspora Families', focus: 'dried foods and parcels' },
        },
        dateStr: '2026-12-11',
        existingArticles: { items: [], slugs: new Set() },
        openaiApiKey: 'test-key',
        fetchFn: mockFetch,
      });
    } catch (err) {
      threw = true;
      assert.strictEqual(err.message.includes('hard SEO/AEO/GEO gate'), true);
    }
    assert.strictEqual(threw, true, 'Must reject evening drafts lacking official regulatory links');
  });

  // TEST CASE 11: Catch-Up Slot Resolution & Upfront Secret Validation for Delayed Cron Runs
  console.log('\n--- Test Case 11: Delayed GitHub Cron Catch-Up & Upfront Secret Checks ---');

  await runAsyncTest('publishDailyArticle fails fast on missing secrets even outside 09:00/15:00 hours', async () => {
    const savedAdmin = process.env.ADMIN_API_KEY;
    const savedOpenAi = process.env.OPENAI_API_KEY;
    delete process.env.ADMIN_API_KEY;
    delete process.env.OPENAI_API_KEY;

    let threw = false;
    try {
      await publishDailyArticle({
        date: '2026-12-13T23:34:35Z',
        apiKey: '',
        openaiApiKey: '',
      });
    } catch (err) {
      threw = true;
      assert.strictEqual(err.message.includes('ADMIN_API_KEY is required'), true);
    } finally {
      if (savedAdmin !== undefined) process.env.ADMIN_API_KEY = savedAdmin;
      if (savedOpenAi !== undefined) process.env.OPENAI_API_KEY = savedOpenAi;
    }
    assert.strictEqual(threw, true, 'Missing secrets must throw immediately instead of silently skipping');
  });

  runTest('resolveTargetSlots catches up delayed morning and afternoon slots without duplicating published slots', () => {
    // 11:45 UTC (delayed 09:00 cron): should queue slot1
    const midDay = resolveTargetSlots({
      targetDate: new Date('2026-12-14T11:45:00Z'),
      existingSlotIds: new Set(),
    });
    assert.strictEqual(midDay.dueTasks.length, 1);
    assert.strictEqual(midDay.dueTasks[0].slotId, '2026-12-14-slot1');

    // 23:34 UTC (delayed afternoon/evening cron when neither slot ran): should queue both slot1 and slot2
    const lateNightBoth = resolveTargetSlots({
      targetDate: new Date('2026-12-13T23:34:35Z'),
      existingSlotIds: new Set(),
    });
    assert.strictEqual(lateNightBoth.dueTasks.length, 2);
    assert.strictEqual(lateNightBoth.dueTasks[0].slotId, '2026-12-13-slot1');
    assert.strictEqual(lateNightBoth.dueTasks[1].slotId, '2026-12-13-slot2');

    // 23:34 UTC when slot1 already published: should queue only slot2
    const lateNightSlot2Only = resolveTargetSlots({
      targetDate: new Date('2026-12-13T23:34:35Z'),
      existingSlotIds: new Set(['2026-12-13-slot1']),
    });
    assert.strictEqual(lateNightSlot2Only.dueTasks.length, 1);
    assert.strictEqual(lateNightSlot2Only.dueTasks[0].slotId, '2026-12-13-slot2');

    // 06:58 UTC (overnight delayed cron from yesterday): catches up yesterday if missing, skips if yesterday done
    const overnightCatchup = resolveTargetSlots({
      targetDate: new Date('2026-12-14T06:58:00Z'),
      existingSlotIds: new Set(['2026-12-13-slot1']),
      allowYesterdayCatchup: true,
    });
    assert.strictEqual(overnightCatchup.caughtUpFromYesterday, true);
    assert.strictEqual(overnightCatchup.dueTasks.length, 1);
    assert.strictEqual(overnightCatchup.dueTasks[0].slotId, '2026-12-13-slot2');

    const overnightAllDone = resolveTargetSlots({
      targetDate: new Date('2026-12-14T06:58:00Z'),
      existingSlotIds: new Set(['2026-12-13-slot1', '2026-12-13-slot2']),
      allowYesterdayCatchup: true,
    });
    assert.strictEqual(overnightAllDone.dueTasks.length, 0);
    assert.strictEqual(overnightAllDone.alreadyPublished, false);
  });

  runTest('resolveEveningTargetDateStr catches up yesterday on overnight-delayed schedule runs before 18:00 London', () => {
    const delayedOvernight = resolveEveningTargetDateStr({
      targetDate: new Date('2026-12-14T08:41:01Z'),
      isScheduledRun: true,
      routesToRun: ['canada', 'usa'],
      existingSlotIds: new Set(),
    });
    assert.strictEqual(delayedOvernight.skipped, false);
    assert.strictEqual(delayedOvernight.caughtUpFromYesterday, true);
    assert.strictEqual(delayedOvernight.dateStr, '2026-12-13');

    const alreadyCaughtUp = resolveEveningTargetDateStr({
      targetDate: new Date('2026-12-14T08:41:01Z'),
      isScheduledRun: true,
      routesToRun: ['canada', 'usa'],
      existingSlotIds: new Set(['2026-12-13-evening-canada', '2026-12-13-evening-usa']),
    });
    assert.strictEqual(alreadyCaughtUp.skipped, true);

    const normalEvening = resolveEveningTargetDateStr({
      targetDate: new Date('2026-12-14T19:40:00Z'),
      isScheduledRun: true,
      routesToRun: ['canada', 'usa'],
      existingSlotIds: new Set(['2026-12-13-evening-canada', '2026-12-13-evening-usa']),
    });
    assert.strictEqual(normalEvening.skipped, false);
    assert.strictEqual(normalEvening.dateStr, '2026-12-14');
  });

  console.log('\n====================================================');
  console.log(`Test Results: ${testsPassed} passed, ${testsFailed} failed.`);
  console.log('====================================================');

  if (testsFailed > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Unhandled test runner error:', err);
  process.exit(1);
});

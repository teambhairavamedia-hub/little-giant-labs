import { test } from "node:test";
import assert from "node:assert/strict";
import { en } from "../lib/i18n/dictionaries/en.ts";
import { servicePillars } from "../lib/service-pillars.ts";
import { siteConfig } from "../lib/site.ts";
import {
  AREA_SERVED,
  DISAMBIGUATION,
  faqJsonLd,
  jsonLdScript,
  organizationJsonLd,
  pageJsonLd,
  pageLastModified,
  socialMetadata,
  webPageJsonLd,
} from "../lib/seo.ts";

const TITLE_SUFFIX = ` | ${siteConfig.name}`;

test("English SEO titles stay concise and avoid brand duplication", () => {
  assert.ok(en.seo.home.title.startsWith(siteConfig.name));
  assert.ok(en.seo.home.title.length <= 70, `home title too long: ${en.seo.home.title.length}`);
  assert.ok(en.seo.services.title.length <= 70, `services title too long: ${en.seo.services.title.length}`);
  assert.ok(en.seo.about.title.length <= 70, `about title too long: ${en.seo.about.title.length}`);

  for (const key of ["contact", "work"]) {
    const rendered = `${en.seo[key].title}${TITLE_SUFFIX}`;
    assert.ok(!en.seo[key].title.includes(TITLE_SUFFIX), `${key} title should not duplicate brand suffix`);
    assert.ok(rendered.length <= 70, `${key} rendered title too long (${rendered.length}): ${rendered}`);
  }
});

test("English meta descriptions stay within healthy search snippet bounds", () => {
  for (const [page, meta] of Object.entries(en.seo)) {
    if (page === "applicationReceived") continue;
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 165,
      `${page} description length out of range (${meta.description.length}): ${meta.description}`,
    );
  }
});

test("all service pillars define concise SEO metadata, dedicated headings, and FAQs", () => {
  assert.equal(en.servicesPage.items.length, servicePillars.length);
  assert.ok((en.servicesPage.faqs?.length ?? 0) >= 3, "services page should define FAQs");

  for (const [index, item] of en.servicesPage.items.entries()) {
    assert.ok(item.seoTitle, `service ${index} missing seoTitle`);
    assert.ok(item.seoDescription, `service ${index} missing seoDescription`);
    assert.ok(item.pageHeading, `service ${index} missing pageHeading`);
    assert.ok((item.faqs?.length ?? 0) >= 3, `service ${index} should define at least 3 FAQs`);

    const rendered = `${item.seoTitle}${TITLE_SUFFIX}`;
    assert.ok(rendered.length <= 70, `service ${index} rendered title too long (${rendered.length}): ${rendered}`);
    assert.ok(
      item.seoDescription.length >= 120 && item.seoDescription.length <= 165,
      `service ${index} description length out of range (${item.seoDescription.length})`,
    );
  }
});

test("organization structured data encodes Pune local SEO, India reach, contact point, and service catalog", () => {
  const org = organizationJsonLd();
  assert.equal(org["@type"], "ProfessionalService");
  assert.equal(org["@id"], `${siteConfig.url}/#organization`);
  assert.equal(org.address.addressLocality, "Pune");
  assert.equal(org.address.addressRegion, "Maharashtra");
  assert.equal(org.address.postalCode, "412115");
  assert.equal(org.address.addressCountry, "IN");
  assert.equal(org.disambiguatingDescription, DISAMBIGUATION);
  assert.equal(org.email, "hello@littlegiantlabs.in");
  assert.equal(org.email, org.email.trim().toLowerCase());
  assert.ok(!org.email.startsWith("mailto:"));
  assert.equal(org.contactPoint.length, 1);
  assert.equal(org.contactPoint[0].email, "hello@littlegiantlabs.in");
  assert.equal(org.contactPoint[0].email, org.contactPoint[0].email.trim().toLowerCase());
  assert.ok(!org.contactPoint[0].email.startsWith("mailto:"));
  assert.equal(org.hasOfferCatalog.itemListElement.length, servicePillars.length);
  assert.deepEqual(
    AREA_SERVED.map((area) => area.name),
    ["Pune", "Maharashtra", "India", "United States"],
  );
  assert.ok(org.sameAs.length >= 4);
});

test("pageJsonLd, webPageJsonLd, faqJsonLd, socialMetadata, and jsonLdScript produce valid outputs", () => {
  const aboutSchema = pageJsonLd("AboutPage", "/about", en.seo.about.title, en.seo.about.description);
  assert.equal(aboutSchema.length, 2);
  assert.equal(aboutSchema[0]["@type"], "AboutPage");
  assert.equal(aboutSchema[1]["@type"], "BreadcrumbList");

  const servicesSchema = webPageJsonLd("CollectionPage", "/services", en.seo.services.title, en.seo.services.description);
  assert.equal(servicesSchema.length, 2);
  assert.equal(servicesSchema[0].inLanguage, "en-IN");
  assert.equal(servicesSchema[1]["@type"], "BreadcrumbList");

  const faqs = faqJsonLd(en.servicesPage.faqs ?? []);
  assert.equal(faqs["@type"], "FAQPage");
  assert.equal(faqs.mainEntity.length, en.servicesPage.faqs?.length);

  const social = socialMetadata("Test Title", "Test Description", "/services");
  assert.equal(social.openGraph?.url, "/services");
  assert.equal(social.openGraph?.locale, "en_IN");

  const escaped = jsonLdScript({ text: "</script>" });
  assert.ok(!escaped.includes("</script>"));
  assert.ok(escaped.includes("\\u003c/script>"));
});

test("pageLastModified uses ISO YYYY-MM-DD dates for every sitemap route group", () => {
  for (const [route, date] of Object.entries(pageLastModified)) {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/, `invalid date for ${route}: ${date}`);
  }
});

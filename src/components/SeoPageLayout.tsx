import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CalculatorFunnel from '@/components/CalculatorFunnel';
import PartnerProof from '@/components/PartnerProof';
import { renderInline } from '@/components/Wave1Content';
import {
  buildGraph,
  businessNode,
  webPageNode,
  serviceNode,
  faqPageNode,
  SITE_URL,
  type FaqItem,
} from '@/lib/schema';
import { Button } from '@/components/ui/button';
import type { SeoPage, SeoSection, SeoBlock } from '@/data/seoBatch1Content';

/**
 * Renderer for SEO queue batch 1 pages (near-me hub, commercial hub,
 * fence repair cost guide). Copy lives in src/data/seoBatch1Content.ts.
 *
 * Claims discipline mirrors the wave renderer: schema states only what
 * the visible copy states (schema.ts core rule). The Service node omits
 * cityName, so areaServed is the shared rebuilt-city list; the FAQPage
 * node is generated from the same data that renders the visible FAQs;
 * no prices, ratings, or counts anywhere in the markup.
 */

function scrollToQuote(e: React.MouseEvent) {
  e.preventDefault();
  const formElement = document.getElementById('quote');
  if (formElement) {
    formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function CtaBlock({ label, micro }: { label: string; micro: string }) {
  return (
    <div className="my-8 text-center">
      <Button
        className="w-full sm:w-auto h-[52px] px-10 text-base bg-texas-terracotta text-white hover:bg-texas-earth transition-colors"
        onClick={scrollToQuote}
      >
        {label}
      </Button>
      {micro && <p className="text-sm text-muted-foreground mt-3">{micro}</p>}
    </div>
  );
}

function Block({ block }: { block: SeoBlock }) {
  switch (block.type) {
    case 'p':
      return <p className="text-muted-foreground leading-relaxed mb-4">{renderInline(block.text)}</p>;
    case 'pull':
      return (
        <div className="border-l-4 border-texas-terracotta bg-texas-terracotta/5 rounded-r-lg px-6 py-4 my-6">
          <p className="text-lg font-semibold text-foreground">{renderInline(block.text)}</p>
        </div>
      );
    case 'cta':
      return <CtaBlock label={block.label} micro={block.micro} />;
    case 'steps':
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
          {block.items.map((item, i) => (
            <div key={i} className="bg-white rounded-lg p-6 shadow-sm border border-secondary">
              <div className="w-8 h-8 bg-texas-terracotta rounded-full flex items-center justify-center text-white font-bold mb-3">
                {i + 1}
              </div>
              {item.title && <h3 className="font-semibold mb-2">{renderInline(item.title)}</h3>}
              <p className="text-muted-foreground text-sm leading-relaxed">{renderInline(item.text)}</p>
            </div>
          ))}
        </div>
      );
    case 'faqs':
      return (
        <div className="space-y-6 my-8">
          {block.items.map((item, i) => (
            <article key={i} className="bg-secondary/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">{renderInline(item.q)}</h3>
              <p className="text-muted-foreground leading-relaxed">{renderInline(item.a)}</p>
            </article>
          ))}
        </div>
      );
    case 'links':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
          {block.items.map((item, i) => (
            <Link
              key={i}
              to={item.href}
              className="block bg-white rounded-lg p-5 shadow-sm border border-secondary hover:border-texas-terracotta transition-colors"
            >
              <span className="font-semibold text-foreground">{renderInline(item.label)}</span>
              <span className="block text-sm text-muted-foreground leading-relaxed mt-1">{renderInline(item.text)}</span>
            </Link>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function BodySection({ section, tinted }: { section: SeoSection; tinted: boolean }) {
  return (
    <section className={`py-12 md:py-16 ${tinted ? 'bg-secondary/10' : 'bg-white'}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">{renderInline(section.heading)}</h2>
          {section.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Breadcrumbs({ page }: { page: SeoPage }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-white border-b border-secondary">
      <div className="container mx-auto px-4 py-3">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-texas-terracotta transition-colors">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground font-medium">{page.breadcrumbLabel}</li>
        </ol>
      </div>
    </nav>
  );
}

function Hero({ page }: { page: SeoPage }) {
  const hero = page.sections[0];
  const heroCta = hero.blocks.find((block) => block.type === 'cta');
  const heroCtaLabel = heroCta && heroCta.type === 'cta' ? heroCta.label : undefined;
  return (
    <section className="py-16 md:py-20 bg-secondary/10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-5 animate-page-transition">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">{renderInline(hero.heading)}</h1>
            {hero.blocks.map((block, i) => {
              if (block.type === 'p') {
                return (
                  <p key={i} className="text-lg text-muted-foreground leading-relaxed">
                    {renderInline(block.text)}
                  </p>
                );
              }
              if (block.type === 'cta') {
                return (
                  <div key={i} className="pt-2">
                    <Button
                      className="w-full sm:w-auto h-[52px] px-10 text-base bg-texas-terracotta text-white hover:bg-texas-earth transition-colors"
                      onClick={scrollToQuote}
                    >
                      {block.label}
                    </Button>
                    {block.micro && <p className="text-sm text-muted-foreground mt-3">{block.micro}</p>}
                  </div>
                );
              }
              return <Block key={i} block={block} />;
            })}
          </div>
          <div className="lg:ml-auto w-full max-w-lg animate-fade-in">
            <CalculatorFunnel city={page.leadCity} service_type={page.serviceType} stickyBar stickyLabel={heroCtaLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}

function LinkGroups({ page }: { page: SeoPage }) {
  if (!page.linkGroups) return null;
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">{renderInline(page.linkGroups.heading)}</h2>
          {page.linkGroups.groups.map((group, gi) => (
            <div key={gi} className="mb-8">
              <h3 className="text-lg font-semibold mb-3">{renderInline(group.label)}</h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {group.links.map((link, li) => (
                  <li key={li}>
                    <Link to={link.href} className="text-texas-terracotta hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function seoPageSchema(page: SeoPage): string {
  const pageUrl = `${SITE_URL}/${page.slug}`;
  const faqs: FaqItem[] = page.sections
    .flatMap((section) => section.blocks)
    .filter((block): block is Extract<SeoBlock, { type: 'faqs' }> => block.type === 'faqs')
    .flatMap((block) => block.items);

  const nodes = [
    businessNode(page.businessDescription),
    webPageNode(pageUrl, page.metaTitle),
    serviceNode({
      pageUrl,
      name: page.schemaService.name,
      description: page.schemaService.description,
    }),
  ];
  if (faqs.length > 0) {
    nodes.push(faqPageNode(pageUrl, faqs));
  }
  return buildGraph(nodes);
}

export function SeoPageLayout({ page }: { page: SeoPage }) {
  return (
    <>
      <Helmet>
        <title>{page.metaTitle}</title>
        <meta name="description" content={page.metaDescription} />
        <link rel="canonical" href={`https://fencestexas.com/${page.slug}`} />
        <script type="application/ld+json">{seoPageSchema(page)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main>
          <Breadcrumbs page={page} />
          <Hero page={page} />
          {page.sections.slice(1).map((section, i) => (
            <BodySection key={i} section={section} tinted={i % 2 === 1} />
          ))}
          <LinkGroups page={page} />
          {page.showPartnerProof && <PartnerProof />}
          <section className="py-16 md:py-20 bg-texas-terracotta/10">
            <div className="container mx-auto px-4">
              <div className="max-w-lg mx-auto">
                <CalculatorFunnel city={page.leadCity} service_type={page.serviceType} variant="cta" />
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default SeoPageLayout;

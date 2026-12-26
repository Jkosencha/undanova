/**
 * One page per service: what it is, what's included, when it fits, related
 * projects and common questions. Copy lives in content/service-pages.ts.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/button";
import { CTABand } from "@/components/cta-band";
import { ArrowIcon, CheckIcon, ServiceIcon } from "@/components/icons";
import { ServiceJsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { ParallaxImage } from "@/components/parallax-image";
import { photos, serviceImage } from "@/components/photo-background";
import { Section, SectionHeading } from "@/components/section";
import { TextLink } from "@/components/text-link";
import { WorkCard } from "@/components/work-card";
import { servicePages } from "@/content/service-pages";
import { services } from "@/content/services";
import { work } from "@/content/work";

function getService(slug: string) {
  const service = services.find((item) => item.slug === slug);
  const page = servicePages[slug];
  return service && page ? { service, page } : undefined;
}

// Every service page is prerendered, as for /work/[slug]: reading the slug needs no loading state.
export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const found = getService(slug);
  if (!found) return {};
  return {
    title: found.page.title,
    description: found.page.metaDescription,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const found = getService(slug);
  if (!found) notFound();

  const { service, page } = found;
  const image = serviceImage[slug];
  const contactHref = `/contact?service=${slug}`;
  const projects = page.work.flatMap((id) => work.find((item) => item.slug === id) ?? []);
  const others = services.filter((item) => item.slug !== slug);

  return (
    <>
      <ServiceJsonLd slug={slug} name={service.title} title={page.title} description={page.metaDescription} />

      <PageHeader
        eyebrow={
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center underline decoration-navy/30 underline-offset-8 hover:decoration-navy"
          >
            Services
          </Link>
        }
        title={page.title}
        intro={page.intro}
      >
        <Button href={contactHref} className="mt-10">
          Discuss your project
          <ArrowIcon className="size-3.5" />
        </Button>
      </PageHeader>

      {/* Overview beside the service's photo */}
      <Section aria-labelledby="overview-title">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          {image && (
            <div className="reveal-left relative aspect-[4/3] overflow-clip">
              <ParallaxImage src={photos[image.photo]} alt={image.alt} sizes="(min-width: 1024px) 520px, 100vw" />
            </div>
          )}
          <div>
            <ServiceIcon slug={slug} className="mb-6 size-7 text-navy" />
            <SectionHeading id="overview-title" title={page.overviewTitle} align="left" />
            <div className="mt-6 space-y-5 text-lg text-ink">
              {page.overview.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-8 bg-navy px-6 py-5 text-white">
              <p className="caps-sm text-[10px] text-white/70">Business value</p>
              <p className="mt-2 font-heading text-lg leading-snug">{service.value}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="included-title">
        <SectionHeading id="included-title" title="What's included" />
        <ul className="mt-14 grid gap-px border border-mist bg-mist sm:grid-cols-2">
          {service.included.map((item) => (
            <li key={item} className="bg-white p-6 md:p-8 sm:last:odd:col-span-2">
              <h3 className="font-heading text-lg text-navy">{item}</h3>
              <p className="mt-2 text-ink">{page.includedDetails[item]}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="signs-title">
        <SectionHeading id="signs-title" title="When it helps" />
        <ul className="mx-auto mt-12 max-w-3xl divide-y divide-mist border-y border-mist">
          {page.signs.map((sign) => (
            <li key={sign} className="flex gap-4 py-5 text-lg text-ink">
              <CheckIcon className="mt-1.5 size-4 shrink-0 text-navy" />
              <span>{sign}</span>
            </li>
          ))}
        </ul>
      </Section>

      {projects.length > 0 && (
        <Section tone="paper" aria-labelledby="work-title">
          <SectionHeading id="work-title" title="Related work" />
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {projects.map((item) => (
              <li key={item.slug} className="flex">
                <WorkCard item={item} />
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <TextLink href="/work">All projects</TextLink>
          </div>
        </Section>
      )}

      <Section aria-labelledby="faq-title">
        <SectionHeading id="faq-title" title="Common questions" />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-mist border-y border-mist">
          {page.faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="font-heading text-lg text-navy">{faq.question}</h3>
                <ArrowIcon className="size-4 shrink-0 rotate-90 text-navy transition-transform duration-300 group-open:-rotate-90" />
              </summary>
              <p className="pb-6 text-ink">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="others-title">
        <SectionHeading id="others-title" title="Other services" />
        <ul className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-2">
          {others.map((item) => (
            <li key={item.slug}>
              <TextLink href={`/services/${item.slug}`}>{item.shortTitle}</TextLink>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand href={contactHref} />
    </>
  );
}

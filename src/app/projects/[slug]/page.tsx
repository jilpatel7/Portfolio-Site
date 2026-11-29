import { Footer } from "@/components/footer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Globe, Mail } from "lucide-react";
import { site } from "@/data/site";
import { projects, profile } from "@/data/portfolio";
import { ProjectVisual } from "@/components/project-visual";
import { Button } from "@/components/ui/button";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const title = `${project.name} | ${site.name}`;
  const url = `/projects/${project.slug}`;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.summary,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [site.socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [site.socialImage],
    },
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <header className="container detail-nav">
        <Link href="/" className="wordmark" aria-label="Jil Patel home">
          jil<span>.</span>
        </Link>
        <Link href="/#projects" className="text-link">
          All projects
        </Link>
      </header>
      <main id="main" className="project-detail" data-project={project.slug}>
        <div className="container">
          <div className="case-heading">
            <div>
              <span className="eyebrow">{project.category}</span>
              <h1>
                {project.name}
                <span>.</span>
              </h1>
              <p>{project.summary}</p>
            </div>
            {project.kind === "public" && (
              <Button asChild>
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Globe size={17} aria-hidden="true" /> Visit live website
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            )}
          </div>
          <ProjectVisual project={project} large />
          <dl className="case-facts">
            <div>
              <dt>MY ROLE</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>BUILT FOR</dt>
              <dd>{project.audience}</dd>
            </div>
            <div>
              <dt>FOCUS</dt>
              <dd>
                {project.kind === "public"
                  ? "Product development"
                  : "Application development"}
              </dd>
            </div>
          </dl>
          <div className="case-overview">
            <div>
              <span className="eyebrow">THE PRODUCT</span>
              <h2>
                A closer <span className="serif-accent">look.</span>
              </h2>
            </div>
            <div>
              <p className="case-lead">{project.description}</p>
              <p>{project.context}</p>
              {project.kind === "public" && (
                <a
                  className="text-link case-source"
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Product overview from {project.domain}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
          <section
            className="case-capabilities"
            aria-labelledby="capabilities-title"
          >
            <span className="eyebrow">WHAT IT BRINGS TOGETHER</span>
            <h2 id="capabilities-title">
              Built around <span className="serif-accent">real needs.</span>
            </h2>
            <div className="capability-grid">
              {project.capabilities.map((capability) => (
                <article className="capability" key={capability.title}>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </article>
              ))}
            </div>
          </section>
          {project.kind === "public" && (
            <section className="case-gallery" aria-labelledby="gallery-title">
              <div className="case-gallery-heading">
                <div>
                  <span className="eyebrow">ON THE WEB</span>
                  <h2 id="gallery-title">
                    The product, <span className="serif-accent">in view.</span>
                  </h2>
                </div>
                <p>Desktop and mobile previews of the public website.</p>
              </div>
              <div className="case-gallery-grid">
                <figure className="case-desktop-shot">
                  <div>
                    <a
                      href={project.screenshots.feature}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open full-size ${project.name} desktop website preview`}
                    >
                      <Image
                        src={project.screenshots.feature}
                        alt={`${project.name} public product overview on desktop`}
                        width={1440}
                        height={960}
                        sizes="(max-width: 767px) 100vw, (max-width: 1200px) 70vw, 820px"
                      />
                    </a>
                  </div>
                  <figcaption>{project.screenshots.featureCaption}</figcaption>
                </figure>
                <figure className="case-mobile-shot">
                  <div>
                    <a
                      href={project.screenshots.mobile}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open full-size ${project.name} mobile website preview`}
                    >
                      <Image
                        src={project.screenshots.mobile}
                        alt={`${project.name} public website on mobile`}
                        width={390}
                        height={844}
                        sizes="(max-width: 767px) 260px, 280px"
                      />
                    </a>
                  </div>
                  <figcaption>The public website on mobile.</figcaption>
                </figure>
              </div>
            </section>
          )}
          <section
            className="case-contributions"
            aria-labelledby="contributions-title"
          >
            <div className="case-contribution-heading">
              <span className="eyebrow">MY PART IN THE PRODUCT</span>
              <h2 id="contributions-title">
                Where I <span className="serif-accent">contributed.</span>
              </h2>
              <p>Development work across the following areas.</p>
            </div>
            <ul className="case-contribution-list">
              {project.contributions.map((item) => (
                <li key={item}>
                  <Check size={19} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="case-stack" aria-labelledby="stack-title">
            <div>
              <span className="eyebrow">THE TECHNOLOGY</span>
              <h2 id="stack-title">Tools behind the work.</h2>
            </div>
            <div className="tag-list">
              {project.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </section>
          <div className="case-contact">
            <p>Have a similar challenge in mind?</p>
            <a
              className="text-link"
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`Let's talk about ${project.name}`)}`}
            >
              <Mail size={16} aria-hidden="true" /> Let's talk about it
            </a>
          </div>
          <Link className="case-next" href={`/projects/${next.slug}`}>
            <span className="eyebrow">ANOTHER PRODUCT, ANOTHER CHALLENGE</span>
            <h2>
              {next.name}
              <span>.</span>
            </h2>
            <p>{next.summary}</p>
            <span className="text-link">Explore project</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

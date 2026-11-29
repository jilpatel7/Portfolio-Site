"use client";
import Image from "next/image";
import { BadgeCheck, FileText, Quote, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Reveal } from "@/components/reveal";
import { certifications, profile, testimonials } from "@/data/portfolio";

type Certification = (typeof certifications)[number];

function CertificateLink({ credential }: { credential: Certification }) {
  if (credential.certificateFormat === "pdf") {
    return (
      <a
        className="text-link"
        href={credential.certificate}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FileText size={16} aria-hidden="true" /> View certificate
        <span className="sr-only">
          {" "}
          for {credential.title} (PDF, opens in a new tab)
        </span>
      </a>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="text-link" type="button">
          <FileText size={16} aria-hidden="true" /> View certificate
          <span className="sr-only"> for {credential.title}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="certificate-dialog">
        <span className="eyebrow">ACADEMY ACCREDITATION</span>
        <DialogTitle className="dialog-title">
          {credential.certificateTitle}
        </DialogTitle>
        <DialogDescription className="dialog-description">
          Awarded to Jil Patel by {credential.issuer} on{" "}
          {credential.displayDate}. Credential ID {credential.credentialId}.
        </DialogDescription>
        <Image
          src={credential.certificate}
          alt="Jil Patel's Databricks Fundamentals certificate"
          width={1287}
          height={994}
          className="certificate-full-image"
        />
        <a
          className="text-link"
          href={credential.certificate}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open full-size certificate
        </a>
      </DialogContent>
    </Dialog>
  );
}

export function ComingContent() {
  return (
    <>
      <section
        id="credentials"
        className="section credentials-section"
        aria-labelledby="certifications-title"
      >
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">CONTINUOUS LEARNING</span>
                <h2 id="certifications-title">
                  Curiosity, <span className="serif-accent">credentialed.</span>
                </h2>
              </div>
              <p>
                Certifications & training. <br />
                Always making room for the next thing to learn.
              </p>
            </div>
          </Reveal>
          <div className="certifications-grid">
            {certifications.map((credential, index) => (
              <Reveal
                key={credential.id}
                delay={index * 0.08}
                className={`certification-card certification-${credential.theme}`}
              >
                <article aria-labelledby={`${credential.id}-title`}>
                  <div className="certification-art">
                    <span className="certification-category">
                      {credential.category}
                    </span>
                    <Image
                      src={credential.badge}
                      alt={`${credential.title} badge`}
                      width={240}
                      height={240}
                      className="certification-badge"
                    />
                    <span className="certification-art-label">
                      {credential.certificateFormat === "pdf"
                        ? "TRAINING BADGE"
                        : "ACADEMY ACCREDITATION"}
                    </span>
                  </div>
                  <div className="certification-body">
                    <p className="certification-issuer">{credential.issuer}</p>
                    <h3 id={`${credential.id}-title`}>{credential.title}</h3>
                    <p className="certification-description">
                      {credential.description}
                    </p>
                    <p className="certification-date">
                      {credential.dateLabel}{" "}
                      <time dateTime={credential.date}>
                        {credential.displayDate}
                      </time>
                    </p>
                    <div className="certification-actions">
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={credential.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <BadgeCheck size={17} aria-hidden="true" /> Verify
                          credential
                          <span className="sr-only">
                            {" "}
                            for {credential.title} (opens in a new tab)
                          </span>
                        </a>
                      </Button>
                      <CertificateLink credential={credential} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section
        id="testimonials"
        className="section testimonials-section"
        aria-labelledby="testimonials-title"
      >
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE PEOPLE BEHIND THE WORK</span>
                <h2 id="testimonials-title">
                  Kind words.
                  <br />
                  <span className="serif-accent">Lasting connections.</span>
                </h2>
              </div>
              <p>
                From the people I've built alongside. <br />
                Recommendations shared on LinkedIn.
              </p>
            </div>
          </Reveal>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <Reveal
                key={testimonial.name}
                delay={index * 0.08}
                className="testimonial-card"
              >
                <figure>
                  <Quote
                    size={32}
                    strokeWidth={1.4}
                    className="testimonial-quote-icon"
                    aria-hidden="true"
                  />
                  <blockquote>
                    <p>{testimonial.quote}</p>
                  </blockquote>
                  <figcaption>
                    <div className="testimonial-author">
                      <Image
                        src={testimonial.image}
                        alt=""
                        width={56}
                        height={56}
                        className="testimonial-avatar"
                      />
                      <div>
                        <strong>{testimonial.name}</strong>
                        <span>{testimonial.role}</span>
                        <span className="testimonial-relationship">
                          Managed Jil directly
                        </span>
                      </div>
                    </div>
                    <div className="testimonial-meta">
                      <span>LinkedIn recommendation</span>
                      <time dateTime={testimonial.date}>
                        {testimonial.displayDate}
                      </time>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="testimonials-footer">
              <p>Good work starts with good people.</p>
              <a
                className="text-link"
                href={`mailto:${profile.email}?subject=Portfolio%20testimonial`}
              >
                <Mail size={16} aria-hidden="true" /> Share a testimonial
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

"use client";

import Image from "next/image";
import { Mail, MessageSquareText, Phone } from "lucide-react";
import { LinkedInIcon } from "@/components/linkedin-icon";
import { profile } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="contact-studio"
      aria-labelledby="contact-title"
    >
      <div className="contact-studio-orbit" aria-hidden="true" />
      <div className="container contact-studio-grid">
        <div className="contact-invitation">
          <span className="contact-kicker">
            <span aria-hidden="true" /> GOOD THINGS START WITH A CONVERSATION
          </span>
          <h2 id="contact-title">
            Let&rsquo;s make
            <br />
            <span>
              something
              <br /> matter.
            </span>
          </h2>
          <p className="contact-intro">
            A project, a new opportunity, or a thought worth sharing. I&rsquo;d
            love to hear what you have in mind.
          </p>
          <div className="contact-direct">
            <a href={`mailto:${profile.email}`} className="contact-direct-link">
              <span className="contact-direct-icon">
                <Mail size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span>
                <span className="contact-link-label">DROP ME A LINE</span>
                <span className="contact-link-value">{profile.email}</span>
              </span>
            </a>
            <a href={`tel:${profile.phone}`} className="contact-direct-link">
              <span className="contact-direct-icon">
                <Phone size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span>
                <span className="contact-link-label">LET&rsquo;S TALK</span>
                <span className="contact-link-value">
                  {profile.displayPhone}
                </span>
              </span>
            </a>
          </div>
          <a
            className="contact-linkedin"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon size={17} /> Find me on LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <div className="contact-signature">
            <Image src={profile.image} alt="" width={48} height={48} />
            <div>
              <strong>Jil Patel</strong>
              <span>Full Stack Developer &middot; Gujarat, India</span>
            </div>
          </div>
        </div>
        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <span className="contact-form-mark" aria-hidden="true">
              <MessageSquareText size={23} strokeWidth={1.5} />
            </span>
            <span className="eyebrow">A PLACE TO BEGIN</span>
            <h3>What&rsquo;s on your mind?</h3>
            <p>A few details are a great place to start.</p>
          </div>
          <form
            className="contact-form"
            aria-label="Contact form preview"
            aria-describedby="contact-preview-note"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="contact-field-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  autoComplete="name"
                  maxLength={100}
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={254}
                />
              </div>
            </div>
            <fieldset className="contact-topics">
              <legend>I&rsquo;d like to talk about</legend>
              <div className="contact-topic-options">
                {["A project", "An opportunity", "Just saying hello"].map(
                  (topic, index) => (
                    <label className="contact-topic" key={topic}>
                      <input
                        type="radio"
                        name="topic"
                        value={topic}
                        defaultChecked={index === 0}
                      />
                      <span>{topic}</span>
                    </label>
                  ),
                )}
              </div>
            </fieldset>
            <div className="contact-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={5000}
                placeholder="Tell me a little about your idea, your team, or what you are working on..."
              />
            </div>
            <div className="contact-form-bottom">
              <button className="contact-send" type="submit" disabled>
                <Mail size={17} strokeWidth={1.6} aria-hidden="true" /> Send
                message
              </button>
              <p id="contact-preview-note">
                Form preview. Sending isn&rsquo;t available yet.
                <br />
                You can reach me directly by email or phone.
              </p>
            </div>
          </form>
        </div>
      </div>
      <div className="container contact-closing">
        <span>THOUGHTFUL CODE. MEANINGFUL CONNECTIONS.</span>
        <span>Let&rsquo;s see where a hello takes us.</span>
      </div>
    </section>
  );
}

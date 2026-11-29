import Link from "next/link";
import { Download } from "lucide-react";
import { LinkedInIcon } from "@/components/linkedin-icon";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-identity">
            <Link className="wordmark" href="/" aria-label="Jil Patel home">
              jil<span>.</span>
            </Link>
            <p>Full Stack Developer</p>
            <span>Gujarat, India</span>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <span className="footer-label">A LITTLE MORE TO EXPLORE</span>
            <div>
              <Link href="/#projects">Work</Link>
              <Link href="/#testimonials">Testimonials</Link>
              <Link href="/#contact">Contact</Link>
            </div>
          </nav>
          <div className="footer-actions">
            <div className="footer-resources">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={16} /> LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={profile.resume} download>
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />{" "}
                Resume
              </a>
            </div>
            <a className="footer-back-top" href="#page-top">
              Back to top
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Jil Patel.</p>
          <span>Built with care, by Jil.</span>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "react-router-dom";
import { Shield, Heart } from "lucide-react";
import Container from "./Container";

// Inline Custom SVG Social Icons
const TwitterIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
  </svg>
);

const GithubIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: "AI Triage Engine", href: "#" },
      { name: "GIS Live Maps", href: "#" },
      { name: "Public Transparency Dashboard", href: "#" },
      { name: "Officer Panel", href: "#" },
    ],
    Company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Success Stories", href: "#" },
      { name: "Security Standards", href: "#" },
    ],
    Resources: [
      { name: "API Documentation", href: "#" },
      { name: "Citizen Guide", href: "#" },
      { name: "Municipal Integration", href: "#" },
      { name: "Help Center", href: "#" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "GDPR Compliance", href: "#" },
      { name: "Data Protection", href: "#" },
    ],
  };

  return (
    <footer className="bg-surface border-t border-border transition-colors duration-300">
      <Container className="py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          
          {/* Logo & Pitch */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-secondary text-white">
                <Shield className="h-4 w-4" />
              </div>
              <span className="text-xl font-bold tracking-tight text-text-primary">
                CiviQ
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-text-secondary max-w-sm">
              Empowering citizens and municipal teams with smart AI triage to resolve local infrastructure, sanitation, and safety complaints in record time.
            </p>
            <div className="flex items-center gap-4 text-text-secondary">
              <a href="#" className="hover:text-primary transition-colors"><TwitterIcon className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><GithubIcon className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><LinkedinIcon className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Nav Links Grid */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold tracking-wider uppercase text-text-primary">
                {title}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="border-t border-border mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright Info */}
          <p className="text-xs text-text-muted">
            &copy; {currentYear} CiviQ Technologies Inc. All rights reserved. Built with precision for smart municipalities.
          </p>
          
          {/* Credits */}
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 text-danger fill-danger" />
            <span>for better communities</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

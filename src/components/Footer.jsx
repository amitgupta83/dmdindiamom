import { Link } from "react-router-dom";
import { Mail, Youtube, Facebook, Twitter } from "lucide-react";
import MedicalDisclaimer from "./MedicalDisclaimer";

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCFHotdQZ7eu_sol-Cp9gL_w",
    Icon: Youtube,
  },
  {
    name: "Facebook Group",
    href: "https://www.facebook.com/groups/dmdindia",
    Icon: Facebook,
  },
  {
    name: "Twitter",
    href: "https://twitter.com/dmdindiamom",
    Icon: Twitter,
  },
];

export default function Footer() {
  return (
    <footer className="bg-sand border-t border-sage-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <MedicalDisclaimer />
        <div className="grid sm:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <img
                src="/images/dmd-india-mom-logo.png"
                alt="DMD India Mom logo"
                className="w-12 h-12 rounded-full object-cover shrink-0 shadow-sm"
              />
              <h3 className="font-semibold text-sage-800 text-base">
                DMD India Mom
              </h3>
            </div>
            <p className="text-ink/75">
              Walking beside Indian mothers and families with warmth, practical
              guidance, and shared strength.
            </p>
            <p className="text-xs italic text-sage-800/90 mt-3">
              &ldquo;Think positive, be positive, live positive to provide the
              best care to your kid.&rdquo;
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sage-800 mb-2">Quick Links</h4>
            <ul className="space-y-2 text-ink/80">
              <li><Link to="/understanding-dmd" className="hover:underline">Understanding DMD</Link></li>
              <li><Link to="/daily-care" className="hover:underline">Daily Care &amp; Therapies</Link></li>
              <li><Link to="/education" className="hover:underline">Education (CBSE &amp; NIOS)</Link></li>
              <li><Link to="/wheelchair" className="hover:underline">Wheelchair Guide</Link></li>
              <li><Link to="/for-mothers" className="hover:underline">For Mothers &amp; Caregivers</Link></li>
              <li><Link to="/for-mothers/carriers" className="hover:underline">Understanding Carriers</Link></li>
              <li><Link to="/for-mothers/depression" className="hover:underline">Coping with Depression</Link></li>
              <li><Link to="/unplanned-journey" className="hover:underline">Unplanned Journey</Link></li>
              <li><Link to="/faqs" className="hover:underline">FAQs &amp; Glossary</Link></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-sage-800">Connect With Us</h4>
            <a
              href="mailto:dmdindiamom@gmail.com"
              className="inline-flex items-center gap-2 text-ink/80 hover:text-sage-800 hover:underline"
            >
              <Mail className="w-4 h-4 text-sage-600 shrink-0" />
              dmdindiamom@gmail.com
            </a>
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="p-2 rounded-lg bg-white border border-sage-100 text-sage-700 hover:bg-sage-600 hover:text-white transition"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-block bg-sage-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-sage-700 transition"
              >
                Join Support Group
              </Link>
            </div>
          </div>
        </div>
        <p className="text-xs text-ink/60 pt-4 border-t border-ink/10">
          © {new Date().getFullYear()} DMD India Mom. Let&apos;s walk the journey together — you are not alone.
        </p>
      </div>
    </footer>
  );
}

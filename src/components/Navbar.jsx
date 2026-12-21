import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/understanding-dmd", label: "Understanding DMD" },
  { to: "/daily-care", label: "Daily Care" },
  { to: "/education", label: "Education" },
  { to: "/wheelchair", label: "Wheelchair" },
  {
    to: "/for-mothers",
    label: "For Mothers",
    children: [
      { to: "/for-mothers", label: "Mental Health Lifeline" },
      { to: "/for-mothers/carriers", label: "Understanding Carriers" },
      { to: "/for-mothers/depression", label: "Coping with Depression" },
    ],
  },
  { to: "/unplanned-journey", label: "Unplanned Journey" },
  { to: "/faqs", label: "FAQs" },
  { to: "/contact", label: "Support" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-sage-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <NavLink
          to="/"
          className="flex items-center gap-2.5 font-semibold text-sage-800 text-lg"
        >
          <img
            src="/images/dmd-india-mom-logo.png"
            alt="DMD India Mom logo"
            className="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm"
          />
          <span>DMD India Mom</span>
        </NavLink>

        <nav className="hidden xl:flex items-center gap-1">
          {LINKS.map((link) => {
            if (link.children) {
              const isParentActive = pathname.startsWith(link.to);
              return (
                <div key={link.to} className="relative group">
                  <NavLink
                    to={link.to}
                    className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                      isParentActive
                        ? "bg-sage-100 text-sage-800"
                        : "text-ink/80 hover:bg-sand hover:text-sage-700"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </NavLink>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all absolute left-0 top-full pt-1.5 z-50">
                    <div className="w-56 bg-white border border-sage-100 rounded-xl shadow-md py-1.5">
                      {link.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          end
                          className={({ isActive }) =>
                            `block px-4 py-2 text-sm transition ${
                              isActive
                                ? "bg-sage-50 text-sage-800 font-medium"
                                : "text-ink/80 hover:bg-sand hover:text-sage-700"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-2.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                    isActive
                      ? "bg-sage-100 text-sage-800"
                      : "text-ink/80 hover:bg-sand hover:text-sage-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          className="xl:hidden p-2 rounded-lg text-sage-800 hover:bg-sand"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <nav className="xl:hidden bg-cream border-t border-sage-100 px-4 py-3 space-y-1">
          {LINKS.map((link) => (
            <div key={link.to}>
              <NavLink
                to={link.to}
                end={Boolean(link.children)}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-base font-medium ${
                    isActive
                      ? "bg-sage-100 text-sage-800"
                      : "text-ink/85 hover:bg-sand"
                  }`
                }
              >
                {link.label}
              </NavLink>
              {link.children && (
                <div className="pl-5 space-y-0.5 mt-0.5">
                  {link.children.slice(1).map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2 rounded-lg text-sm ${
                          isActive
                            ? "bg-sage-50 text-sage-800 font-medium"
                            : "text-ink/75 hover:bg-sand"
                        }`
                      }
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}

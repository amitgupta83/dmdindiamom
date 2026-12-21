import { useState } from "react";
import { FileText, ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", "Guides", "Medical Care", "Daily Care", "Community"];

export default function ResourceCardGrid({ resources }) {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? resources
      : resources.filter((r) => r.category === selected);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              selected === cat
                ? "bg-sage-600 text-white"
                : "bg-white border border-sage-100 text-sage-800 hover:bg-sage-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => {
          const isPdf = item.href.endsWith(".pdf");
          const isExternal = item.href.startsWith("http");
          const openNewTab = isPdf || isExternal;
          const label = isPdf
            ? "Open PDF"
            : isExternal
            ? "Visit link"
            : "Open resource";
          return (
            <a
              key={item.id}
              href={item.href}
              target={openNewTab ? "_blank" : undefined}
              rel={openNewTab ? "noopener noreferrer" : undefined}
              className="bg-white rounded-xl border border-sage-100 p-5 flex flex-col justify-between hover:border-sage-600/40 hover:shadow-sm transition"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-terracotta-100 text-terracotta-600">
                    {item.category}
                  </span>
                  <FileText className="w-5 h-5 text-sage-600" />
                </div>
                <h3 className="font-semibold text-sage-800 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-ink/80">{item.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sage-700">
                {label} <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

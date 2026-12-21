import { ExternalLink } from "lucide-react";

const DAILY_CARE_VIDEOS = [
  {
    id: "JUt2FoIjf7w",
    title: "Abhyas | Tutorial | Physiotherapy For Muscular Dystrophy | IAMD E1",
    channel: "Indian Association of Muscular Dystrophy",
  },
  {
    id: "HTEkzvdkGWA",
    title:
      "Abhyaas | Episode 2 | Physiotherapy Tutorial For Muscular Dystrophy | IAMD",
    channel: "Indian Association of Muscular Dystrophy",
  },
  {
    id: "OkX6Des5ZH4",
    title:
      "Video Blog 1 - Daily Stretching for Duchenne - Duchenne Therapy Network & CureDuchenne Education",
    channel: "Duchenne Therapy Network",
  },
];

export default function DailyCare() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">
          Daily Care
        </h1>
        <p className="text-lg text-ink/80 leading-relaxed">
          Daily care for Duchenne muscular dystrophy (DMD) centers on protecting
          fragile muscles, keeping joints flexible, maintaining regular
          medication and bathroom routines, and watching early for breathing,
          swallowing, or infection changes.
        </p>
      </div>

      <div className="space-y-8">
        {DAILY_CARE_VIDEOS.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-2xl border border-sage-100 overflow-hidden shadow-sm"
          >
            <div className="aspect-video w-full bg-sand">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-semibold text-sage-800">{video.title}</h2>
                <p className="text-sm text-ink/70">{video.channel}</p>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-700 hover:text-sage-800 hover:underline whitespace-nowrap"
              >
                Watch on YouTube <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

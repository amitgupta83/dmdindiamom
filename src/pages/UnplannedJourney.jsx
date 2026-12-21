import { Link } from "react-router-dom";
import { Compass, Heart, ArrowRight } from "lucide-react";
import { IMAGES } from "../data/images";

export default function UnplannedJourney() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <header className="space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-600 text-sm font-medium">
          <Compass className="w-4 h-4" /> A Reflection for Parents
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">
          An Unplanned Journey: Dreaming of Mumbai, Landing in Chennai
        </h1>
        <p className="text-lg text-ink/80">
          When life gently—or suddenly—redirects our flight plan, the grief over
          the dream we imagined is real. Yet along the unexpected road, there is
          still warmth, laughter, and a beauty all its own.
        </p>
      </header>

      {/* Chapter 1: Dreaming of Mumbai */}
      <section className="space-y-5">
        <img
          src={IMAGES.unplannedMumbai.src}
          alt={IMAGES.unplannedMumbai.alt}
          className="w-full h-64 sm:h-96 object-cover object-[50%_25%] rounded-2xl shadow-sm"
        />
        <div className="bg-white border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-4 text-ink/85 leading-relaxed">
          <h2 className="text-2xl font-bold text-sage-800">
            Nine Months of Planning for Mumbai
          </h2>
          <p>
            A couple dreamed of visiting <strong>Mumbai</strong>. They made
            wonderful plans—strolling hand in hand down Marine Drive, admiring
            the Taj, watching the Arabian Sea turn gold at sunset, and even
            laughing about randomly bumping into a Bollywood star or two. The
            soon-to-be mother smiled imagining they might pick up a few playful
            phrases of <em>tapori</em> slang along the way. Every detail felt
            electric and full of promise.
          </p>
          <p>
            After nine months of anticipation, the big day finally arrived—the
            day to board the flight. They packed their bags with hearts full of
            excitement and set off for Mumbai.
          </p>
        </div>
      </section>

      {/* Chapter 2: The Surprise Announcement */}
      <section className="bg-sage-50 border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-4 text-ink/85 leading-relaxed">
        <blockquote className="text-xl sm:text-2xl font-semibold text-sage-800 border-l-4 border-terracotta-500 pl-4 italic">
          &ldquo;Ladies and gentlemen, welcome to Chennai.&rdquo;
        </blockquote>
        <p>
          <em>Chennai?!</em> What did she just say?
        </p>
        <p>
          &ldquo;We boarded the plane to go to Mumbai! All our lives, we dreamed
          of going to Mumbai!&rdquo;
        </p>
        <p>
          Oh—there has been a change in the flight plan. They have landed in{" "}
          <strong>Chennai</strong> instead of Mumbai. And here is where they are
          meant to stay for the rest of their lives.
        </p>
      </section>

      {/* Chapter 3: Discovering Chennai */}
      <section className="space-y-5">
        <img
          src={IMAGES.unplannedChennai.src}
          alt={IMAGES.unplannedChennai.alt}
          className="w-full h-64 sm:h-96 object-cover object-[50%_25%] rounded-2xl shadow-sm"
        />
        <div className="bg-white border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-4 text-ink/85 leading-relaxed">
          <h2 className="text-2xl font-bold text-sage-800">
            Not a Worse Place—Just a Different One
          </h2>
          <p>
            The remarkable thing is that the plane did not take you somewhere
            cruel or broken. It simply brought you somewhere{" "}
            <strong>different</strong>.
          </p>
          <p>
            Now it is time to buy new guidebooks, learn a new language, and
            settle into a new rhythm of life. Along the way, you meet a whole
            new circle of deeply kind, resilient people you might never have
            crossed paths with otherwise.
          </p>
          <p>
            It is slower-paced than Mumbai. Less flashy, perhaps. Yet slowly,
            quietly, you begin to fall in love with the gentle light, the deep
            roots, and the extraordinary beauty of the place you now call home.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-sand/70 border border-sage-100 rounded-xl p-4 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/60">
                What Mumbai Has
              </p>
              <p className="text-sm text-ink/85">
                Fast-paced glamour, Amitabh Bachchan, and evening plates of
                spicy Pav Bhaji by the sea.
              </p>
            </div>
            <div className="bg-sage-50 border border-sage-100 rounded-xl p-4 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-sage-700">
                What Chennai Has
              </p>
              <p className="text-sm text-ink/85">
                Unmatched warmth, Rajinikanth, crispy golden dosa, and quiet
                mornings steeped in filter coffee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4: Holding Both Grief and Love */}
      <section className="space-y-5">
        <img
          src={IMAGES.unplannedDosaJoy.src}
          alt={IMAGES.unplannedDosaJoy.alt}
          className="w-full h-64 sm:h-96 object-cover object-[50%_25%] rounded-2xl shadow-sm"
        />
        <div className="bg-white border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-4 text-ink/85 leading-relaxed">
          <h2 className="text-2xl font-bold text-sage-800">
            Allowing Room for Both Pain and Joy
          </h2>
          <p>
            Still, almost everyone you know seems to be coming and going from
            Mumbai—sharing stories and photos of what a wonderful time they are
            having there. And for the rest of your life, a quiet voice will
            sometimes whisper,{" "}
            <em>
              &ldquo;That is where we were supposed to go. That is what we
              planned and dreamed.&rdquo;
            </em>
          </p>
          <p>
            The ache of that lost dream may never disappear completely—and it
            doesn&apos;t have to. Letting go of a dream is a real, profound
            loss, and honoring that grief is part of being human.
          </p>
        </div>
      </section>

      {/* Closing Reflection */}
      <section className="bg-sage-800 text-cream rounded-2xl p-6 sm:p-8 text-center space-y-4">
        <Heart className="w-7 h-7 text-terracotta-100 mx-auto" />
        <p className="text-lg sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
          &ldquo;If we spend our whole lives mourning that we never landed in
          Mumbai, we may never open our hearts to enjoy this very special,
          different, and deeply lovely Chennai.&rdquo;
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/for-mothers"
            className="inline-flex items-center gap-1.5 bg-white text-sage-800 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-cream transition"
          >
            Caregiver Mental Health Lifeline <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 bg-sage-700 border border-sage-100/30 text-cream px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-sage-600 transition"
          >
            Connect with Mothers
          </Link>
        </div>
      </section>
    </article>
  );
}

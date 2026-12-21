import { Link } from "react-router-dom";
import { ArrowLeft, SunMedium, PhoneCall, Heart, ArrowRight } from "lucide-react";
import { DEPRESSION_COPING_PILLARS } from "../data/content";
import { IMAGES } from "../data/images";

export default function DepressionSupport() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div>
        <Link
          to="/for-mothers"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-700 hover:text-sage-800 hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back to For Mothers
        </Link>
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-600 text-sm font-medium">
            <SunMedium className="w-4 h-4" /> For Mothers &amp; Caregivers
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">
            Coping with Depression &amp; Emotional Weight
          </h1>
          <p className="text-lg text-ink/80 leading-relaxed">
            When deep emotional pain lingers, feeling exhausted, low, or sad is
            a very human response—not a weakness. You deserve compassion,
            practical support, and room to heal.
          </p>
        </div>
      </div>

      <img
        src={IMAGES.mothersDepression.src}
        alt={IMAGES.mothersDepression.alt}
        className="w-full h-64 sm:h-80 object-cover object-[50%_25%] rounded-2xl shadow-sm"
      />

      {/* Validation */}
      <section className="bg-sage-50 border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-3 text-ink/85 leading-relaxed">
        <h2 className="text-2xl font-bold text-sage-800">
          It Is Okay to Feel Shocked and Sad
        </h2>
        <p>
          Depression affects more than our mood—it affects how we think, feel,
          sleep, and move through daily life. For a mother learning her child
          has a rare, progressive condition like DMD, waves of shock, grief, and
          deep sadness are completely understandable. We are human beings with
          deep love and deep emotions.
        </p>
        <p>
          Caring gently for your own mental health is not selfish—it helps both
          you and your child thrive. When sorrow feels heavy or persistent,
          leaning on daily grounding habits <em>and</em> reaching out for
          support or professional care makes a meaningful difference.
        </p>
      </section>

      {/* 8 Pillars */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-sage-800">
            Eight Gentle Pillars for Moving Forward
          </h2>
          <p className="text-sm text-ink/80">
            Lived wisdom shared by Indian DMD mothers on finding steadiness,
            peace, and strength:
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {DEPRESSION_COPING_PILLARS.map((item, index) => (
            <div
              key={item.title}
              className="bg-white border border-sage-100 rounded-xl p-5 space-y-1.5"
            >
              <span className="inline-block text-xs font-semibold text-terracotta-600 bg-terracotta-100 px-2.5 py-0.5 rounded-full">
                {index + 1}. {item.title}
              </span>
              <p className="text-sm text-ink/80 leading-relaxed pt-1">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Support & Helpline */}
      <section className="bg-terracotta-100/70 border border-terracotta-500/40 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <PhoneCall className="w-6 h-6 text-terracotta-600 shrink-0 mt-1" />
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-terracotta-600">
              If Sadness Feels Too Heavy to Carry Alone
            </h2>
            <p className="text-sm text-ink/85 leading-relaxed">
              Daily habits help, and sometimes clinical depression needs real
              medical or counseling support too—never hesitate to speak with a
              psychologist, psychiatrist, or your family doctor.
            </p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-terracotta-500/30 p-4 text-sm text-ink/85">
          <strong>India 24/7 Free Mental Health Helpline (Tele-MANAS):</strong>{" "}
          Call{" "}
          <a href="tel:14416" className="font-semibold text-sage-700 underline">
            14416
          </a>{" "}
          or{" "}
          <a
            href="tel:18008914416"
            className="font-semibold text-sage-700 underline"
          >
            1800-891-4416
          </a>{" "}
          (toll-free, English &amp; regional languages).
        </div>
      </section>

      {/* Encouraging Quote & Links */}
      <section className="bg-sage-800 text-cream rounded-2xl p-6 sm:p-8 text-center space-y-4">
        <Heart className="w-7 h-7 text-terracotta-100 mx-auto" />
        <p className="text-lg sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
          &ldquo;Focus on what our children can do instead of what they
          can&apos;t. Knowledge and education give them confidence and
          independence.&rdquo;
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/for-mothers/carriers"
            className="inline-flex items-center gap-1.5 bg-white text-sage-800 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-cream transition"
          >
            Understanding Carriers <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/for-mothers"
            className="inline-flex items-center gap-1.5 bg-sage-700 border border-sage-100/30 text-cream px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-sage-600 transition"
          >
            Full Mental Health Lifeline
          </Link>
        </div>
      </section>
    </div>
  );
}

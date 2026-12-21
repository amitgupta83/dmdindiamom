import { Link } from "react-router-dom";
import { Stethoscope, ArrowRight } from "lucide-react";
import { EARLY_SIGNS } from "../data/content";
import { IMAGES } from "../data/images";

export default function UnderstandingDmd() {
  const [gowers, stairs, walking, calves] = EARLY_SIGNS;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">
          Understanding DMD
        </h1>
        <p className="text-lg text-ink/80">
          Duchenne Muscular Dystrophy (DMD) is the most common muscular
          dystrophy in children—a progressive, X-linked recessive genetic
          condition affecting the <em>DMD</em> gene that prevents the body from
          making enough dystrophin to protect muscles. It is{" "}
          <strong>not contagious</strong>, affects about{" "}
          <strong>1 in 3,500 boys</strong> (around 20,000 children born each
          year worldwide), and touches families of every background. Even
          brothers with the same mutation can experience symptoms differently.
          Early weakness typically appears in the thighs and hips around ages 3
          to 5.
        </p>
      </div>

      <img
        src={IMAGES.understandingDmd.src}
        alt={IMAGES.understandingDmd.alt}
        className="w-full h-64 sm:h-80 object-cover object-[50%_25%] rounded-2xl shadow-sm"
      />

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-sage-800">
          Early Signs to Watch For
        </h2>

        {/* Featured Gowers' Sign illustration */}
        <div className="bg-white rounded-2xl border border-sage-100 overflow-hidden shadow-sm">
          <div className="bg-cream p-4 sm:p-6 flex justify-center">
            <img
              src={IMAGES.dmdGowersSign.src}
              alt={IMAGES.dmdGowersSign.alt}
              className="w-full max-w-2xl h-auto rounded-lg object-contain"
            />
          </div>
          <div className="p-5 sm:p-6 border-t border-sage-100 space-y-1">
            <span className="inline-block text-xs font-semibold text-terracotta-600 bg-terracotta-100 px-2.5 py-0.5 rounded-full">
              Common Early Sign (Gowers&apos; Sign)
            </span>
            <h3 className="font-semibold text-sage-800 text-lg pt-1">
              {gowers.title}
            </h3>
            <p className="text-sm text-ink/80 leading-relaxed">
              {gowers.detail}
            </p>
          </div>
        </div>

        {/* Stairs & Walking visual cards */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl border border-sage-100 overflow-hidden shadow-sm flex flex-col">
            <img
              src={IMAGES.dmdStairs.src}
              alt={IMAGES.dmdStairs.alt}
              className="w-full h-56 object-cover object-[50%_25%]"
            />
            <div className="p-5 space-y-1.5 flex-1">
              <h3 className="font-semibold text-sage-800">{stairs.title}</h3>
              <p className="text-sm text-ink/80 leading-relaxed">
                {stairs.detail}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-sage-100 overflow-hidden shadow-sm flex flex-col">
            <img
              src={IMAGES.dmdGaitWalk.src}
              alt={IMAGES.dmdGaitWalk.alt}
              className="w-full h-56 object-cover object-[50%_20%]"
            />
            <div className="p-5 space-y-1.5 flex-1">
              <h3 className="font-semibold text-sage-800">{walking.title}</h3>
              <p className="text-sm text-ink/80 leading-relaxed">
                {walking.detail}
              </p>
            </div>
          </div>
        </div>

        {/* Calf Muscles highlight */}
        <div className="bg-sand/70 border border-sage-100 rounded-xl p-5 space-y-1.5">
          <h3 className="font-semibold text-sage-800">{calves.title}</h3>
          <p className="text-sm text-ink/80 leading-relaxed">{calves.detail}</p>
        </div>
      </section>

      {/* When to See a Doctor */}
      <section className="bg-sage-50 border border-sage-100 rounded-2xl overflow-hidden shadow-sm">
        <img
          src={IMAGES.dmdDoctorVisit.src}
          alt={IMAGES.dmdDoctorVisit.alt}
          className="w-full h-64 sm:h-80 object-cover object-[50%_25%]"
        />
        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <Stethoscope className="w-6 h-6 text-sage-600 shrink-0 mt-1" />
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-sage-800">
                When to See a Doctor
              </h2>
              <p className="text-sm text-ink/85 leading-relaxed">
                If you notice one or more of these early signs, speak with a
                pediatrician or pediatric neurologist promptly. A simple{" "}
                <strong>CK (Creatine Kinase) blood test</strong> is often the
                first step, followed by genetic testing to confirm the diagnosis
                and begin supportive care early.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/faqs"
              className="inline-flex items-center gap-1.5 bg-sage-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-sage-700 transition"
            >
              Read Common FAQs <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 bg-white border border-sage-100 text-sage-800 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-sage-50 transition"
            >
              Connect with Mothers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

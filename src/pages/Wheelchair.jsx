import { Link } from "react-router-dom";
import {
  Accessibility,
  ShieldAlert,
  CheckCircle2,
  BatteryCharging,
  Hand,
  Heart,
  ArrowRight,
} from "lucide-react";
import {
  WHY_WHEELCHAIR_MATTERS,
  MANUAL_WHEELCHAIR_INFO,
  POWER_WHEELCHAIR_INFO,
  WHEELCHAIR_TRANSITION_STEPS,
} from "../data/content";
import { IMAGES } from "../data/images";

export default function Wheelchair() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <header className="space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-600 text-sm font-medium">
          <Accessibility className="w-4 h-4" /> Mobility, Safety &amp; Freedom
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">
          Embracing a Wheelchair with Strength &amp; Dignity
        </h1>
        <p className="text-lg text-ink/80 leading-relaxed">
          Transitioning from walking to using a wheelchair is one of the most
          emotional steps on the DMD journey. Yet a wheelchair is never
          something to be ashamed of—it is a tool that protects your child,
          conserves energy, and opens the world back up.
        </p>
      </header>

      <img
        src={IMAGES.wheelchairBoy.src}
        alt={IMAGES.wheelchairBoy.alt}
        className="w-full h-64 sm:h-96 object-cover object-[50%_20%] rounded-2xl shadow-sm"
      />

      {/* When to Consider & Honest Reflection */}
      <section className="bg-sage-50 border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-4 text-ink/85 leading-relaxed">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-terracotta-500 shrink-0 mt-1" />
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-sage-800">
              When It&apos;s Time to Think About a Wheelchair
            </h2>
            <p>
              When you notice your child is struggling to walk comfortably,
              tiring easily, or falling frequently, it is time to begin
              preparing for a wheelchair—even if you start using it only part
              of the time. Frequent falls can lead to{" "}
              <strong>fractures</strong>, which are deeply painful for your
              child and stressful for the whole family.
            </p>
            <p>
              It is completely natural for parents to feel heartbroken at first
              and think, <em>&ldquo;I can&apos;t bear to see my child in a
              wheelchair.&rdquo;</em> Please be gentle with yourself—and then
              gently shift that mindset. Knowing how DMD progresses lets you
              prepare ahead of time with courage, so your son grows up seeing a
              wheelchair as a symbol of <strong>independence and comfort</strong>
              , not limitation.
            </p>
          </div>
        </div>
      </section>

      {/* Why a Wheelchair Is Necessary */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-sage-800">
            Why a Wheelchair Is Necessary
          </h2>
          <p className="text-sm text-ink/80">
            Choosing safe mobility early supports both physical health and
            everyday happiness.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY_WHEELCHAIR_MATTERS.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-sage-100 rounded-xl p-5 space-y-1.5"
            >
              <h3 className="font-semibold text-sage-800">{item.title}</h3>
              <p className="text-sm text-ink/80 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Manual vs Automatic (Power) Wheelchairs */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-sage-800">
            Manual vs. Automatic (Power) Wheelchairs
          </h2>
          <p className="text-sm text-ink/80">
            Many DMD families use <strong>both</strong> at different times—a
            foldable manual chair for easy travel, and an automatic/electric
            chair for independent daily life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Manual */}
          <div className="bg-white border border-sage-100 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Hand className="w-6 h-6 text-sage-600 shrink-0" />
              <h3 className="text-xl font-bold text-sage-800">
                Manual Wheelchair
              </h3>
            </div>
            <p className="text-xs bg-sand/70 border border-sage-100 rounded-lg p-3 text-ink/85">
              <strong>Best for:</strong> {MANUAL_WHEELCHAIR_INFO.bestFor}
            </p>
            <ul className="space-y-2.5 text-sm text-ink/85">
              {MANUAL_WHEELCHAIR_INFO.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Automatic / Power */}
          <div className="bg-white border border-sage-100 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <BatteryCharging className="w-6 h-6 text-terracotta-500 shrink-0" />
              <h3 className="text-xl font-bold text-sage-800">
                Automatic (Electric / Power) Wheelchair
              </h3>
            </div>
            <p className="text-xs bg-terracotta-100/60 border border-terracotta-500/25 rounded-lg p-3 text-ink/85">
              <strong>Best for:</strong> {POWER_WHEELCHAIR_INFO.bestFor}
            </p>
            <ul className="space-y-2.5 text-sm text-ink/85">
              {POWER_WHEELCHAIR_INFO.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Transition Steps */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-sage-800">
          Easing Into the Transition — Step by Step
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {WHEELCHAIR_TRANSITION_STEPS.map((step, index) => (
            <div
              key={step.title}
              className="bg-white border border-sage-100 rounded-xl p-5 space-y-1.5"
            >
              <span className="inline-block text-xs font-semibold text-terracotta-600 bg-terracotta-100 px-2.5 py-0.5 rounded-full">
                Step {index + 1}
              </span>
              <h3 className="font-semibold text-sage-800 pt-1">{step.title}</h3>
              <p className="text-sm text-ink/80 leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Encouragement */}
      <section className="bg-sage-800 text-cream rounded-2xl p-6 sm:p-8 text-center space-y-4">
        <Heart className="w-7 h-7 text-terracotta-100 mx-auto" />
        <p className="text-lg sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
          Be strong and help your child feel strong and independent too. Go on
          holidays, take small trips, attend family gatherings, and watch him
          smile—because his happiness is always what matters most.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/unplanned-journey"
            className="inline-flex items-center gap-1.5 bg-white text-sage-800 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-cream transition"
          >
            Read &ldquo;Unplanned Journey&rdquo;{" "}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 bg-sage-700 border border-sage-100/30 text-cream px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-sage-600 transition"
          >
            Ask Fellow Mothers
          </Link>
        </div>
      </section>
    </div>
  );
}

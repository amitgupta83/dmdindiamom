import { Link } from "react-router-dom";
import { ArrowRight, Heart, BookOpen, Users, CheckCircle2 } from "lucide-react";
import { IMAGES } from "../data/images";
import { RESOURCES, OUR_OBJECTIVES } from "../data/content";
import ResourceCardGrid from "../components/ResourceCardGrid";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-600 text-sm font-medium">
              A safe, warm space for Indian mothers
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-sage-800 leading-tight">
              You do not have to walk this DMD journey alone.
            </h1>
            <p className="text-lg text-ink/80">
              Clear, compassionate guidance for raising a child with Duchenne
              Muscular Dystrophy—from understanding early signs to everyday home
              care and emotional strength.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/understanding-dmd"
                className="inline-flex items-center gap-2 bg-sage-600 text-white px-6 py-3.5 rounded-xl font-medium hover:bg-sage-700 transition"
              >
                Start Here <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white border border-sage-100 text-sage-800 px-6 py-3.5 rounded-xl font-medium hover:bg-sage-50 transition"
              >
                Connect with Mothers
              </Link>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-md border border-sage-100">
            <img
              src={IMAGES.heroMotherChild.src}
              alt={IMAGES.heroMotherChild.alt}
              className="w-full h-80 sm:h-[420px] object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6">
        <Link to="/understanding-dmd" className="bg-white rounded-2xl p-6 border border-sage-100 hover:shadow-sm transition space-y-2">
          <BookOpen className="w-7 h-7 text-sage-600" />
          <h2 className="text-xl font-semibold text-sage-800">Understanding DMD</h2>
          <p className="text-sm text-ink/80">Simple explanations of genetics, early signs, and when to speak with a doctor.</p>
        </Link>
        <Link to="/daily-care" className="bg-white rounded-2xl p-6 border border-sage-100 hover:shadow-sm transition space-y-2">
          <Heart className="w-7 h-7 text-terracotta-500" />
          <h2 className="text-xl font-semibold text-sage-800">Daily Care &amp; Therapies</h2>
          <p className="text-sm text-ink/80">Guided physiotherapy and daily stretching videos for protecting muscles and joints at home.</p>
        </Link>
        <Link to="/for-mothers" className="bg-white rounded-2xl p-6 border border-sage-100 hover:shadow-sm transition space-y-2">
          <Users className="w-7 h-7 text-sage-600" />
          <h2 className="text-xl font-semibold text-sage-800">For Mothers</h2>
          <p className="text-sm text-ink/80">Mental health lifeline: chronic sorrow, burnout signs, therapy options, self-care, and urgent help.</p>
        </Link>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-terracotta-600">
              About Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-sage-800">
              Built by mothers, for mothers walking this road
            </h2>
            <p className="text-ink/80 leading-relaxed">
              Every mother raising a specially-abled child carries countless
              questions and quiet worries. We formed <strong>DMD India Mom</strong>{" "}
              so mothers can come together, support one another, and guide each
              other with honesty and warmth.
            </p>
            <p className="text-sm bg-sage-50 border border-sage-100 rounded-xl p-4 text-ink/85 leading-relaxed">
              <strong>The power of holding hands:</strong> Taking even 10–15
              minutes daily to sit face to face with your son—holding his hands,
              smiling, talking, and sharing feelings—helps him feel cared for,
              connected, and relaxed, instead of keeping his pain to himself.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-sage-100 p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-bold text-sage-800">Our Objectives</h3>
            <ul className="space-y-3">
              {OUR_OBJECTIVES.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm text-ink/85">
                  <CheckCircle2 className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-sage-800">
            Helpful Guides &amp; Community Resources
          </h2>
          <p className="text-ink/75 mt-1">
            Filter parent guidelines, Hindi booklets, steroid references, videos, and government portals.
          </p>
        </div>
        <ResourceCardGrid resources={RESOURCES} />
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-sage-50 border border-sage-100 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-terracotta-600">
              Caregiver Mental Health Lifeline
            </span>
            <h2 className="text-2xl font-bold text-sage-800">
              Taking care of yourself is the best thing you can do for your child.
            </h2>
            <p className="text-sm text-ink/80">
              Explore our guide on navigating chronic sorrow, spotting burnout early, exploring therapy options, and asking for practical help.
            </p>
          </div>
          <Link
            to="/for-mothers"
            className="inline-flex items-center justify-center gap-2 bg-sage-600 text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-sage-700 transition whitespace-nowrap self-start md:self-center"
          >
            Read the Lifeline <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

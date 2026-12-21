import { Link } from "react-router-dom";
import { ArrowLeft, Dna, HeartHandshake, HeartPulse, ArrowRight } from "lucide-react";
import { IMAGES } from "../data/images";

const OUTCOMES = [
  {
    label: "25% Chance",
    title: "Son with DMD",
    detail: "Inherits the X chromosome with the DMD gene change and a Y chromosome from his father.",
    tone: "bg-terracotta-100/70 border-terracotta-500/30 text-terracotta-600",
  },
  {
    label: "25% Chance",
    title: "Unaffected Son",
    detail: "Inherits the unchanged X chromosome from his mother and a Y chromosome from his father.",
    tone: "bg-sage-50 border-sage-100 text-sage-800",
  },
  {
    label: "25% Chance",
    title: "Carrier Daughter",
    detail: "Inherits the changed X chromosome from her mother and an unchanged X from her father.",
    tone: "bg-sand/80 border-sage-100 text-sage-800",
  },
  {
    label: "25% Chance",
    title: "Non-Carrier Daughter",
    detail: "Inherits unchanged X chromosomes from both parents.",
    tone: "bg-sage-50 border-sage-100 text-sage-800",
  },
];

export default function Carriers() {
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
            <Dna className="w-4 h-4" /> For Mothers &amp; Families
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">
            Understanding DMD Carriers
          </h1>
          <p className="text-lg text-ink/80 leading-relaxed">
            A gentle, clear guide to how Duchenne Muscular Dystrophy is
            inherited—and why no mother should ever carry guilt for her
            child&apos;s genes.
          </p>
        </div>
      </div>

      <img
        src={IMAGES.mothersCarriers.src}
        alt={IMAGES.mothersCarriers.alt}
        className="w-full h-64 sm:h-80 object-cover object-[50%_25%] rounded-2xl shadow-sm"
      />

      {/* How DMD Happens */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-sage-800">
          How Does DMD Happen?
        </h2>
        <p className="text-ink/85 leading-relaxed">
          Our bodies are made of cells containing DNA, which holds small
          instructions called <strong>genes</strong>. These genes are organized
          into chromosomes passed from parents to children. The{" "}
          <strong>dystrophin gene</strong> sits on the{" "}
          <strong>X chromosome</strong> (DMD follows{" "}
          <strong>X-linked recessive</strong> inheritance).
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white border border-sage-100 rounded-2xl p-6 space-y-1.5">
            <span className="text-2xl font-bold text-sage-700">~1 in 3</span>
            <h3 className="font-semibold text-sage-800">
              Spontaneous Gene Change
            </h3>
            <p className="text-sm text-ink/80">
              In roughly one-third of DMD cases, the gene change occurs
              spontaneously for the first time in the embryo—the mother is not a
              carrier.
            </p>
          </div>
          <div className="bg-white border border-sage-100 rounded-2xl p-6 space-y-1.5">
            <span className="text-2xl font-bold text-terracotta-500">
              ~2 in 3
            </span>
            <h3 className="font-semibold text-sage-800">
              Inherited from a Carrier Mother
            </h3>
            <p className="text-sm text-ink/80">
              In about two-thirds of cases, the gene change is passed down by a
              mother who carries it on one of her two X chromosomes.
            </p>
          </div>
        </div>
      </section>

      {/* X-linked recessive visual */}
      <section className="bg-white border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-sage-800">
            When a Mother Is a Carrier (X-Linked Recessive)
          </h2>
          <p className="text-sm text-ink/80">
            Females have two X chromosomes (XX); males have one X and one Y
            (XY). In each pregnancy where the mother is a carrier and the father
            does not have DMD, there are four equal possibilities:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {OUTCOMES.map((o) => (
            <div
              key={o.title}
              className={`rounded-xl border p-4 space-y-1 ${o.tone}`}
            >
              <p className="text-xs font-semibold uppercase tracking-wide">
                {o.label}
              </p>
              <h3 className="font-semibold text-base text-sage-800">
                {o.title}
              </h3>
              <p className="text-xs text-ink/80">{o.detail}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-ink/75 bg-sand/60 border border-sage-100 rounded-lg p-3.5">
          <strong>If a man with DMD has children</strong> with a woman who is
          not a carrier: none of his sons will inherit DMD (they receive his Y
          chromosome), while all of his daughters will be carriers (they receive
          his X chromosome).
        </p>
      </section>

      {/* Uploaded Inheritance Diagram */}
      <figure className="bg-white border border-sage-100 rounded-2xl p-4 sm:p-6 space-y-3">
        <img
          src={IMAGES.xLinkedInheritance.src}
          alt={IMAGES.xLinkedInheritance.alt}
          className="w-full h-auto rounded-lg"
        />
        <figcaption className="text-xs text-ink/75 bg-sand/70 border border-sage-100 rounded-lg p-3 leading-relaxed">
          <strong>Important note for DMD families:</strong> This diagram is
          labeled <em>&ldquo;X-linked Dominant Inheritance,&rdquo;</em> but it
          helps visualize how the X chromosome passes from parents to children.
          DMD itself is <strong>X-linked recessive</strong>—meaning the mothers
          and daughters shown here with one changed X chromosome are usually{" "}
          <strong>carriers</strong> rather than affected with classic DMD.
        </figcaption>
      </figure>

      {/* No One Is to Blame */}
      <section className="bg-sage-50 border border-sage-100 rounded-2xl p-6 sm:p-8 flex items-start gap-3">
        <HeartHandshake className="w-7 h-7 text-sage-600 shrink-0 mt-0.5" />
        <div className="space-y-2 text-ink/85 leading-relaxed">
          <h2 className="text-xl font-bold text-sage-800">
            No One Is to Blame
          </h2>
          <p className="text-sm">
            Nothing you ate, did, or didn&apos;t do during pregnancy caused DMD.
            Genes are extraordinarily complex and sometimes change beyond anyone&apos;s
            control. Accepting that you had <strong>no choice</strong> over
            which genes were passed on—and connecting with other carrier
            mothers—helps release silent guilt and reminds you that you are
            never alone.
          </p>
        </div>
      </section>

      {/* Care for Carriers */}
      <section className="bg-white border border-sage-100 rounded-2xl p-6 sm:p-8 flex items-start gap-3">
        <HeartPulse className="w-7 h-7 text-terracotta-500 shrink-0 mt-0.5" />
        <div className="space-y-2 text-ink/85 leading-relaxed">
          <h2 className="text-xl font-bold text-sage-800">
            Health Care for Carriers
          </h2>
          <p className="text-sm">
            While most female carriers do not have severe muscle weakness, some
            may notice <strong>fatigue</strong>,{" "}
            <strong>mild muscle weakness</strong>, or{" "}
            <strong>changes in heart (cardiac) function</strong>. Speak with a
            doctor or genetic counselor about carrier testing (if you haven&apos;t
            had it) and periodic heart check-ups so you stay strong and well
            cared for too.
          </p>
        </div>
      </section>

      {/* Bottom links */}
      <div className="flex flex-wrap gap-3">
        <Link
          to="/for-mothers/depression"
          className="inline-flex items-center gap-1.5 bg-sage-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-sage-700 transition"
        >
          Coping with Depression <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 bg-white border border-sage-100 text-sage-800 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-sage-50 transition"
        >
          Connect with Mothers
        </Link>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import {
  GraduationCap,
  CheckCircle2,
  BookOpen,
  Scale,
  ExternalLink,
  Clock,
  FileCheck2,
  ArrowRight,
} from "lucide-react";
import {
  WHY_EDUCATION_MATTERS,
  CBSE_COMPENSATORY_TIME,
  CLASSROOM_TIPS,
} from "../data/content";
import { IMAGES } from "../data/images";

export default function Education() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <header className="space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-600 text-sm font-medium">
          <GraduationCap className="w-4 h-4" /> Inclusive Education in India
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">
          Education for Children with DMD
        </h1>
        <p className="text-lg text-ink/80 leading-relaxed">
          Education opens doors to confidence, friendship, independence, and
          lifelong purpose. In India, both <strong>CBSE</strong> and{" "}
          <strong>NIOS</strong> provide meaningful exam concessions and flexible
          pathways so children with DMD can learn and thrive.
        </p>
      </header>

      <img
        src={IMAGES.educationIndia.src}
        alt={IMAGES.educationIndia.alt}
        className="w-full h-64 sm:h-80 object-cover object-[50%_25%] rounded-2xl shadow-sm"
      />

      {/* Why Education Matters */}
      <section className="space-y-5">
        <div className="flex items-start gap-3">
          <BookOpen className="w-6 h-6 text-sage-600 shrink-0 mt-1" />
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-sage-800">
              Why Education Is So Important
            </h2>
            <p className="text-ink/80 text-sm">
              DMD challenges muscles—never a child&apos;s mind, creativity, or
              potential.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY_EDUCATION_MATTERS.map((item) => (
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

      {/* RPwD Act Note */}
      <section className="bg-sage-50 border border-sage-100 rounded-2xl p-6 flex items-start gap-3">
        <Scale className="w-6 h-6 text-sage-600 shrink-0 mt-0.5" />
        <div className="space-y-1.5 text-sm text-ink/85 leading-relaxed">
          <h2 className="font-semibold text-sage-800 text-base">
            Know Your Child&apos;s Legal Right (RPwD Act, 2016)
          </h2>
          <p>
            Replacing the older Persons with Disabilities Act of 1995, India&apos;s{" "}
            <strong>Rights of Persons with Disabilities (RPwD) Act, 2016</strong>{" "}
            explicitly recognizes <strong>Muscular Dystrophy</strong> as a
            benchmark disability. It protects your child&apos;s right to
            non-discrimination, inclusive schooling, accessible premises, and
            reasonable exam accommodations.
          </p>
        </div>
      </section>

      {/* CBSE */}
      <section className="bg-white border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-wide text-terracotta-600">
            Class X &amp; XII Board Exams
          </span>
          <h2 className="text-2xl font-bold text-sage-800">
            CBSE Exemptions &amp; Concessions
          </h2>
          <p className="text-sm text-ink/80 leading-relaxed">
            CBSE provides exemptions and facilities for Children with Special
            Needs (CWSN) under the RPwD Act, 2016—including locomotor
            disabilities such as DMD—supported by a valid government/recognized
            medical disability certificate.
          </p>
        </div>

        <ul className="space-y-2 text-sm text-ink/85">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
            <span>
              <strong>Scribe / Reader &amp; Compensatory Time:</strong>{" "}
              Candidates with physical difficulty writing may opt for a scribe,
              extra time, or both.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
            <span>
              <strong>Assistive Technology &amp; Exemptions:</strong> Permitted
              options include a computer/laptop (offline, per CBSE rules), basic
              calculator where eligible, and certain language exemptions.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
            <span>
              <strong>How to apply:</strong> Your child&apos;s school must mark
              the CWSN category during LOC registration and upload the medical
              certificate on CBSE&apos;s portal (Pariksha Sangam) so approved
              exemptions appear directly on the Admit Card.
            </span>
          </li>
        </ul>

        <div className="bg-sand/60 border border-sage-100 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-sage-800">
            <Clock className="w-4 h-4 text-sage-600" />
            Standard Compensatory Time (20 minutes per hour)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            {CBSE_COMPENSATORY_TIME.map((row) => (
              <div
                key={row.duration}
                className="bg-white rounded-lg border border-sage-100 p-3 text-center"
              >
                <p className="text-xs text-ink/60">{row.duration} paper</p>
                <p className="font-semibold text-sage-800">+{row.extra}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://www.cbse.gov.in/cbsenew/Examination_Circular/2019/5_CIRCULAR.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-sage-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-sage-700 transition"
          >
            CBSE Master Circular (PDF) <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://www.cbse.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-white border border-sage-100 text-sage-800 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-sage-50 transition"
          >
            Official CBSE Website <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* NIOS */}
      <section className="bg-white border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-wide text-terracotta-600">
            Flexible Open Schooling
          </span>
          <h2 className="text-2xl font-bold text-sage-800">
            NIOS (National Institute of Open Schooling)
          </h2>
          <p className="text-sm text-ink/80 leading-relaxed">
            NIOS is a wonderful, recognized alternative for children who benefit
            from studying at their own pace—especially when daily fatigue,
            physiotherapy, or hospital visits make full-time school difficult.
          </p>
        </div>

        <ul className="space-y-2 text-sm text-ink/85">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
            <span>
              <strong>Short Rest Breaks:</strong> If indicated in the medical
              certificate, a short break of up to{" "}
              <strong>10 minutes per hour</strong> may be permitted in addition
              to extra exam time.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
            <span>
              <strong>Amanuensis (Scribe), Reader &amp; Lab Assistant:</strong>{" "}
              Available for learners with locomotor disability, poor hand
              function, or any condition causing difficulty writing—and students
              using a scribe may still choose to draw diagrams themselves.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
            <span>
              <strong>Additional Provisions:</strong> Extra time (typically 20
              minutes per hour), quiet/separate seating where needed, assistive
              devices, and fee concessions for Persons with Disabilities (PwDs).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
            <span>
              <strong>How to apply:</strong> Submit your disability certificate
              and accommodation request through your Study Centre (AI/AVI) to
              the concerned NIOS Regional Director well before exams.
            </span>
          </li>
        </ul>

        <a
          href="https://www.nios.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-sage-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-sage-700 transition"
        >
          Visit Official NIOS Portal <ExternalLink className="w-4 h-4" />
        </a>
      </section>

      {/* Practical Classroom Checklist */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-sage-800">
          Practical Classroom Accommodations to Request
        </h2>
        <div className="bg-white border border-sage-100 rounded-2xl p-6 sm:p-8">
          <ul className="grid sm:grid-cols-2 gap-3 text-sm text-ink/85">
            {CLASSROOM_TIPS.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Helpful Links */}
      <section className="bg-sand/80 border border-sage-100 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sage-800 font-semibold">
          <FileCheck2 className="w-5 h-5 text-sage-600" />
          Key Documents &amp; Related Resources
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://swavlambancard.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-white border border-sage-100 text-sage-800 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-sage-50 transition"
          >
            Disability Certificate / UDID Portal{" "}
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://www.facebook.com/100000829336534/videos/1038707983644004/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-white border border-sage-100 text-sage-800 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-sage-50 transition"
          >
            Education is a Must — AIIMS Video{" "}
            <ExternalLink className="w-4 h-4" />
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 bg-sage-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-sage-700 transition"
          >
            Ask Fellow Mothers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

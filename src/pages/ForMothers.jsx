import { Link } from "react-router-dom";
import {
  Heart,
  AlertTriangle,
  Stethoscope,
  Users,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  XCircle,
  ArrowRight,
  MessageCircleHeart,
} from "lucide-react";
import {
  BURNOUT_SYMPTOMS,
  THERAPY_APPROACHES,
  COMMUNITY_GUIDELINES,
  SELF_PRESERVATION_TIPS,
  URGENT_PROTOCOL,
  INFORMING_YOUR_SON_TIPS,
} from "../data/content";
import { IMAGES } from "../data/images";

export default function ForMothers() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Header */}
      <section className="space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-600 text-sm font-medium">
          A Mental Health Lifeline for DMD Caregivers
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">
          For Mothers &amp; Caregivers
        </h1>
        <p className="text-lg text-ink/80">
          You are not alone. Your well-being matters just as much as your
          child&apos;s—give yourself permission to rest, ask for direct help,
          and lean on others who truly understand.
        </p>
      </section>

      <img
        src={IMAGES.forMothers.src}
        alt={IMAGES.forMothers.alt}
        className="w-full h-64 sm:h-80 object-cover object-[50%_25%] rounded-2xl"
      />

      {/* Dedicated Mother Sub-Pages */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-sage-800">
          More Guides for Mothers
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <Link
            to="/for-mothers/carriers"
            className="group bg-white rounded-2xl border border-sage-100 overflow-hidden hover:border-sage-600/40 hover:shadow-sm transition flex flex-col"
          >
            <img
              src={IMAGES.mothersCarriers.src}
              alt={IMAGES.mothersCarriers.alt}
              className="w-full h-44 object-cover object-[50%_25%]"
            />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <h3 className="font-semibold text-sage-800 text-lg">
                  Understanding DMD Carriers
                </h3>
                <p className="text-sm text-ink/80">
                  X-linked recessive inheritance, releasing guilt, and heart
                  health care for carrier mothers.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-sage-700 group-hover:underline">
                Read guide <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          <Link
            to="/for-mothers/depression"
            className="group bg-white rounded-2xl border border-sage-100 overflow-hidden hover:border-sage-600/40 hover:shadow-sm transition flex flex-col"
          >
            <img
              src={IMAGES.mothersDepression.src}
              alt={IMAGES.mothersDepression.alt}
              className="w-full h-44 object-cover object-[50%_25%]"
            />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <h3 className="font-semibold text-sage-800 text-lg">
                  Coping with Depression
                </h3>
                <p className="text-sm text-ink/80">
                  Eight gentle pillars from DMD mothers—acceptance, sharing,
                  mindfulness, joy, and knowing when to seek help.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-sage-700 group-hover:underline">
                Read guide <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Informing Your Son */}
      <section className="bg-white rounded-2xl border border-sage-100 p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <MessageCircleHeart className="w-7 h-7 text-terracotta-500 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-sage-800">
              Informing Your Son
            </h2>
            <p className="text-sm text-ink/80 leading-relaxed">
              From around age 7, boys become more aware of their future and
              begin to ask questions about their condition. Gentle, occasional
              conversations help build trust and emotional resilience:
            </p>
          </div>
        </div>
        <ul className="grid sm:grid-cols-2 gap-3">
          {INFORMING_YOUR_SON_TIPS.map((tip) => (
            <li
              key={tip}
              className="bg-sand/60 border border-sage-100 rounded-xl p-4 text-sm text-ink/85 leading-relaxed"
            >
              {tip}
            </li>
          ))}
        </ul>
      </section>

      {/* 1. Chronic Sorrow */}
      <section className="bg-sage-50 border border-sage-100 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <Heart className="w-6 h-6 text-terracotta-500 shrink-0 mt-1" />
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-sage-800">
              Recognizing &ldquo;Chronic Sorrow&rdquo;
            </h2>
            <p className="text-ink/85">
              The emotional weight of caring for a child with DMD is among the
              most intense challenges a person can face. The grief you feel is
              not a one-time event to be &ldquo;overcome.&rdquo; Clinically, it
              is called <strong>Chronic Sorrow</strong>.
            </p>
            <p className="text-ink/85">
              Unlike traditional grief that moves toward resolution, chronic
              sorrow is <strong>cyclical</strong>. Because DMD is progressive,
              grief can be re-triggered by changing milestones—such as the
              transition to a wheelchair—alternating with periods of stability.
            </p>
            <p className="text-sm bg-white border border-sage-100 rounded-xl p-4 text-sage-800 font-medium">
              Please remember: stability does not mean the grief is over. When
              sorrow returns, you are not &ldquo;regressing&rdquo; or failing—you
              are simply navigating the reality of a progressive condition.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Burnout Symptoms */}
      <section className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-sage-800">
            Identifying Symptoms of Burnout
          </h2>
          <p className="text-ink/80">
            Unidentified symptoms do not disappear; they persist and intensify.
            Check in gently with yourself for these signs of extreme distress:
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {BURNOUT_SYMPTOMS.map((item) => (
            <div
              key={item.category}
              className={`rounded-xl p-5 border space-y-1.5 ${
                item.urgent
                  ? "bg-terracotta-100/70 border-terracotta-500/40"
                  : "bg-white border-sage-100"
              }`}
            >
              <div className="flex items-center gap-2">
                {item.urgent && (
                  <AlertTriangle className="w-4 h-4 text-terracotta-600 shrink-0" />
                )}
                <h3
                  className={`font-semibold ${
                    item.urgent ? "text-terracotta-600" : "text-sage-800"
                  }`}
                >
                  {item.category}
                </h3>
              </div>
              <p className="text-sm text-ink/80">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Professional Help */}
      <section className="space-y-5">
        <div className="flex items-start gap-3">
          <Stethoscope className="w-6 h-6 text-sage-600 shrink-0 mt-1" />
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-sage-800">
              Breaking the Silence: Professional Help
            </h2>
            <p className="text-ink/80">
              When the situation feels &ldquo;impossible to change,&rdquo;
              professional therapy is a functional requirement—not a sign of
              weakness. Different approaches address different needs on the DMD
              journey:
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-sage-100 bg-white">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-sand/80 text-sage-800">
              <tr>
                <th className="p-4 font-semibold w-1/3">
                  Therapeutic Approach
                </th>
                <th className="p-4 font-semibold">
                  How It Supports DMD Families
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              {THERAPY_APPROACHES.map((row) => (
                <tr key={row.approach}>
                  <td className="p-4 font-medium text-sage-800 align-top">
                    {row.approach}
                  </td>
                  <td className="p-4 text-ink/80 align-top">
                    {row.application}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-sage-100 rounded-xl p-5 text-sm text-ink/85">
          <strong>The medical team as an ally:</strong> Do not wait for your
          annual clinic visit. If you feel frustrated or at your limit, ask your
          neurologist or GP for a{" "}
          <strong>neuropsychological evaluation</strong> right away. A
          psychologist embedded in a multidisciplinary team bridges the gap
          between &ldquo;muscle&rdquo; care and &ldquo;brain&rdquo; care.
        </div>
      </section>

      {/* 4. Self-Preservation */}
      <section className="space-y-5">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-terracotta-500 shrink-0 mt-1" />
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-sage-800">
              Practical Self-Preservation: &ldquo;Olympic-Level&rdquo; Parenting
            </h2>
            <p className="text-ink/80">
              Raising a child with DMD is like running a marathon as an elite
              athlete—it requires a support team and <strong>direct help</strong>.
              Self-care is not an indulgence; it is a functional requirement for
              the whole household.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {SELF_PRESERVATION_TIPS.map((tip) => (
            <div
              key={tip.title}
              className="bg-white border border-sage-100 rounded-xl p-6 space-y-2"
            >
              <h3 className="font-semibold text-sage-800 text-lg">
                {tip.title}
              </h3>
              <p className="text-sm text-ink/80">{tip.detail}</p>
              {tip.bullets && (
                <ul className="list-disc list-inside text-sm text-ink/80 space-y-1 pt-1">
                  {tip.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. Community Support Dos & Don'ts */}
      <section className="space-y-6">
        <div className="flex items-start gap-3">
          <Users className="w-6 h-6 text-sage-600 shrink-0 mt-1" />
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-sage-800">
              Navigating Community Support
            </h2>
            <p className="text-ink/80">
              Connecting with other DMD families turns the &ldquo;rare&rdquo;
              into the &ldquo;shared&rdquo;—and it is completely okay to move at
              your own emotional pace.
            </p>
          </div>
        </div>

        <img
          src={IMAGES.communityCircle.src}
          alt={IMAGES.communityCircle.alt}
          className="w-full h-64 sm:h-72 object-cover object-[50%_25%] rounded-2xl"
        />

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-sage-50 border border-sage-100 rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-sage-800 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-sage-600" /> Support Group
              Dos
            </h3>
            <ul className="space-y-2 text-sm text-ink/80">
              {COMMUNITY_GUIDELINES.dos.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-terracotta-100/50 border border-terracotta-500/30 rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-terracotta-600 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-terracotta-600" /> Support Group
              Don&apos;ts
            </h3>
            <ul className="space-y-2 text-sm text-ink/80">
              {COMMUNITY_GUIDELINES.donts.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Urgent Lifeline & Hope */}
      <section className="bg-terracotta-100/70 border border-terracotta-500/40 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <PhoneCall className="w-6 h-6 text-terracotta-600 shrink-0 mt-1" />
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-terracotta-600">
              Emergency Lifelines &amp; Immediate Action
            </h2>
            <p className="text-sm text-ink/85">
              If you are experiencing thoughts of self-harm or feel you are at a
              breaking point with no way forward,{" "}
              <strong>help is available right now.</strong>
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
          (toll-free, available in English and regional Indian languages).
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {URGENT_PROTOCOL.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-xl border border-sage-100 p-4 space-y-1"
            >
              <span className="text-xs font-semibold text-terracotta-600">
                Step {item.step}
              </span>
              <h3 className="font-semibold text-sage-800 text-sm">
                {item.title}
              </h3>
              <p className="text-xs text-ink/80">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Message of Hope */}
      <blockquote className="bg-sage-800 text-cream rounded-2xl p-6 sm:p-8 text-center space-y-3">
        <p className="text-lg sm:text-xl font-medium leading-relaxed">
          &ldquo;The better we can manage everybody&apos;s mental health in the
          household, the better off everybody will be. Taking care of ourselves
          is the best thing we can do for our children.&rdquo;
        </p>
        <p className="text-sm text-sage-100">
          Standards of care are improving, researchers around the world are
          working toward the future, and together this community moves
          mountains.
        </p>
      </blockquote>
    </div>
  );
}

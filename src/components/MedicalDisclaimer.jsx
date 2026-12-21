import { Info } from "lucide-react";

export default function MedicalDisclaimer() {
  return (
    <div className="bg-sand/80 border border-sage-100 rounded-xl p-4 text-sm text-ink/80 flex gap-3 items-start">
      <Info className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
      <p>
        <strong>Educational Support Notice:</strong> This website is created to
        offer warm information, lived experiences, and community support for
        families navigating DMD. It is not a substitute for professional medical
        advice, diagnosis, or treatment. Always consult a qualified neurologist
        or pediatrician for your child&apos;s care plan.
      </p>
    </div>
  );
}

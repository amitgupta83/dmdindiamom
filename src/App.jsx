import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import UnderstandingDmd from "./pages/UnderstandingDmd";
import DailyCare from "./pages/DailyCare";
import Education from "./pages/Education";
import Wheelchair from "./pages/Wheelchair";
import ForMothers from "./pages/ForMothers";
import Carriers from "./pages/Carriers";
import DepressionSupport from "./pages/DepressionSupport";
import UnplannedJourney from "./pages/UnplannedJourney";
import FaqAccordion from "./components/FaqAccordion";
import SupportForm from "./components/SupportForm";
import { FAQS } from "./data/content";

function FaqsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">FAQs &amp; Everyday Glossary</h1>
      <FaqAccordion items={FAQS} />
    </div>
  );
}

function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-sage-800">Connect with a Mother Support Group</h1>
      <p className="text-ink/80">Send a note anytime. Our volunteer community is here to listen without judgment.</p>

      <div className="bg-sage-50 border border-sage-100 rounded-xl p-4 text-sm text-ink/85">
        <strong>Go at your own pace:</strong> Connecting with other families can turn the &ldquo;rare&rdquo; into the &ldquo;shared,&rdquo; and it is completely okay to step back if a group ever feels overwhelming or triggers anxiety.{" "}
        <Link to="/for-mothers" className="text-sage-700 font-medium underline">
          Read our Caregiver Mental Health Lifeline
        </Link>
        .
      </div>

      <SupportForm />

      <div className="bg-terracotta-100/70 border border-terracotta-500/40 rounded-xl p-4 text-sm text-ink/85">
        <strong className="text-terracotta-600">Need immediate help right now?</strong>{" "}
        Contact your doctor or neuromuscular team, or call India&apos;s free 24/7 mental health helpline{" "}
        <strong>Tele-MANAS</strong> at{" "}
        <a href="tel:14416" className="font-semibold text-sage-700 underline">14416</a> /{" "}
        <a href="tel:18008914416" className="font-semibold text-sage-700 underline">1800-891-4416</a>.
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/understanding-dmd" element={<UnderstandingDmd />} />
            <Route path="/daily-care" element={<DailyCare />} />
            <Route path="/education" element={<Education />} />
            <Route path="/wheelchair" element={<Wheelchair />} />
            <Route path="/for-mothers" element={<ForMothers />} />
            <Route path="/for-mothers/carriers" element={<Carriers />} />
            <Route path="/for-mothers/depression" element={<DepressionSupport />} />
            <Route path="/unplanned-journey" element={<UnplannedJourney />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

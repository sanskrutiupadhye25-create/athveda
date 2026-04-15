import { useState } from "react";
import AiDemo from "./components/AiDemo";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import Header from "./components/Header";
import KeyPoints from "./components/KeyPoints";
import OurIdea from "./components/OurIdea";
import SignUpModal from "./components/SignUpModal";
import Workflow from "./components/Workflow";
import { LanguageProvider } from "./context/LanguageContext";

export default function App() {
  const [signUpOpen, setSignUpOpen] = useState(false);

  return (
    <LanguageProvider>
      <div
        className="min-h-screen"
        style={{
          background:
            "linear-gradient(160deg, #FFF8F0 0%, #FFF0E0 40%, #FFF5E8 100%)",
        }}
      >
        <Header openSignUp={() => setSignUpOpen(true)} />
        <main>
          <KeyPoints />
          <Workflow />
          <Dashboard />
          <AiDemo />
          <OurIdea openSignUp={() => setSignUpOpen(true)} />
        </main>
        <Footer />
        <SignUpModal isOpen={signUpOpen} onClose={() => setSignUpOpen(false)} />
      </div>
    </LanguageProvider>
  );
}

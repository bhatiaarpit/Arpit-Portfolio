import { BrowserRouter as Router } from "react-router-dom";
import { useState } from "react";
import Footer from "./components/footer";
import Home from "./pages/home";
import About from "./pages/about";
import Insights from "./pages/insights";
import ExploreMore from "./pages/more";
import ContactPopup from "./components/contactForm";
import MyWork from "./pages/my-work";
import Sidebar from "./components/Sidebar";
import Experience from "./pages/experience";
import "./App.css";

// Order here = order on the page. Ids must match the ids in Sidebar's `navigation`.
const sections = [
  { id: "home", Component: Home },
  { id: "about", Component: About },
  { id: "experience", Component: Experience },
  { id: "my-work", Component: MyWork },
  { id: "insights", Component: Insights },
  { id: "more", Component: ExploreMore },
];

function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <Router>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="app-container min-h-screen flex flex-col overflow-x-hidden bg-graphite text-graphite-ink">
        <Sidebar />
        <main id="main-content" className="flex-1 overflow-x-hidden pl-0 md:pl-[72px] lg:pl-[88px]">
          {sections.map(({ id, Component }) => (
            <section
              key={id}
              id={id}
              data-section
              className="min-h-screen scroll-mt-[72px] md:scroll-mt-0"
            >
              <Component />
            </section>
          ))}
        </main>
        <Footer onContactClick={() => setContactOpen(true)} />
        <ContactPopup isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </Router>
  );
}

export default App;
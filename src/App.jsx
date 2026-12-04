import { BrowserRouter as Router } from "react-router-dom";
import { Suspense, lazy, useState } from "react";
import Footer from "./components/footer";
import Sidebar from "./components/Sidebar";
import "./App.css";

const Home = lazy(() => import("./pages/home"));
const About = lazy(() => import("./pages/about"));
const Insights = lazy(() => import("./pages/insights"));
const ExploreMore = lazy(() => import("./pages/more"));
const ContactPopup = lazy(() => import("./components/contactForm"));
const MyWork = lazy(() => import("./pages/my-work"));
const Experience = lazy(() => import("./pages/experience"));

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
          <Suspense fallback={<div className="min-h-screen" />}>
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
          </Suspense>
        </main>
        <Footer onContactClick={() => setContactOpen(true)} />
        <Suspense fallback={null}>
          <ContactPopup isOpen={contactOpen} onClose={() => setContactOpen(false)} />
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
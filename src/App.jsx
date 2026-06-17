import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";

const ROUTES = {
  home: "/",
  terms: "/terms-and-conditions",
  privacy: "/privacy-policy",
};

const getPageFromPath = () => {
  const pathname = window.location.pathname.replace(/\/$/, "") || "/";

  if (pathname === ROUTES.terms) return "terms";
  if (pathname === ROUTES.privacy) return "privacy";
  return "home";
};

export default function App() {
  const [page, setPage] = useState(getPageFromPath);

  useEffect(() => {
    const handlePopState = () => setPage(getPageFromPath());

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (target) => {
    const nextPage = ROUTES[target] ? target : "home";
    const nextUrl = ROUTES[nextPage];

    if (window.location.pathname !== nextUrl) {
      window.history.pushState({}, "", nextUrl);
    }

    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (page === "terms") {
    return (
      <AnimatePresence mode="wait">
        <motion.div key="terms" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <Terms onNavigate={navigate} />
        </motion.div>
      </AnimatePresence>
    );
  }

  if (page === "privacy") {
    return (
      <AnimatePresence mode="wait">
        <motion.div key="privacy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <Privacy onNavigate={navigate} />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
        <Navbar onNavigate={navigate} />
        <main>
          <Home />
        </main>
        <Footer onNavigate={navigate} />
      </motion.div>
    </AnimatePresence>
  );
}

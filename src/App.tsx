import { useEffect } from "react";
import {
  Routes,
  Route,
  useNavigationType,
  useLocation,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  const action = useNavigationType();
  const location = useLocation();
  const pathname = location.pathname;

  // Scroll to top on route change (except browser back/forward)
  useEffect(() => {
    if (action !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [action, pathname]);

  // Update page title and meta description per route
  useEffect(() => {
    const routeMeta: Record<string, { title: string; description: string }> = {
      "/": {
        title: "Estatein — Find Your Dream Property",
        description:
          "Discover exceptional homes and investment properties with Estatein. Browse our featured listings and connect with expert agents today.",
      },
      "/dashboard": {
        title: "Estatein — Dashboard Overview",
        description:
          "Manage your real estate properties, agents, and analytics from the central Estatein Dashboard.",
      },
    };

    const meta = routeMeta[pathname];
    if (meta) {
      document.title = meta.title;

      const metaTag = document.querySelector<HTMLMetaElement>(
        'head > meta[name="description"]'
      );
      if (metaTag) {
        metaTag.content = meta.description;
      }
    }
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  );
}

export default App;

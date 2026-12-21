import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Activities from "./pages/Activities";
import Research from "./pages/Research";
import NotFound from "./pages/NotFound";
import Workshops from "./pages/Workshops";
import Python from "./pages/workshops/2025/Python";
import DeepLearning from "./pages/workshops/2025/DeepLearning";
import Latex from "./pages/workshops/2025/Latex";
import Latex2026 from "./pages/workshops/2026/Latex";
import UPC2026 from "./pages/workshops/2026/UPC";
import Solidworks2026 from "./pages/workshops/2026/Solidworks";
import GitHubWorkshop from "./pages/workshops/2026/GitHubWorkshop";
import Solidworks from "./pages/workshops/2025/Solidworks";
import UPC from "./pages/workshops/2025/UPC";
import LimingCupSampleCar from "./pages/workshops/2025/LimingCupSampleCar";
import Events from "./pages/Events";
import GCScience from "./pages/GCScience";
import GCSciencePost from "./pages/gcscience/GCSciencePost";
import Competition from "./pages/departments/Competition";
import Projects from "./pages/departments/Projects";
import Publicity from "./pages/departments/Publicity";
import Merchandise from "./pages/departments/Merchandise";
import YearEvents from "./pages/events/YearEvents";
import EventPost from "./pages/events/EventPost";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);

      return () => window.clearTimeout(timer);
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/activities" element={<Activities />} />

        <Route path="/research" element={<Research />} />

        <Route path="/activities/workshops" element={<Workshops />} />

        <Route path="/activities/workshops/2025/python" element={<Python />} />
        <Route
          path="/activities/workshops/2025/deep-learning"
          element={<DeepLearning />}
        />
        <Route path="/activities/workshops/2025/latex" element={<Latex />} />
        <Route path="/activities/workshops/2026/latex" element={<Latex2026 />} />
        <Route path="/activities/workshops/2026/upc" element={<UPC2026 />} />
        <Route
          path="/activities/workshops/2026/solidworks"
          element={<Solidworks2026 />}
        />
        <Route
          path="/activities/workshops/2026/github-workshop"
          element={<GitHubWorkshop />}
        />
        <Route
          path="/activities/workshops/2025/solidworks"
          element={<Solidworks />}
        />
        <Route path="/activities/workshops/2025/upc" element={<UPC />} />
        <Route
          path="/activities/workshops/2025/liming-cup-sample-car"
          element={<LimingCupSampleCar />}
        />

        <Route path="/activities/events" element={<Events />} />

        <Route path="/activities/events/:year" element={<YearEvents />} />

        <Route
          path="/activities/events/:year/:postId"
          element={<EventPost />}
        />

        <Route path="/activities/gc-science" element={<GCScience />} />

        <Route
          path="/activities/gc-science/:postId"
          element={<GCSciencePost />}
        />

        <Route path="/departments/competition" element={<Competition />} />
        <Route path="/departments/projects" element={<Projects />} />
        <Route path="/departments/publicity" element={<Publicity />} />
        <Route path="/merchandise" element={<Merchandise />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;

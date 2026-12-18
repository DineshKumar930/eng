
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import SevenDayChallenge from "./pages/SevenDayChallenge";
import EnglishConfusions from "./pages/EnglishConfusions";
import DailySentences from "./pages/DailySentences";
import Practice from "./pages/Practice";
import DayLesson from "./pages/DayLesson";
import About from "./pages/About";
import { DayLessonDetail, ConfusionDetail } from "./pages/LessonDetail";

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route
            path="/7-day-challenge"
            element={<SevenDayChallenge />}
          />

          <Route
            path="/7-day-challenge/:dayId"
            element={<DayLessonDetail />}
          />

          <Route
            path="/english-confusions"
            element={<EnglishConfusions />}
          />

          <Route
            path="/english-confusions/:slug"
            element={<ConfusionDetail />}
          />

          <Route
            path="/daily-sentences"
            element={<DailySentences />}
          />

          <Route
            path="/day/:dayNumber"
            element={<DayLesson />}
          />

          <Route path="/practice" element={<Practice />} />

          <Route path="/about" element={<About />} />

          <Route
            path="*"
            element={
              <section className="section">
                <div
                  className="container"
                  style={{
                    textAlign: "center",
                    padding: "60px 0",
                  }}
                >
                  <h2>Page not found</h2>

                  <p
                    style={{
                      color: "var(--muted)",
                      margin: "14px 0 20px",
                    }}
                  >
                    The page you’re looking for doesn’t exist.
                  </p>

                  <a href="/" className="btn btn-primary">
                    Go Home
                  </a>
                </div>
              </section>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

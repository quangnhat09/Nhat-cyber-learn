import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CourseDetail from "./pages/CourseDetail";
import Lesson from "./pages/Lesson";
import Quiz from "./pages/Quiz";
import Certificate from "./pages/Certificate";
import FinalTest from "./pages/FinalTest";

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">CyberLearn</Link>
        <nav>
          <Link to="/">Courses</Link>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course/:courseId" element={<CourseDetail />} />
          <Route path="/course/:courseId/lesson/:videoId" element={<Lesson />} />
          <Route path="/course/:courseId/quiz/:quizId" element={<Quiz />} />
          <Route path="/course/:courseId/final" element={<FinalTest />} />
          <Route path="/certificate/:courseId" element={<Certificate />} />
        </Routes>
      </main>
    </div>
  );
}

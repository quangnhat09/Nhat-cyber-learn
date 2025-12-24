import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import { getCourseProgress, saveCourseProgress } from "../utils/progressStorage";

export default function FinalTest() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === courseId);
  if (!course) return <div className="container"><h2>Course not found</h2></div>;

  const onFinish = () => {
    // For brevity: mark final as passed and if all videos/quizzes met, mark course completed
    const p = getCourseProgress(courseId);
    p.final = p.final || {};
    p.final.passed = true;
    // Check videos >=95%
    const allVideoOk = course.videos.every(v => (p.videos[v.id]?.percent || 0) >= 95);
    const quizzesOk = (course.quizzes || []).every(q => p.quizzes?.[q.id]?.passed);
    p.completed = allVideoOk && quizzesOk && p.final.passed;
    saveCourseProgress(courseId, p);
    if (p.completed) {
      alert("Course completed! You can claim your certificate.");
      navigate(`/certificate/${courseId}`);
    } else {
      alert("Final passed but some requirements (videos/quizzes) are incomplete. Finish them first.");
    }
  };

  return (
    <div className="container">
      <h2>{course.finalTest.title}</h2>
      <div className="card">
        <p>Final test placeholder. In a real app, you'd implement multiple questions here.</p>
        <button className="btn" onClick={onFinish}>Submit Final</button>
      </div>
    </div>
  );
}

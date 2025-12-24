import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import { getCourseProgress, saveCourseProgress } from "../utils/progressStorage";

export default function Quiz() {
  const { courseId, quizId } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === courseId);
  if (!course) return <div className="container"><h2>Course not found</h2></div>;
  const quiz = course.quizzes.find(q => q.id === quizId);
  if (!quiz) return <div className="container"><h2>Quiz not found</h2></div>;

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  const onAnswer = (qId, idx) => {
    setAnswers(prev => ({ ...prev, [qId]: idx }));
  };

  const onSubmit = () => {
    let correct = 0;
    for (const q of quiz.questions) {
      if (answers[q.id] === q.answer) correct++;
    }
    const percent = (quiz.questions.length ? (correct / quiz.questions.length) * 100 : 0);
    setSubmitted(true);
    setScore(percent);
    // Save to progress
    const p = getCourseProgress(courseId);
    p.quizzes = p.quizzes || {};
    p.quizzes[quiz.id] = { passed: percent >= 70, score: percent };
    saveCourseProgress(courseId, p);
    if (percent >= 70) {
      alert(`Passed! Score: ${percent.toFixed(0)}%`);
      navigate(`/course/${courseId}/final`);
    } else {
      alert(`Not passed. Score: ${percent.toFixed(0)}%. Try again.`);
    }
  };

  return (
    <div className="container">
      <h2>{quiz.title}</h2>
      <div className="card">
        {quiz.questions.map(q => (
          <div key={q.id} className="question">
            <p>{q.text}</p>
            <div className="choices">
              {q.choices.map((c, i) => (
                <label key={i} className={`choice ${answers[q.id] === i ? 'sel' : ''}`}>
                  <input type="radio" name={q.id} checked={answers[q.id] === i} onChange={() => onAnswer(q.id, i)} />
                  {c}
                </label>
              ))}
            </div>
          </div>
        ))}
        <div style={{marginTop:12}}>
          <button className="btn" onClick={onSubmit}>Submit Quiz</button>
        </div>
        {submitted && <div className="muted small">Score: {score.toFixed(0)}%</div>}
      </div>
    </div>
  );
}

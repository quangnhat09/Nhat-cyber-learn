import React from "react";
import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";
import { getCourseProgress, saveCourseProgress } from "../utils/progressStorage";
import ProgressBar from "../components/ProgressBar";

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = courses.find(c => c.id === courseId);
  if (!course) return <div className="container"><h2>Course not found</h2></div>;
  const progress = getCourseProgress(courseId);
  // compute overall video percent (avg)
  const total = course.videos.reduce(
    (acc, v) => acc + (progress.videos?.[v.id]?.percent || 0),
    0
  );

  const avg = course.videos.length ? total / course.videos.length : 0;

  return (
    <div className="container course-detail">
      <div className="left">
        <h1>{course.title}</h1>
        <p className="muted">{course.details.level} • {Math.round(course.details.duration/60)}m • {course.learnersCount} learners</p>
        <p>{course.description}</p>

        <h3>What you'll learn</h3>
        <ul>
          {course.learningObjectives.map((o, i) => <li key={i}>{o}</li>)}
        </ul>

        <h3>Course progress</h3>
        <ProgressBar percent={avg} />

        <h3>Lessons</h3>
        <ol>
          {course.videos.map(v => {
            const vprog = progress.videos[v.id] || {};
            return (
              <li key={v.id} className="lesson-item">
                <Link to={`/course/${course.id}/lesson/${v.id}`}>{v.title}</Link>
                <span className="muted small"> {vprog.percent ? `${vprog.percent.toFixed(0)}%` : '0%'} </span>
              </li>
            );
          })}
        </ol>

        <div style={{marginTop:20}}>
          <Link to={`/course/${course.id}/quiz/${course.quizzes[0].id}`} className="btn">Take Quiz</Link>
          <Link to={`/course/${course.id}/final`} className="btn ml">Final Test</Link>
          <Link to={`/certificate/${course.id}`} className="btn ml">Claim Certificate</Link>
        </div>
      </div>

      <aside className="right">
        <div className="card small">
          <h4>Course details</h4>
          <p>Level: {course.details.level}</p>
          <p>Approx duration: {Math.round(course.details.duration/60)} minutes</p>
          <p>Lessons: {course.videos.length}</p>
        </div>
      </aside>
    </div>
  );
}

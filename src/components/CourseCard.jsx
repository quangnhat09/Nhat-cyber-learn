import React from "react";
import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div className="course-card">
      <div className="thumb">{course.title.split(' ').slice(0,2).join(' ')}</div>
      <div className="course-info">
        <h3>{course.title}</h3>
        <p className="muted">{course.details.level} • {Math.round(course.details.duration/60)}m</p>
        <p>{course.description}</p>
        <div className="card-actions">
          <Link to={`/course/${course.id}`} className="btn">View course</Link>
        </div>
      </div>
    </div>
  );
}

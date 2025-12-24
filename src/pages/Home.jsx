import React from "react";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

export default function Home() {
  return (
    <div className="container">
      <h1>All courses</h1>
      <div className="grid">
        {courses.map(c => <CourseCard key={c.id} course={c} />)}
      </div>
    </div>
  );
}

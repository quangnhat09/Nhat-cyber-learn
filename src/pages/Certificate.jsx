import React from "react";
import { useParams } from "react-router-dom";
import { courses } from "../data/courses";
import { getCourseProgress } from "../utils/progressStorage";
import { jsPDF } from "jspdf";

export default function Certificate() {
  const { courseId } = useParams();
  const course = courses.find(c => c.id === courseId);
  const progress = getCourseProgress(courseId);
  const canClaim = progress.completed;

  const generatePdf = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const w = doc.internal.pageSize.getWidth();
    doc.setFontSize(22);
    doc.text("Certificate of Completion", w/2, 120, { align: "center" });
    doc.setFontSize(14);
    doc.text(`This certifies that`, w/2, 170, { align: "center" });
    doc.setFontSize(18);
    const name = "Learner Name";
    doc.text(name, w/2, 210, { align: "center" });
    doc.setFontSize(12);
    doc.text(`has completed the course`, w/2, 260, { align: "center" });
    doc.setFontSize(16);
    doc.text(course.title, w/2, 300, { align: "center" });
    const dateStr = new Date().toLocaleDateString();
    doc.setFontSize(12);
    doc.text(`Issued: ${dateStr}`, w/2, 380, { align: "center" });
    doc.save(`${course.id}_certificate.pdf`);
  };

  return (
    <div className="container">
      <h2>Certificate</h2>
      <div className="card">
        <h3>{course.title}</h3>
        <p className="muted">Course completion status: {canClaim ? 'Completed' : 'Incomplete'}</p>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={generatePdf} disabled={!canClaim}>
            {canClaim ? 'Download Certificate (PDF)' : 'Complete the course to claim'}
          </button>
        </div>
      </div>
    </div>
  );
}

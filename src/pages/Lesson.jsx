import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import VideoPlayer from "../components/VideoPlayer";
import { getCourseProgress, saveCourseProgress } from "../utils/progressStorage";
import ProgressBar from "../components/ProgressBar";

export default function Lesson() {
  const { courseId, videoId } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === courseId);
  if (!course) return <div className="container"><h2>Course not found</h2></div>;
  const video = course.videos.find(v => v.id === videoId);
  if (!video) return <div className="container"><h2>Lesson not found</h2></div>;

  const [progress, setProgress] = useState(getCourseProgress(courseId));
  const [percent, setPercent] = useState(progress.videos[videoId]?.percent || 0);

  useEffect(() => {
    setProgress(getCourseProgress(courseId));
    setPercent(getCourseProgress(courseId).videos[videoId]?.percent || 0);
  }, [courseId, videoId]);

  const handleProgressUpdate = ({ watchedSecondsSet, percent }) => {
    const p = getCourseProgress(courseId);
    p.videos = p.videos || {};

    p.videos[videoId] = {
      watchedSecondsSet,
      percent: Math.min(100, percent),
      complete: percent >= 90
    };

    saveCourseProgress(courseId, p);
    setProgress(p);
    setPercent(percent);
  };


  const markComplete = () => {
    const p = getCourseProgress(courseId);

    if (p.videos[videoId]?.complete) return; // ⛔ already done

    p.videos = p.videos || {};
    p.videos[videoId] = {
      ...p.videos[videoId],
      complete: true,
      percent: 100
    };

    const allComplete = course.videos.every(
      v => p.videos[v.id]?.percent >= 90
    );

    p.completed = allComplete;
    saveCourseProgress(courseId, p);

    setProgress(p);
    setPercent(100);

    alert("Video completed! You can proceed to the next activity.");
  };



  // compute overall percent for progress bar
  const overall = course.videos.reduce((acc, v) => acc + (progress.videos[v.id]?.percent || 0), 0) / course.videos.length;

  const currentIndex = course.videos.findIndex(v => v.id === videoId);
  const next = course.videos[currentIndex + 1];

  return (
    <div className="container lesson-page">
      <div className="left">
        <h2>{video.title}</h2>
        <VideoPlayer
          youtubeId={video.youtubeId}
          initialWatchedSeconds={progress.videos[videoId]?.watchedSecondsSet || []}
          onProgressUpdate={handleProgressUpdate}
          onMarkComplete={markComplete}
        />

        <div style={{marginTop:12}}>
          <ProgressBar percent={overall || 0} />
        </div>

        <div className="lesson-actions" style={{ marginTop: 12 }}>
          {percent >= 90 ? (
            next ? (
              <Link to={`/course/${courseId}/lesson/${next.id}`} className="btn">
                Next Lesson
              </Link>
            ) : (
              <button
                className="btn"
                onClick={() =>
                  navigate(`/course/${courseId}/quiz/${course.quizzes[0].id}`)
                }
              >
                Go to Quiz
              </button>
            )
          ) : (
            <button className="btn" disabled>
              Watch at least 90% to continue
            </button>
          )}
        </div>
      </div>

      <aside className="right">
        <div className="card">
          <h4>Lessons</h4>
          <ol>
            {course.videos.map(v => (
              <li key={v.id} className={v.id === videoId ? "active" : ""}>
                <Link to={`/course/${courseId}/lesson/${v.id}`}>{v.title}</Link>
                <div className="small muted">{(progress.videos[v.id]?.percent || 0).toFixed(0)}%</div>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}

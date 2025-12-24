import React, { useEffect, useRef, useState } from "react";
import YouTube from "react-youtube";

export default function VideoPlayer({
  youtubeId,
  initialWatchedSeconds = [],
  onProgressUpdate,
  onMarkComplete,
  minPercent = 90
}) {
  const playerRef = useRef(null);
  const watchedSetRef = useRef(new Set(initialWatchedSeconds));
  const lastTimeRef = useRef(0);
  const intervalRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const [skipDetected, setSkipDetected] = useState(false);
  const completedRef = useRef(false);


  useEffect(() => {
    return () => intervalRef.current && clearInterval(intervalRef.current);
  }, []);

  const startTracking = () => {
    intervalRef.current && clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      if (!playerRef.current) return;

      const current = Math.floor(playerRef.current.getCurrentTime());
      const dur = Math.floor(playerRef.current.getDuration());

      if (dur && !duration) setDuration(dur);

      // ❌ Forward skip detection
      if (current - lastTimeRef.current > 2) {
        setSkipDetected(true);
        playerRef.current.seekTo(lastTimeRef.current, true);
        return;
      }

      watchedSetRef.current.add(current);
      lastTimeRef.current = current;

      const watchedCount = watchedSetRef.current.size;
      const percent = dur ? (watchedCount / dur) * 100 : 0;

      onProgressUpdate?.({
        watchedSecondsSet: Array.from(watchedSetRef.current),
        percent
      });

      if (percent >= minPercent && !completedRef.current) {
        completedRef.current = true;
        onMarkComplete?.();
      }

    }, 1000);
  };

  const onReady = (e) => {
    playerRef.current = e.target;
    startTracking();
  };

  const onStateChange = (e) => {
    if (e.data === 1) startTracking(); // playing
  };

  return (
    <div className="player-wrap">
      <YouTube
        videoId={youtubeId}
        onReady={onReady}
        onStateChange={onStateChange}
        opts={{
          width: "100%",
          height: "390",
          playerVars: {
            controls: 1,
            disablekb: 1,
            rel: 0
          }
        }}
      />
      {skipDetected && (
        <p className="warning">
          Skipping is disabled. Please watch the video fully.
        </p>
      )}
      {duration > 0 && (
        <p className="small muted">
          Watched {watchedSetRef.current.size}s / {duration}s
        </p>
      )}
    </div>
  );
}

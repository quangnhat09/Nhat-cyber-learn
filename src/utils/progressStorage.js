const KEY = "cyberlearn_progress_v1";

/**
 * Structure in localStorage:
 * {
 *   "<courseId>": {
 *      videos: { "<videoId>": { watchedSecondsSet: [1,2,3...], complete: true/false } },
 *      quizzes: { "<quizId>": { passed: true/false } },
 *      final: { passed: true/false },
 *      completed: true/false
 *    }
 * }
 */

export function loadAllProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

export function saveAllProgress(obj) {
  localStorage.setItem(KEY, JSON.stringify(obj));
}

export function getCourseProgress(courseId) {
  const all = loadAllProgress();
  return all[courseId] || { videos: {}, quizzes: {}, final: {}, completed: false };
}

export function saveCourseProgress(courseId, data) {
  const all = loadAllProgress();
  all[courseId] = data;
  saveAllProgress(all);
}

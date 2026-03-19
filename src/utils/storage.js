// LocalStorage Manager for persistent client-side data
const STORAGE_KEYS = {
  STUDENTS: 'tutortrack_students',
  SESSIONS: 'tutortrack_sessions',
  PROGRESS: 'tutortrack_progress',
  FEEDBACK: 'tutortrack_feedback'
};

export const storage = {
  // Students
  getStudents: () => {
    const data = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    return data ? JSON.parse(data) : [];
  },
  saveStudents: (students) => {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  },

  // Sessions
  getSessions: () => {
    const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    return data ? JSON.parse(data) : [];
  },
  saveSessions: (sessions) => {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
  },

  // Progress
  getProgress: () => {
    const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    return data ? JSON.parse(data) : {};
  },
  saveProgress: (progress) => {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  },

  // Feedback & Ratings
  getFeedback: () => {
    const data = localStorage.getItem(STORAGE_KEYS.FEEDBACK);
    return data ? JSON.parse(data) : [];
  },
  saveFeedback: (feedback) => {
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(feedback));
  },

  // Clear all data
  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  }
};

export const initializeSampleData = () => {
  const existingStudents = storage.getStudents();
  if (existingStudents.length === 0) {
    const sampleStudents = [
      { id: '1', name: 'Alice Johnson', email: 'alice@example.com', level: 'Beginner' },
      { id: '2', name: 'Bob Smith', email: 'bob@example.com', level: 'Intermediate' },
      { id: '3', name: 'Carol Davis', email: 'carol@example.com', level: 'Advanced' }
    ];
    storage.saveStudents(sampleStudents);

    const sampleProgress = {
      '1': [
        { topic: 'Algebra', completed: 60 },
        { topic: 'Geometry', completed: 45 },
        { topic: 'Calculus', completed: 20 }
      ],
      '2': [
        { topic: 'Algebra', completed: 90 },
        { topic: 'Geometry', completed: 75 },
        { topic: 'Calculus', completed: 55 }
      ],
      '3': [
        { topic: 'Algebra', completed: 100 },
        { topic: 'Geometry', completed: 100 },
        { topic: 'Calculus', completed: 85 }
      ]
    };
    storage.saveProgress(sampleProgress);

    const sampleSessions = [];
    storage.saveSessions(sampleSessions);
  }
};

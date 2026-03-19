// Data models and utilities
import { storage } from './storage';

export const StudentModel = {
  create: (name, email, level) => ({
    id: Date.now().toString(),
    name,
    email,
    level,
    createdAt: new Date().toISOString()
  }),

  getAll: () => storage.getStudents(),
  
  save: (students) => storage.saveStudents(students),
  
  add: (name, email, level) => {
    const students = storage.getStudents();
    const newStudent = StudentModel.create(name, email, level);
    students.push(newStudent);
    storage.saveStudents(students);
    return newStudent;
  },
  
  update: (id, updates) => {
    const students = storage.getStudents();
    const index = students.findIndex(s => s.id === id);
    if (index >= 0) {
      students[index] = { ...students[index], ...updates };
      storage.saveStudents(students);
    }
    return students[index];
  },
  
  delete: (id) => {
    const students = storage.getStudents().filter(s => s.id !== id);
    storage.saveStudents(students);
  },

  getById: (id) => storage.getStudents().find(s => s.id === id)
};

export const SessionModel = {
  create: (studentId, topic, date, duration, status = 'scheduled') => ({
    id: Date.now().toString(),
    studentId,
    topic,
    date,
    duration,
    status,
    notes: '',
    createdAt: new Date().toISOString()
  }),

  getAll: () => storage.getSessions(),
  
  save: (sessions) => storage.saveSessions(sessions),
  
  add: (studentId, topic, date, duration, status) => {
    const sessions = storage.getSessions();
    const newSession = SessionModel.create(studentId, topic, date, duration, status);
    sessions.push(newSession);
    storage.saveSessions(sessions);
    return newSession;
  },
  
  update: (id, updates) => {
    const sessions = storage.getSessions();
    const index = sessions.findIndex(s => s.id === id);
    if (index >= 0) {
      sessions[index] = { ...sessions[index], ...updates };
      storage.saveSessions(sessions);
    }
    return sessions[index];
  },
  
  delete: (id) => {
    const sessions = storage.getSessions().filter(s => s.id !== id);
    storage.saveSessions(sessions);
  },

  getByStudentId: (studentId) => 
    storage.getSessions().filter(s => s.studentId === studentId),

  getByStatus: (status) =>
    storage.getSessions().filter(s => s.status === status)
};

export const ProgressModel = {
  getAll: () => storage.getProgress(),
  
  save: (progress) => storage.saveProgress(progress),
  
  getStudentProgress: (studentId) => {
    const progress = storage.getProgress();
    return progress[studentId] || [];
  },
  
  updateProgress: (studentId, topics) => {
    const progress = storage.getProgress();
    progress[studentId] = topics;
    storage.saveProgress(progress);
  },
  
  incrementTopic: (studentId, topic, amount = 5) => {
    const progress = storage.getProgress();
    if (!progress[studentId]) {
      progress[studentId] = [];
    }
    
    const topicIndex = progress[studentId].findIndex(t => t.topic === topic);
    if (topicIndex >= 0) {
      progress[studentId][topicIndex].completed = Math.min(
        100,
        progress[studentId][topicIndex].completed + amount
      );
    } else {
      progress[studentId].push({ topic, completed: amount });
    }
    
    storage.saveProgress(progress);
    return progress[studentId];
  }
};

export const FeedbackModel = {
  create: (sessionId, studentId, rating, comment) => ({
    id: Date.now().toString(),
    sessionId,
    studentId,
    rating,
    comment,
    createdAt: new Date().toISOString()
  }),

  getAll: () => storage.getFeedback(),
  
  save: (feedback) => storage.saveFeedback(feedback),
  
  add: (sessionId, studentId, rating, comment) => {
    const feedback = storage.getFeedback();
    const newFeedback = FeedbackModel.create(sessionId, studentId, rating, comment);
    feedback.push(newFeedback);
    storage.saveFeedback(feedback);
    return newFeedback;
  },

  getBySessionId: (sessionId) =>
    storage.getFeedback().find(f => f.sessionId === sessionId),

  getByStudentId: (studentId) =>
    storage.getFeedback().filter(f => f.studentId === studentId)
};

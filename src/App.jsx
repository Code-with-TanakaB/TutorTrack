import React, { useState, useEffect } from 'react';
import SessionManager from './components/SessionManager';
import StudentManager from './components/StudentManager';
import { initializeSampleData, storage } from './utils/storage';

function DoubleTLogo() {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-teal-200 bg-gradient-to-br from-teal-100 to-cyan-50 shadow-sm md:h-14 md:w-14" aria-hidden="true">
      <svg viewBox="0 0 64 64" className="h-9 w-9 md:h-10 md:w-10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 16H38" stroke="#0F766E" strokeWidth="7" strokeLinecap="round"/>
        <path d="M23 16V52" stroke="#0F766E" strokeWidth="7" strokeLinecap="round"/>
        <path d="M26 23H56" stroke="#0E7490" strokeWidth="7" strokeLinecap="round"/>
        <path d="M41 23V52" stroke="#0E7490" strokeWidth="7" strokeLinecap="round"/>
      </svg>
    </span>
  );
}

function App() {
  const [students, setStudents] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [activeView, setActiveView] = useState('dashboard');

  // Load data from localStorage on mount
  useEffect(() => {
    initializeSampleData();
    const loadedStudents = storage.getStudents();
    const loadedSessions = storage.getSessions();
    setStudents(loadedStudents);
    setSessions(loadedSessions);
  }, []);

  // Save students to storage whenever they change
  useEffect(() => {
    storage.saveStudents(students);
  }, [students]);

  // Save sessions to storage whenever they change
  useEffect(() => {
    storage.saveSessions(sessions);
  }, [sessions]);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const updateStudent = (id, updates) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
    setSessions(sessions.filter(session => session.studentId !== id));
  };

  const addSession = (session) => {
    setSessions([...sessions, { ...session, id: Date.now() }]);
  };

  const updateSession = (id, updates) => {
    setSessions(sessions.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter(s => s.id !== id));
  };

  return (
    <div className="min-h-screen px-4 py-6 font-display md:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="rounded-3xl border border-teal-200/80 bg-white/85 p-6 shadow-soft backdrop-blur-xl md:p-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <DoubleTLogo />
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                  IIE TutorTrack
                  <span className="ml-2 inline-block rounded-full bg-teal-100 px-3 py-1 align-middle text-sm font-semibold text-teal-700 md:text-base">
                    Tanaka Bvekerwa
                  </span>
                </h1>
              </div>
              <p className="mt-2 text-sm text-slate-600 md:text-base">
                Student Booking, Topic Progress, and BI-style session intelligence.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700">
              2026 Edition
            </div>
          </div>
        </header>

        <nav className="grid grid-cols-3 gap-2 rounded-2xl border border-teal-100 bg-white/80 p-2 shadow-soft backdrop-blur-xl">
          {['dashboard', 'students', 'sessions'].map((view) => (
            <button
              key={view}
              type="button"
              className={`rounded-xl px-3 py-2 text-sm font-semibold capitalize transition ${
                activeView === view
                  ? 'bg-teal-500 text-white shadow-lg shadow-teal-300/60'
                  : 'bg-transparent text-slate-600 hover:bg-teal-50 hover:text-slate-900'
              }`}
              onClick={() => setActiveView(view)}
            >
              {view}
            </button>
          ))}
        </nav>

        <main>
        {activeView === 'students' && (
          <StudentManager 
            students={students}
            onAddStudent={addStudent}
            onUpdateStudent={updateStudent}
            onDeleteStudent={deleteStudent}
          />
        )}
        {activeView === 'sessions' && (
          <SessionManager 
            students={students}
            sessions={sessions}
            onAddSession={addSession}
            onUpdateSession={updateSession}
            onDeleteSession={deleteSession}
          />
        )}
        {activeView === 'dashboard' && (
          <div className="rounded-3xl border border-teal-100 bg-white/85 p-6 shadow-soft backdrop-blur-xl md:p-8">
            <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
            <p className="mt-1 text-sm text-slate-600">At-a-glance view of active learning operations.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5">
                <span className="text-xs uppercase tracking-wider text-teal-700">Total Students</span>
                <p className="mt-3 text-4xl font-bold text-slate-900">{students.length}</p>
              </div>
              <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5">
                <span className="text-xs uppercase tracking-wider text-orange-700">Total Sessions</span>
                <p className="mt-3 text-4xl font-bold text-slate-900">{sessions.length}</p>
              </div>
              <div className="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                <span className="text-xs uppercase tracking-wider text-sky-700">Completed Sessions</span>
                <p className="mt-3 text-4xl font-bold text-slate-900">{sessions.filter(s => s.status === 'completed').length}</p>
              </div>
            </div>
          </div>
        )}
      </main>
      </div>
    </div>
  );
}

export default App;

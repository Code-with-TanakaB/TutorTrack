import React, { useMemo, useState } from 'react';
import { ProgressRing } from './ProgressRing';
import { storage } from '../utils/storage';

const DEFAULT_PROGRESS_TOPICS = [
	{ topic: 'Algebra', completed: 0 },
	{ topic: 'Geometry', completed: 0 },
	{ topic: 'Calculus', completed: 0 }
];

function StudentManager({ students, onAddStudent, onDeleteStudent }) {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		level: 'Beginner'
	});
	const [progressMap, setProgressMap] = useState(storage.getProgress());

	const studentAverages = useMemo(() => {
		return students.reduce((acc, student) => {
			const key = String(student.id);
			const topics = progressMap[key] || [];
			if (!topics.length) {
				acc[key] = 0;
				return acc;
			}
			const sum = topics.reduce((total, item) => total + Number(item.completed || 0), 0);
			acc[key] = sum / topics.length;
			return acc;
		}, {});
	}, [students, progressMap]);

	const handleSubmit = (event) => {
		event.preventDefault();
		if (!formData.name.trim() || !formData.email.trim()) {
			return;
		}

		onAddStudent({
			name: formData.name.trim(),
			email: formData.email.trim(),
			level: formData.level
		});

		setFormData({ name: '', email: '', level: 'Beginner' });
	};

	const ensureStudentProgress = (studentId) => {
		const key = String(studentId);
		const latest = storage.getProgress();
		if (!latest[key]) {
			latest[key] = DEFAULT_PROGRESS_TOPICS.map((entry) => ({ ...entry }));
			storage.saveProgress(latest);
			setProgressMap(latest);
		}
		return latest[key];
	};

	const updateTopicProgress = (studentId, topic, delta) => {
		const key = String(studentId);
		const latest = storage.getProgress();
		const existing = ensureStudentProgress(studentId);
		const nextTopics = existing.map((entry) => {
			if (entry.topic !== topic) {
				return entry;
			}
			const nextValue = Math.max(0, Math.min(100, Number(entry.completed || 0) + delta));
			return { ...entry, completed: nextValue };
		});

		latest[key] = nextTopics;
		storage.saveProgress(latest);
		setProgressMap(latest);
	};

	return (
		<section className="rounded-3xl border border-teal-100 bg-white/85 p-6 shadow-soft backdrop-blur-xl md:p-8">
			<div>
				<h2 className="text-2xl font-bold text-slate-900">Students</h2>
				<p className="mt-1 text-sm text-slate-600">Manage learners and track their topic completion.</p>
			</div>

			<form className="mt-5 grid gap-3 md:grid-cols-4" onSubmit={handleSubmit}>
				<input
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					type="text"
					placeholder="Student name"
					value={formData.name}
					onChange={(event) => setFormData({ ...formData, name: event.target.value })}
					required
				/>
				<input
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					type="email"
					placeholder="Email"
					value={formData.email}
					onChange={(event) => setFormData({ ...formData, email: event.target.value })}
					required
				/>
				<select
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					value={formData.level}
					onChange={(event) => setFormData({ ...formData, level: event.target.value })}
				>
					<option value="Beginner">Beginner</option>
					<option value="Intermediate">Intermediate</option>
					<option value="Advanced">Advanced</option>
				</select>
				<button type="submit" className="rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-600">
					Add Student
				</button>
			</form>

			<div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				{students.map((student) => {
					const key = String(student.id);
					const topics = progressMap[key] || DEFAULT_PROGRESS_TOPICS;
					return (
						<article key={student.id} className="rounded-2xl border border-teal-100 bg-white p-4">
							<header className="flex items-start justify-between gap-3">
								<div>
									<h3 className="text-lg font-semibold text-slate-900">{student.name}</h3>
									<p className="mt-1 text-xs text-slate-500">{student.email}</p>
									<span className="mt-2 inline-block rounded-full bg-teal-100 px-2.5 py-1 text-xs font-medium text-teal-700">{student.level}</span>
								</div>
								<button className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 transition hover:bg-rose-100" onClick={() => onDeleteStudent(student.id)}>
									Remove
								</button>
							</header>

							<div className="mt-4 flex justify-center rounded-xl border border-slate-100 bg-slate-50 p-3">
								<ProgressRing
									percentage={studentAverages[key] || 0}
									radius={44}
									size={10}
									topic="Overall"
								/>
							</div>

							<div className="mt-4 space-y-2">
								{topics.map((topic) => (
									<div key={`${student.id}-${topic.topic}`} className="grid grid-cols-[1fr_auto_auto] items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-2 py-2 text-sm text-slate-700">
										<span>{topic.topic}</span>
										<strong className="text-teal-700">{Math.round(topic.completed)}%</strong>
										<div className="flex gap-1">
											<button
												className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-600 transition hover:border-rose-300 hover:text-rose-700"
												onClick={() => updateTopicProgress(student.id, topic.topic, -10)}
											>
												-10
											</button>
											<button
												className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700"
												onClick={() => updateTopicProgress(student.id, topic.topic, 10)}
											>
												+10
											</button>
										</div>
									</div>
								))}
							</div>
						</article>
					);
				})}
			</div>
		</section>
	);
}

export default StudentManager;

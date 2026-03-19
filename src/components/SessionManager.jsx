import React, { useMemo, useState } from 'react';
import SessionCard from './SessionCard';
import { StarRating } from './StarRating';
import { storage } from '../utils/storage';

function SessionManager({ students, sessions, onAddSession, onUpdateSession, onDeleteSession }) {
	const [filters, setFilters] = useState({
		studentId: 'all',
		status: 'all'
	});
	const [feedbackItems, setFeedbackItems] = useState(storage.getFeedback());
	const [formData, setFormData] = useState({
		studentId: students[0]?.id || '',
		topic: '',
		date: '',
		duration: 60,
		status: 'scheduled',
		notes: ''
	});

	const filteredSessions = useMemo(() => {
		return sessions
			.filter((session) => {
				if (filters.studentId !== 'all' && String(session.studentId) !== String(filters.studentId)) {
					return false;
				}
				if (filters.status !== 'all' && session.status !== filters.status) {
					return false;
				}
				return true;
			})
			.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
	}, [sessions, filters]);

	const handleCreateSession = (event) => {
		event.preventDefault();
		if (!formData.studentId || !formData.topic.trim() || !formData.date) {
			return;
		}

		onAddSession({
			studentId: formData.studentId,
			topic: formData.topic.trim(),
			date: formData.date,
			duration: Number(formData.duration),
			status: formData.status,
			notes: formData.notes.trim()
		});

		setFormData({
			studentId: students[0]?.id || '',
			topic: '',
			date: '',
			duration: 60,
			status: 'scheduled',
			notes: ''
		});
	};

	const upsertFeedback = (session, rating) => {
		const current = storage.getFeedback();
		const next = [...current];
		const index = next.findIndex((entry) => String(entry.sessionId) === String(session.id));
		const payload = {
			id: index >= 0 ? next[index].id : Date.now().toString(),
			sessionId: session.id,
			studentId: session.studentId,
			rating,
			comment: index >= 0 ? next[index].comment : '',
			createdAt: index >= 0 ? next[index].createdAt : new Date().toISOString()
		};

		if (index >= 0) {
			next[index] = payload;
		} else {
			next.push(payload);
		}

		storage.saveFeedback(next);
		setFeedbackItems(next);
	};

	const findStudent = (studentId) => {
		return students.find((student) => String(student.id) === String(studentId));
	};

	const findFeedback = (sessionId) => {
		return feedbackItems.find((item) => String(item.sessionId) === String(sessionId));
	};

	return (
		<section className="rounded-3xl border border-teal-100 bg-white/85 p-6 shadow-soft backdrop-blur-xl md:p-8">
			<div>
				<h2 className="text-2xl font-bold text-slate-900">Sessions</h2>
				<p className="mt-1 text-sm text-slate-600">Schedule tutoring, filter by learner/status, and save post-session ratings.</p>
			</div>

			<form className="mt-5 grid gap-3 lg:grid-cols-3" onSubmit={handleCreateSession}>
				<select
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					value={formData.studentId}
					onChange={(event) => setFormData({ ...formData, studentId: event.target.value })}
					required
				>
					{students.length === 0 && <option value="">Add a student first</option>}
					{students.map((student) => (
						<option key={student.id} value={student.id}>
							{student.name}
						</option>
					))}
				</select>

				<input
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					type="text"
					placeholder="Topic"
					value={formData.topic}
					onChange={(event) => setFormData({ ...formData, topic: event.target.value })}
					required
				/>

				<input
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					type="datetime-local"
					value={formData.date}
					onChange={(event) => setFormData({ ...formData, date: event.target.value })}
					required
				/>

				<input
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					type="number"
					min="15"
					step="15"
					value={formData.duration}
					onChange={(event) => setFormData({ ...formData, duration: event.target.value })}
				/>

				<select
					className="rounded-xl border border-white/15 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none transition focus:border-cyan-300"
					value={formData.status}
					onChange={(event) => setFormData({ ...formData, status: event.target.value })}
				>
					<option value="scheduled">Scheduled</option>
					<option value="completed">Completed</option>
					<option value="cancelled">Cancelled</option>
				</select>

				<textarea
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400 lg:col-span-2"
					placeholder="Optional notes"
					value={formData.notes}
					onChange={(event) => setFormData({ ...formData, notes: event.target.value })}
					rows={2}
				/>

				<button type="submit" className="rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-60" disabled={!students.length}>
					Add Session
				</button>
			</form>

			<div className="mt-4 flex flex-wrap gap-3">
				<select
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					value={filters.studentId}
					onChange={(event) => setFilters({ ...filters, studentId: event.target.value })}
				>
					<option value="all">All Students</option>
					{students.map((student) => (
						<option key={student.id} value={student.id}>
							{student.name}
						</option>
					))}
				</select>

				<select
					className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-teal-400"
					value={filters.status}
					onChange={(event) => setFilters({ ...filters, status: event.target.value })}
				>
					<option value="all">All Statuses</option>
					<option value="scheduled">Scheduled</option>
					<option value="completed">Completed</option>
					<option value="cancelled">Cancelled</option>
				</select>
			</div>

			<div className="mt-6 grid gap-4">
				{filteredSessions.map((session) => {
					const student = findStudent(session.studentId);
					const feedback = findFeedback(session.id);

					return (
						<div key={session.id} className="space-y-2">
							<SessionCard
								session={session}
								student={student}
								onUpdate={onUpdateSession}
								onDelete={onDeleteSession}
							/>
							{session.status === 'completed' && (
								<div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
									<span className="text-sm text-slate-600">Session rating</span>
									<StarRating
										initialRating={feedback?.rating || 0}
										onRatingChange={(rating) => upsertFeedback(session, rating)}
										size={20}
									/>
								</div>
							)}
						</div>
					);
				})}
			</div>
		</section>
	);
}

export default SessionManager;

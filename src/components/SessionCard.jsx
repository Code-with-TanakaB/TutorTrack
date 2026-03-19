import React, { useState } from 'react';

export const SessionCard = ({ session, student, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedSession, setEditedSession] = useState(session);

  const handleSave = () => {
    onUpdate(session.id, editedSession);
    setIsEditing(false);
  };

  const handleStatusChange = (newStatus) => {
    onUpdate(session.id, { ...editedSession, status: newStatus });
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-3 sm:flex-row sm:items-start">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">{student?.name || 'Unknown Student'}</h4>
          <p className="mt-1 text-sm font-medium text-teal-700">{editedSession.topic}</p>
        </div>
        <div className="flex gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
            editedSession.status === 'completed'
              ? 'bg-emerald-100 text-emerald-700'
              : editedSession.status === 'cancelled'
                ? 'bg-rose-100 text-rose-700'
                : 'bg-sky-100 text-sky-700'
          }`}>
            {editedSession.status.charAt(0).toUpperCase() + editedSession.status.slice(1)}
          </span>
        </div>
      </div>

      <div className="space-y-2 py-3 text-sm text-slate-700">
        <p>
          <strong>Date:</strong> {formatDate(editedSession.date)}
        </p>
        <p>
          <strong>Duration:</strong> {editedSession.duration} minutes
        </p>
        {isEditing ? (
          <textarea
            value={editedSession.notes}
            onChange={(e) =>
              setEditedSession({ ...editedSession, notes: e.target.value })
            }
            placeholder="Add notes..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-teal-400"
          />
        ) : (
          <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">{editedSession.notes || 'No notes'}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-3">
        {isEditing ? (
          <>
            <button onClick={handleSave} className="rounded-lg bg-teal-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-600">
              Save
            </button>
            <button onClick={() => setIsEditing(false)} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200">
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => handleStatusChange('completed')}
              className="rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-200"
            >
              Mark Complete
            </button>
            <button onClick={() => setIsEditing(true)} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200">
              Edit
            </button>
            <button onClick={() => onDelete(session.id)} className="rounded-lg bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-200">
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SessionCard;

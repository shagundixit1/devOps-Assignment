import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');

  useEffect(() => {
    API.get('/students')
      .then((res) => {
        setStudents(res.data);
        const init = {};
        res.data.forEach((s) => { init[s._id] = 'present'; });
        setAttendance(init);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (students.length === 0) return;
    API.get(`/attendance?date=${date}`)
      .then((res) => {
        const saved = {};
        students.forEach((s) => { saved[s._id] = 'present'; });
        res.data.forEach((r) => {
          if (r.studentId) saved[r.studentId._id] = r.status;
        });
        setAttendance(saved);
      })
      .catch(() => {});
  }, [date, students]);

  const toggle = (id, status) => {
    setAttendance((prev) => ({ ...prev, [id]: status }));
  };

  const markAll = (status) => {
    const updated = {};
    students.forEach((s) => { updated[s._id] = status; });
    setAttendance(updated);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      const records = students.map((s) => ({ studentId: s._id, status: attendance[s._id] || 'absent' }));
      await API.post('/attendance/save', { date, records });
      setMessage('Attendance saved successfully!');
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setMessage('Failed to save attendance.');
      setMessageType('error');
    } finally {
      setSaving(false);
    }
  };

  const presentCount = Object.values(attendance).filter((v) => v === 'present').length;
  const absentCount = Object.values(attendance).filter((v) => v === 'absent').length;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Attendance</h2>
        <p className="text-slate-500 text-sm mt-1">Mark and save daily attendance records</p>
      </div>

      {/* Controls bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 mb-5">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Select Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-end gap-2">
            <button
              onClick={() => markAll('present')}
              className="text-sm bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 px-4 py-2 rounded-xl font-medium transition-colors"
            >
              All Present
            </button>
            <button
              onClick={() => markAll('absent')}
              className="text-sm bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 px-4 py-2 rounded-xl font-medium transition-colors"
            >
              All Absent
            </button>
          </div>
          <div className="ml-auto">
            <button
              onClick={handleSave}
              disabled={saving || students.length === 0}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/30"
            >
              {saving ? 'Saving...' : 'Save Attendance'}
            </button>
          </div>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-5 px-4 py-3 rounded-xl text-sm font-medium ${
          messageType === 'success'
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            : 'bg-red-50 text-red-600 border border-red-200'
        }`}>
          {message}
        </div>
      )}

      {/* Summary row */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-indigo-600">{students.length}</div>
          <div className="text-xs text-slate-500 mt-0.5">Total</div>
        </div>
        <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-4 text-center">
          <div className="text-2xl font-bold text-emerald-600">{presentCount}</div>
          <div className="text-xs text-emerald-600 mt-0.5">Present</div>
        </div>
        <div className="bg-rose-50 rounded-2xl border border-rose-100 p-4 text-center">
          <div className="text-2xl font-bold text-rose-600">{absentCount}</div>
          <div className="text-xs text-rose-500 mt-0.5">Absent</div>
        </div>
      </div>

      {/* Attendance table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">Mark Attendance</h3>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : students.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-400">
            <svg className="w-10 h-10 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <p className="text-sm">No students found. Add students first.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="px-6 py-3 text-left">#</th>
                  <th className="px-6 py-3 text-left">Student</th>
                  <th className="px-6 py-3 text-left">Roll Number</th>
                  <th className="px-6 py-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((student, index) => (
                  <tr key={student._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-400">{index + 1}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                          attendance[student._id] === 'present'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}>
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-slate-800">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-medium">
                        {student.rollNumber}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => toggle(student._id, 'present')}
                          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            attendance[student._id] === 'present'
                              ? 'bg-emerald-500 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => toggle(student._id, 'absent')}
                          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            attendance[student._id] === 'absent'
                              ? 'bg-rose-500 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-500 hover:bg-rose-50 hover:text-rose-600'
                          }`}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

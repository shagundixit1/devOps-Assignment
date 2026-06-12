const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// Get attendance for a date
router.get('/', async (req, res) => {
  try {
    const { date } = req.query;
    const query = date ? { date } : {};
    const attendance = await Attendance.find(query).populate('studentId', 'name rollNumber');
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const totalStudents = await Student.countDocuments();
    const presentToday = await Attendance.countDocuments({ date: today, status: 'present' });
    const absentToday = await Attendance.countDocuments({ date: today, status: 'absent' });
    res.json({
      totalStudents,
      presentToday,
      absentToday,
      date: today
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save attendance for a date
router.post('/save', async (req, res) => {
  try {
    const { date, records } = req.body;
    if (!date || !records || !Array.isArray(records)) {
      return res.status(400).json({ message: 'Date and records are required' });
    }
    // Remove existing records for this date and re-save
    await Attendance.deleteMany({ date });
    const docs = records.map(r => ({ studentId: r.studentId, status: r.status, date }));
    await Attendance.insertMany(docs);
    res.json({ message: 'Attendance saved successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

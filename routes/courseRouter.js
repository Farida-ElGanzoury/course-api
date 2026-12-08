const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// CREATE: Add a new course (POST /courses)
router.post('/', async (req, res) => {
  try {
    const newCourse = await Course.create(req.body);
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ: Get all courses (GET /courses)
router.get('/', async (req, res) => {
  try {
    const allCourses = await Course.find();
    res.json(allCourses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ: Get a single course by title (GET /courses/:title)
router.get('/:title', async (req, res) => {
  try {
    const course = await Course.find({ title: req.params.title });
    if (course.length === 0) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE: Update a course by title (PUT /courses/:title)
router.put('/:title', async (req, res) => {
  try {
    const filterTitle = req.params.title;
    const updateData = req.body;

    const result = await Course.updateOne(
      { title: filterTitle },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course updated successfully', result });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Delete a course by title (DELETE /courses/:title)
router.delete('/:title', async (req, res) => {
  try {
    const filterTitle = req.params.title;
    const result = await Course.deleteOne({ title: filterTitle });

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course deleted successfully', result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
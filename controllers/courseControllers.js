const courseModel = require('../models/courses');

exports.getAllCourses = (req, res) => {
    const courses = courseModel.getAllCourses();
    res.status(200).json(courses);
}

exports.getCourseById = (req, res) => {
    const course = courseModel.getCourseById(parseInt(req.params.id));
    if (!course) {
        return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json(course);
}

exports.addCourse = (req, res) => {
    const newCourse = courseModel.addCourse(req.body);
    res.status(201).json(newCourse);
}

exports.updateCourse = (req, res) => {
    const updatedCourse = courseModel.updateCourse(parseInt(req.params.id), req.body);
    if (!updatedCourse) {
        return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json({message: 'Course updated successfully', course: updatedCourse});
}

exports.deleteCourse = (req, res) => {
    const success = courseModel.deleteCourse(parseInt(req.params.id));
    if (!success) {
        return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json({message: 'Course deleted successfully'});
}

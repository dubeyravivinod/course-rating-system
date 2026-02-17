const courses = []

class CourseModel {
    static getAllCourses() {
        return courses;
    }

    static getCourseById(id) {
        return courses.find(course => course.id === id);
    }

    static addCourse(course) {
        console.log('Adding course:', course, typeof(course.ratings));
        const newCourse = {
            id: courses.length + 1,
            name: course.name,
            description: course.description,
            ratings: course.ratings || 0
        }
        courses.push(newCourse);
        return newCourse;
    }

    static updateCourse(id, data) {
        const course = this.getCourseById(id);
        if (!course) return null;
        course.name = data.name || course.name;
        course.description = data.description || course.description;
        course.ratings = data.ratings !== undefined ? data.ratings : course.ratings;
        return course;
    }

    static deleteCourse(id) {
        const index = courses.findIndex(course => course.id === id);
        if (index === -1) return false;
        courses.splice(index, 1);
        return true;
    }
}

module.exports = CourseModel;
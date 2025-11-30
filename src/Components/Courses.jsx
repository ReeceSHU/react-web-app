import { useState, useEffect } from 'react';
import Card from './Card';

const Courses = () => {

    const [courseData, setCourseData] = useState(null);
    const dataURL = './data/courses.json';

    useEffect(() => {
        fetch(dataURL)
            .then(response => response.json())
            .then(data => {
                setCourseData(data);
                console.dir(data);
            })
    }, [])

    return (
        <div>
            <h2>Course List</h2>
            {courseData ? (courseData.map((course, index) => (
                <div key={index}>
                    <Card cardName={course.CourseTitle} cardDescription={course.CourseSummary} />
                </div>
            )
            )) : (<p>data is loading</p>)
            }

        </div>
    )
}

export default Courses;
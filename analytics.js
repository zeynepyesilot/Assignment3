export function calculateClassAverage(students, courseId) {
    let totalGrade = 0;
    let studentCount = 0;

    // her bir öğrenciyi geziyoruz
    students.forEach(student => {
        // öğrencinin aldığı dersler içinde bu courseid var mı kontrolü
        const course = student.courses.find(c => c.courseId === courseId);
        
        // dersi alıyorsa notunu toplama ekledik ve öğrenci sayısını artırdık
        if (course) {
            totalGrade += course.grade;
            studentCount++;
        }
    });

    if (studentCount === 0) return 0;
    // ortalamayı virgülden sonra 2 basamak olacak şekilde döndür
    return (totalGrade / studentCount).toFixed(2);
}

export function findTopStudent(students) {
    return students.reduce((bestStudent, currentStudent) => {

        if (currentStudent.getAverage() > bestStudent.getAverage()) {
            return currentStudent;
        } else {
            return bestStudent;
        }
    });
}

export function filterStudents(students, criteriaFn) {
   
    return students.filter(criteriaFn);
}
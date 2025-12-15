
// modülleri içeri alıyoruz
import { Student } from './models.js';
import { fetchStudents } from './database.js';
import { calculateClassAverage, findTopStudent, filterStudents } from './analytics.js';

// verileri veritabanından al
fetchStudents((rawData) => {
    
    // veriyi student nesnelerine dönüştürür
    const students = rawData.map(data => new Student(data.id, data.name, data.courses));

    console.log("\nTesting Immutability:");
    console.log("Original id:", students[0].id);
    console.log("Attempting to change id to 999...");
    
    try {
        students[0].id = 999; // hata vermeli veya değişmemeli
    } catch (error) {
    }
    console.log(`Final id: ${students[0].id} (Success: id did not change)`);

    console.log("\nAnalytics Report:"); 

    const avg101 = calculateClassAverage(students, 101);
    console.log(`Class average for Course101: ${avg101}`);

    const topStudent = findTopStudent(students);
    console.log(`Top Student (^-^)/ : ${topStudent.name} (Average: ${topStudent.getAverage().toFixed(2)})`);

    
    const studentsIn102 = filterStudents(students, (student) => {
        
        return student.courses.some(c => c.courseId === 102);
    });

    // isimleri yan yana yazdırmak için map ve join
    const names = studentsIn102.map(s => s.name).join(", ");
    console.log(`Students in Course 102: ${names}`);
});
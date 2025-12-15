
// export class, dışarıya açık
export class Student {
    constructor(id, name, courses) {
        this.name = name;
        this.courses = courses;

        // id'yi normal this.id = id diye tanımlarsak değiştirilebilir, defineproperty bunu engeller
        Object.defineProperty(this, 'id', {
            value: id,
            writable: false,     // sonradan değeri değiştirilemez
            configurable: false, // silinemez
            enumerable: true     // görünür olsun, console logda çıksın
        });
    }

    addCourse(courseId, grade) {
        this.courses.push({ courseId, grade });
    }

    getAverage() {
        if (this.courses.length === 0) return 0;
        
        const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
        
        return total / this.courses.length;
    }
}
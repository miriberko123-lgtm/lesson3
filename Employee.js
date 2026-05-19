const fs = require('fs');
class Employee {
    constructor(name, id, age) {
        this.name = name;
        this.id = id;
        this.age = age;
    }
       toString() {
        return `name: ${this.name}, id: ${this.id}, age: ${this.age}`;
    }

}
// 1. גרסת ה-Callback האסינכרונית
const addEmployee = (name, id, age, callback) => {
    const filename = `${name}.txt`;
    const emp = new Employee(name, id, age); // יצירת מופע ספציפי של עובד
    fs.appendFile(filename, emp.toString() + '\n', (err) => {
        // לכאן מגיע רק אחרי שההוספה הצליחה/נכשלה
        if (err) {
            console.log('add:', err.message);
        } else {
            callback(name); // print2()
        }
    });
}
// 2. הגרסה הסינכרונית
const addEmployeeS = (name, id, age, callback) => {
    const filename = `${name}.txt`;
    const emp = new Employee(name, id, age);
    try {
        fs.appendFileSync(filename, emp.toString() + '\n');
        if (callback) callback(name);
    } catch (err) {
        console.log('add sync error:', err.message);
    }
}
// 3. גרסת ה-Promise האסינכרונית
const addEmployeeP = (name,id,age, callback) => {
    return new Promise((resolve, reject) => {
        const filename = `${name}.txt`;
        const emp = new Employee(name, id, age);

        fs.appendFile(filename, emp.toString()+'\n', (err) =>{
            if (err) {
                reject(err);
            } else {
                resolve();
            }
        });
    })
}
module.exports ={addEmployee, addEmployeeS,addEmployeeP, Employee};
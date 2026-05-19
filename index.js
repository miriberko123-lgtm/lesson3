const { Employee, addEmployee, addEmployeeS, addEmployeeP } = require('./Employee');

//const emp1 = new Employee('John Doe', 123, 30);
//console.log(emp1);
const print2 = (name) => {
    console.log(`employee ${name} added`);
}
addEmployeeS('nama','89646',17,print2);
addEmployee('miri','216544',19,print2);
addEmployeeP('Ari','3467453',23,print2) 
    .then(() => {
        // addStudent של הפונקציה resolve-לכאן מגיע אחרי ה
        return print2('ari');
    })
    .catch(()=>{
        console.log('error')
    })


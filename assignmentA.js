const students = [
 { name: "Ali", grade: 75 },
 { name: "Sara", grade: 92 },
 { name: "Mona", grade: 88 }
];
const topStudents = students.filter(student => student.grade > 80);
console.log(topStudents);





const users = [
 { name: "Malak", role: "Student" },
 { name: "Omar", role: "Mentor" }
];
const formatted = users.map(user => `${user.name} - ${user.role}`);
console.log(formatted);



const products = [
 { id: 1, name: "Mouse" },
 { id: 2, name: "Keyboard" },
 { id: 3, name: "Screen" }
];
const product = products.find(p => p.id === 3);
console.log(product);





const person = { name: "Laila", age: 21, city: "Cairo" };
const { name, age } = person;
console.log(name, age);



const arr1 = [1,2];
const arr2 = [3,4];
const merged = [...arr1, ...arr2];
console.log(merged);






const student = { name: "Hana", grade: 84, level: 2 };
const updatedStudent = { ...student, grade: 95 };
console.log(updatedStudent);




const numbers = [1,2,3,4,5,6];
const doubled = numbers.map(n => n * 2);
console.log(doubled);


const even = numbers.filter(n => n % 2 === 0);
console.log(even);



const employees = [
 { name: "Nour", department: "HR" },
 { name: "Youssef", department: "IT" }
];
const itEmployee = employees.find(e => e.department === "IT");
console.log(itEmployee);




const words = ["js","ts","js","react","js","ts"];
const count = words.reduce((acc, word) => {
 acc[word] = (acc[word] || 0) + 1;
 return acc;
}, {});
console.log(count);

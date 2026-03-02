"use strict";

let students = [
    {
        name: "Fatih Ibrahimbayli",
        age: 25,
        email: "fatih@gmail.com",
        gpa: 98,
        faculty: "Computer Science"
    },
    {
        name: "Leman Hacizade",
        age: 22,
        email: "leman@gmail.com",
        gpa: 95,
        faculty: "Software Engineering"
    },
    {
        name: "Ugur Sultanov",
        age: 22,
        email: "ugur@code.edu.az",
        gpa: 90,
        faculty: "Computer Engineering"
    },
    {
        name: "Zamin Mammadov",
        age: 18,
        email: "zamin@code.edu.az",
        gpa: 88,
        faculty: "Computer Science"
    }
];

// function getStudentsByGPA(datas, minGPA) {
//     let filteredStudents = datas.filter(m => m.gpa >= minGPA); 
//     return filteredStudents;
// }

// let studentsWithHighGPA = getStudentsByGPA(students, 90);
// studentsWithHighGPA.forEach(element => {
//     console.log(element.name);
// });

/////////////////////////////

// function getStudentsWithFirstLetter(datas, letter) {
//     let filteredStudents = datas.filter(m => m.name.startsWith(letter)); 
//     return filteredStudents;
// }

// let studentsWithFirstLetter = getStudentsWithFirstLetter(students, "F");
// studentsWithFirstLetter.forEach(element => {
//     console.log(element.name);
// });

///////////////////////////////////////

// function getStudentNameArray(datas) {
//     let studentNames = datas.map(m => m.name);
//     return studentNames;
// }

// let studentNames = getStudentNameArray(students);
// console.log(studentNames);

//////////////////////////////////////

// function getCountofYoungStudents(datas, ageLimit) {
//     let count = 0;
//     datas.forEach(m => {
//         if (m.age < ageLimit) {
//             count++;
//         }
//     });
//     return count;
// }

// let countOfYoungStudents = getCountofYoungStudents(students, 20);
// console.log(countOfYoungStudents);

////////////////////////////////////

// function getStudentsByFaculty(datas, faculty) {
//     let filteredStudents = datas.filter(m => m.faculty === faculty); 
//     return filteredStudents;
// }

// let studentsInFaculty = getStudentsByFaculty(students, "Computer Science");
// studentsInFaculty.forEach(element => {
//     console.log(element.name);
// });

///////////////////////////////

// function getStudentWithHighestGPA(datas) {
//     let highestGPAStudent = datas.reduce((prev, current) => (prev.gpa > current.gpa) ? prev : current);
//     return highestGPAStudent;
// }

// console.log(getStudentWithHighestGPA(students));

/////////////////////////////////

// function getSortedStudentsByAGE(datas) {
//     let sortedDatas = datas.sort((a, b) => a.age - b.age);
//     return sortedDatas;
// }   

// let sortedStudentsByAGE = getSortedStudentsByAGE(students);
// sortedStudentsByAGE.forEach(element => {
//     console.log(element.name + " - " + element.age);
// });

///////////////////////////////

// function getImprovedGPAStudents(datas, improvement) {
//     let improvedGPAStudents = datas.map(m => {
//         return {
//             ...m,
//             gpa: Math.min(m.gpa + improvement, 100)
//         };
//     });
//     return improvedGPAStudents;
// }

// let improvedGPAStudents = getImprovedGPAStudents(students, 5);
// improvedGPAStudents.forEach(element => {
//     console.log(element.name + " - " + element.gpa);
// });
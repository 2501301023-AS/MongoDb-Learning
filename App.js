// require("dotenv").config();
// const connectDb=require("./config/db");
// const Student=require("./models/Students");
// // connectDb
// async function main() {
//     await connectDb();
//     // const Student=new Student({
//     //     name:"Sachin",
//     // age:"18",
//     // course:"Mern Stack",
//     // Address:"Delhi Ncr",
//     // phoneNumber:"56846465651"
//     // })
// // await Student.create({

// //         name:"Sachin",
// //     age:"18",
// //     course:"Mern Stack",
// //     Address:"Delhi Ncr",
// //     phoneNumber:"56846465651"

// // })
// // await Student.insertOne({
// //       name:"Pardeep",
// //     age:"28",
// //     course:"Mern Stack",
// //     Address:"Haryana",
// //     phoneNumber:"7545465651"
// // })

// // await Student.insertMany([
// //     {name:"Jatin",age:67,course:"Mongo Db",Address:"Bhiar",phoneNumber:"484455204"},
// //     {name:"ER Sadu",age:62,course:"Js",Address:"Up",phoneNumber:"484955206"},
// //     {name:"Jevan",age:27,course:"Css",Address:"Gujrat",phoneNumber:"484957204"},
// //     {name:"Jk malik",age:17,course:"Html",Address:"Cheenai",phoneNumber:"784955204"},
// //     {name:"Ram",age:57,course:"Cyber",Address:"Uk",phoneNumber:"984955204"},
// //     {name:"Shyam",age:27,course:"Ai",Address:"Jk",phoneNumber:"454955204"},
// // ])
// // const TotalPeople=await Student.find({course:"Ai"}).select("name age");
// // const TotalPeople=await Student.find({
// //     age:{
// //         $gt:30
// //         // $lt:12
// //         // $gte:30
// //     }
// // });

// console.log(TotalPeople);
// //     // await Student.save();
//     console.log("Student Inserted Successfully");
// }
// main();


require("dotenv").config();
const connectDb=require("./config/db");
const People=require("./models/People");
async function main() {
    await connectDb();
    await People.insertMany([

  {
    name: "Ram",
    age: 22,
    course: "MERN",
    marks: 91,
    city: "Kanpur",
    gender: "Male",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    isPlaced: true,
    salary: 800000
  },
  {
    name: "Shyam",
    age: 21,
    course: "React",
    marks: 85,
    city: "Lucknow",
    gender: "Male",
    skills: ["React", "Redux", "Tailwind"],
    isPlaced: false,
    salary: 0
  },
  {
    name: "Mohan",
    age: 24,
    course: "Node",
    marks: 74,
    city: "Delhi",
    gender: "Male",
    skills: ["Node", "Express", "MongoDB"],
    isPlaced: true,
    salary: 900000
  },
  {
    name: "Sita",
    age: 20,
    course: "Java",
    marks: 96,
    city: "Noida",
    gender: "Female",
    skills: ["Java", "Spring Boot"],
    isPlaced: true,
    salary: 1000000
  },
  {
    name: "Gita",
    age: 23,
    course: "Python",
    marks: 88,
    city: "Kanpur",
    gender: "Female",
    skills: ["Python", "Django"],
    isPlaced: false,
    salary: 0
  },
  {
    name: "Rohit",
    age: 25,
    course: "MERN",
    marks: 67,
    city: "Delhi",
    gender: "Male",
    skills: ["React", "Node", "MongoDB"],
    isPlaced: true,
    salary: 750000
  },
  {
    name: "Priya",
    age: 22,
    course: "React",
    marks: 79,
    city: "Jaipur",
    gender: "Female",
    skills: ["React", "Tailwind"],
    isPlaced: false,
    salary: 0
  },
  {
    name: "Amit",
    age: 19,
    course: "Node",
    marks: 62,
    city: "Kanpur",
    gender: "Male",
    skills: ["Express", "MongoDB"],
    isPlaced: false,
    salary: 0
  },
  {
    name: "Neha",
    age: 21,
    course: "Python",
    marks: 83,
    city: "Delhi",
    gender: "Female",
    skills: ["Python", "Flask"],
    isPlaced: true,
    salary: 850000
  },
  {
    name: "Karan",
    age: 26,
    course: "MERN",
    marks: 94,
    city: "Mumbai",
    gender: "Male",
    skills: ["React", "Node", "MongoDB", "Docker"],
    isPlaced: true,
    salary: 1200000
  }



    ])
// const q2 = await People.find({ course: "MERN" });
// console.log("Q2 Result:", q2);
// const q3 = await People.find({ gender: "Female" });
//     console.log("Q3:", q3);
// const q4 = await People.find({ isPlaced: true });
//     console.log("Q4:", q4);
// 5. Retrieve all Peoples from Kanpur.
    // const q5 = await People.find({ city: "Kanpur" });
    // console.log("Q5:", q5);

    // 6. Retrieve Peoples whose age is exactly 22.
    // const q6 = await People.find({ age: 22 });
    // console.log("Q6:", q6);

    // 7. Retrieve Peoples whose salary is 0.
    // const q7 = await People.find({ salary: 0 });
    // console.log("Q7:", q7);

    // 8. Retrieve Peoples who scored 91 marks.
    // const q8 = await People.find({ marks: 91 });
    // console.log("Q8:", q8);

    // 9. Retrieve all Peoples enrolled in the React course.
    // const q9 = await People.find({ course: "React" });
    // console.log("Q9:", q9);

    // 10. Retrieve all male Peoples.
    // const q10 = await People.find({ gender: "Male" });
    // console.log("Q10:", q10);


   

    // 11. Retrieve Peoples whose age is greater than 22.
    // const q11 = await People.find({ age: { $gt: 22 } });
    // console.log("Q11:", q11);

    // 12. Retrieve Peoples whose age is less than 22.
    // const q12 = await People.find({ age: { $lt: 22 } });
    // console.log("Q12:", q12);

    // 13. Retrieve Peoples whose marks are greater than or equal to 80.
    // const q13 = await People.find({ marks: { $gte: 80 } });
    // console.log("Q13:", q13);

    // 14. Retrieve Peoples whose marks are less than 70.
    // const q14 = await People.find({ marks: { $lt: 70 } });
    // console.log("Q14:", q14);

    // 15. Retrieve Peoples whose salary is greater than 8,00,000.
    // const q15 = await People.find({ salary: { $gt: 800000 } });
    // console.log("Q15:", q15);

    // 16. Retrieve Peoples whose age is between 20 and 24.
    // const q16 = await People.find({ age: { $gte: 20, $lte: 24 } });
    // console.log("Q16:", q16);

    // 17. Retrieve Peoples whose marks are between 75 and 90.
    // const q17 = await People.find({ marks: { $gte: 75, $lte: 90 } });
    // console.log("Q17:", q17);

    // 18. Retrieve Peoples whose salary is between 7,00,000 and 10,00,000.
    // const q18 = await People.find({ salary: { $gte: 700000, $lte: 1000000 } });
    // console.log("Q18:", q18);

    // 19. Retrieve Peoples whose course is either React or Node.
    // const q19 = await People.find({ course: { $in: ["React", "Node"] } });
    // console.log("Q19:", q19);

    // 20. Retrieve Peoples who belong to either Delhi or Kanpur.
    // const q20 = await People.find({ city: { $in: ["Delhi", "Kanpur"] } });
    // console.log("Q20:", q20);


  

    // 21. Return only the name field.
    // const q21 = await People.find({}, { name: 1, _id: 0 });
    // console.log("Q21:", q21);

    // 22. Return only name and marks.
    // const q22 = await People.find({}, { name: 1, marks: 1, _id: 0 });
    // console.log("Q22:", q22);

    // 23. Exclude the salary field.
    // const q23 = await People.find({}, { salary: 0 });
    // console.log("Q23:", q23);

    // 24. Exclude the marks field.
    // const q24 = await People.find({}, { marks: 0 });
    // console.log("Q24:", q24);

    // 25. Exclude the gender field.
    // const q25 = await People.find({}, { gender: 0 });
    // console.log("Q25:", q25);

    // 26. Return only name and skills.
    // const q26 = await People.find({}, { name: 1, skills: 1, _id: 0 });
    // console.log("Q26:", q26);

    // 27. Exclude the _id field.
    // const q27 = await People.find({}, { _id: 0 });
    // console.log("Q27:", q27);

    // 28. Return only course and city.
    // const q28 = await People.find({}, { course: 1, city: 1, _id: 0 });
    // console.log("Q28:", q28);

    // 29. Return only the salary field.
    // const q29 = await People.find({}, { salary: 1, _id: 0 });
    // console.log("Q29:", q29);

    // 30. Return only age and city.
    // const q30 = await People.find({}, { age: 1, city: 1, _id: 0 });
    // console.log("Q30:", q30);

       console.log("People Inserted Successfully");
       
}
main();
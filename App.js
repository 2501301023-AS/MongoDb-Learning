require("dotenv").config();
const connectDb=require("./config/db");
const Student=require("./models/Students");
// connectDb
async function main() {
    await connectDb();
    // const Student=new Student({
    //     name:"Sachin",
    // age:"18",
    // course:"Mern Stack",
    // Address:"Delhi Ncr",
    // phoneNumber:"56846465651"
    // })
// await Student.create({

//         name:"Sachin",
//     age:"18",
//     course:"Mern Stack",
//     Address:"Delhi Ncr",
//     phoneNumber:"56846465651"

// })
// await Student.insertOne({
//       name:"Pardeep",
//     age:"28",
//     course:"Mern Stack",
//     Address:"Haryana",
//     phoneNumber:"7545465651"
// })

// await Student.insertMany([
//     {name:"Jatin",age:67,course:"Mongo Db",Address:"Bhiar",phoneNumber:"484455204"},
//     {name:"ER Sadu",age:62,course:"Js",Address:"Up",phoneNumber:"484955206"},
//     {name:"Jevan",age:27,course:"Css",Address:"Gujrat",phoneNumber:"484957204"},
//     {name:"Jk malik",age:17,course:"Html",Address:"Cheenai",phoneNumber:"784955204"},
//     {name:"Ram",age:57,course:"Cyber",Address:"Uk",phoneNumber:"984955204"},
//     {name:"Shyam",age:27,course:"Ai",Address:"Jk",phoneNumber:"454955204"},
// ])
// const TotalPeople=await Student.find({course:"Ai"}).select("name age");
// const TotalPeople=await Student.find({
//     age:{
//         $gt:30
//         // $lt:12
//         // $gte:30
//     }
// });






// await Student.updateOne(
//   {name:"Jatin"},
//   {$set:{
//     age:25,
//     Address:"panipat",
//     phoneNumber:"45465465",
// course:"Java Full Stack"

//   }}
// )


// await Student.updateOne(
//   {name:"Jatin"},
//   {$inc:{
//     age:5
//   }}
// )




// await Student.updateMany(
//   {Address:"Up"},
//   {
//     $inc:{
//       age:10
//     }
//   }
// )

// findOneAndUpdate:->

//  const result=await Student.findOneAndUpdate(
//   {name:"Jatin"},
//   {$set:{
    
// course:"Paython Full Stack"

//   }},
//   {
//     new:true//if we did not write new keyword it give one previous value.
//   }
// )
// console.log(result);

// findById:->

//  const result=await Student.findByIdAndUpdate(
//   "6a4ded8c56fe25af584cc4fc",
//   {$set:{
    
// course:"Jatin Full Stack"

//   }},
//   {
//     new:true
//   }
// )
// console.log(result);

// await Student.insertOne({
//       name:"Shri",
//     age:"58",
//     course:"Mern full Stack",
//     Address:"Kerla",
//     phoneNumber:"7545748651"
// })

// await Student.findOneAndUpdate(
//   {name:"Shri"},
//   {$set:{
//     age:67
//   }},
//   {
//     runValidators:true
//   }
// )

// await Student.findOneAndUpdate(
//   {name:"XyZ"},
//   {$set:{
//     course:"ai full stack"
//   }},

// )

// upserted:->first insert and then update
//  await Student.updateOne(
//   {name:"Xyz"},
//   {$set:{
//     age:26
//   }},
//  { upsert:true}
// )



// await Student.insertMany(
//   [
// {
// name:"Ram",age:22,city:"Delhi",skills:["HTML","CSS"],wishlist:["iPhone","MacBook"],cart:[{product:"Laptop",qty:1}],likedPosts:["post1","post5"]
// },
// {
// name:"Shyam",age:25,city:"Noida",skills:["JavaScript","React"],wishlist:["AirPods"],cart:[{product:"Keyboard",qty:2}],likedPosts:["post2","post8"]
// },
// {
// name:"Amit",age:28,city:"Lucknow",skills:["Node.js","MongoDB"],wishlist:["Samsung S24"],cart:[{product:"Monitor",qty:1}],likedPosts:["post3"]
// },
// {
// name:"Rahul",age:24,city:"Kanpur",skills:["React","Express"],wishlist:["iPad"],cart:[{product:"Mouse",qty:3}],likedPosts:["post1","post6"]
// },
// {
// name:"Neha",age:23,city:"Jaipur",skills:["HTML","Bootstrap"],wishlist:["Kindle"],cart:[{product:"Chair",qty:1}],likedPosts:["post4"]
// },
// {
// name:"Priya",age:27,city:"Pune",skills:["CSS","Tailwind"],wishlist:["MacBook"],cart:[{product:"Desk",qty:1}],likedPosts:["post2","post9"]
// },
// {
// name:"Ankit",age:30,city:"Delhi",skills:["React","Node.js"],wishlist:["PS5"],cart:[{product:"Gamepad",qty:2}],likedPosts:["post7"]
// },
// {
// name:"Riya",age:21,city:"Mumbai",skills:["JavaScript","MongoDB"],wishlist:["iPhone"],cart:[{product:"Speaker",qty:1}],likedPosts:["post10"]
// },
// {
// name:"Vikas",age:29,city:"Agra",skills:["Express","Node.js"],wishlist:["Camera"],cart:[{product:"Tripod",qty:1}],likedPosts:["post3","post8"]
// },
// {
// name:"Pooja",age:26,city:"Delhi",skills:["React","Tailwind"],wishlist:["Apple Watch"],cart:[{product:"Watch Strap",qty:2}],likedPosts:["post2"]
// },
// {
// name:"Sachin",age:32,city:"Noida",skills:["MongoDB","Express"],wishlist:["Laptop"],cart:[{product:"SSD",qty:1}],likedPosts:["post4"]
// },
// {
// name:"Rohit",age:23,city:"Indore",skills:["HTML","CSS","JavaScript"],wishlist:["Drone"],cart:[{product:"Bag",qty:2}],likedPosts:["post5"]
// },
// {
// name:"Karan",age:31,city:"Delhi",skills:["React","Redux"],wishlist:["iPhone"],cart:[{product:"Headphones",qty:1}],likedPosts:["post1"]
// },
// {
// name:"Meena",age:28,city:"Jaipur",skills:["Node.js"],wishlist:["Cycle"],cart:[{product:"Helmet",qty:1}],likedPosts:["post8"]
// },
// {
// name:"Aisha",age:22,city:"Hyderabad",skills:["CSS","Tailwind"],wishlist:["Mac Mini"],cart:[{product:"Keyboard",qty:1}],likedPosts:["post6"]
// },
// {
// name:"Varun",age:27,city:"Delhi",skills:["MongoDB","React"],wishlist:["Xbox"],cart:[{product:"Controller",qty:2}],likedPosts:["post9"]
// },
// {
// name:"Nitin",age:35,city:"Lucknow",skills:["Express","Node.js"],wishlist:["Canon Camera"],cart:[{product:"Lens",qty:1}],likedPosts:["post2"]
// },
// {
// name:"Komal",age:24,city:"Surat",skills:["React","HTML"],wishlist:["iPad"],cart:[{product:"Pen",qty:2}],likedPosts:["post10"]
// },
// {
// name:"Deepak",age:29,city:"Bhopal",skills:["MongoDB","Node.js"],wishlist:["MacBook"],cart:[{product:"Router",qty:1}],likedPosts:["post7"]
// },
// {
// name:"Sneha",age:20,city:"Delhi",skills:["HTML","CSS"],wishlist:["AirPods"],cart:[{product:"Phone Cover",qty:3}],likedPosts:["post4"]
// },
// {
// name:"Arjun",age:26,city:"Kanpur",skills:["React","Express"],wishlist:["PlayStation"],cart:[{product:"TV",qty:1}],likedPosts:["post5"]
// },
// {
// name:"Tina",age:25,city:"Mumbai",skills:["Bootstrap","CSS"],wishlist:["MacBook"],cart:[{product:"Lamp",qty:2}],likedPosts:["post3"]
// },
// {
// name:"Yash",age:30,city:"Delhi",skills:["React","MongoDB"],wishlist:["iPhone"],cart:[{product:"Laptop",qty:1}],likedPosts:["post6"]
// },
// {
// name:"Divya",age:27,city:"Noida",skills:["Node.js","Express"],wishlist:["iPad"],cart:[{product:"Mouse",qty:2}],likedPosts:["post2"]
// },
// {
// name:"Harsh",age:24,city:"Agra",skills:["JavaScript","React"],wishlist:["Kindle"],cart:[{product:"Book",qty:5}],likedPosts:["post9"]
// },
// {
// name:"Simran",age:23,city:"Delhi",skills:["Tailwind","React"],wishlist:["Apple Watch"],cart:[{product:"Charger",qty:1}],likedPosts:["post1"]
// },
// {
// name:"Mohit",age:33,city:"Pune",skills:["MongoDB"],wishlist:["Gaming Laptop"],cart:[{product:"Cooling Pad",qty:1}],likedPosts:["post8"]
// },
// {
// name:"Payal",age:28,city:"Delhi",skills:["HTML","CSS","React"],wishlist:["iPhone"],cart:[{product:"Keyboard",qty:1}],likedPosts:["post7"]
// },
// {
// name:"Gaurav",age:26,city:"Jaipur",skills:["Express","Node.js"],wishlist:["Cycle"],cart:[{product:"Bottle",qty:2}],likedPosts:["post3"]
// },
// {
// name:"Muskan",age:21,city:"Lucknow",skills:["MongoDB","React"],wishlist:["MacBook"],cart:[{product:"USB Hub",qty:1}],likedPosts:["post5"]
// },
// {
// name:"Rakesh",age:29,city:"Delhi",skills:["JavaScript"],wishlist:["Samsung Fold"],cart:[{product:"Power Bank",qty:2}],likedPosts:["post2"]
// },
// {
// name:"Sonia",age:24,city:"Noida",skills:["HTML","Tailwind"],wishlist:["iPhone"],cart:[{product:"Stand",qty:1}],likedPosts:["post9"]
// },
// {
// name:"Aditya",age:31,city:"Indore",skills:["React","Redux"],wishlist:["Mac Studio"],cart:[{product:"Monitor",qty:2}],likedPosts:["post10"]
// },
// {
// name:"Isha",age:22,city:"Delhi",skills:["CSS","Bootstrap"],wishlist:["Camera"],cart:[{product:"Tripod",qty:1}],likedPosts:["post1"]
// },
// {
// name:"Tarun",age:27,city:"Kanpur",skills:["Node.js","MongoDB"],wishlist:["Laptop"],cart:[{product:"SSD",qty:2}],likedPosts:["post4"]
// },
// {
// name:"Khushi",age:20,city:"Delhi",skills:["React"],wishlist:["AirPods"],cart:[{product:"Phone",qty:1}],likedPosts:["post6"]
// },
// {
// name:"Abhishek",age:34,city:"Hyderabad",skills:["Express","React"],wishlist:["Drone"],cart:[{product:"Battery",qty:3}],likedPosts:["post8"]
// },
// {
// name:"Nisha",age:25,city:"Surat",skills:["HTML","JavaScript"],wishlist:["MacBook"],cart:[{product:"Mouse",qty:1}],likedPosts:["post5"]
// },
// {
// name:"Lokesh",age:28,city:"Delhi",skills:["MongoDB","Express"],wishlist:["Apple Watch"],cart:[{product:"Cable",qty:4}],likedPosts:["post3"]
// },
// {
// name:"Anjali",age:23,city:"Pune",skills:["React","Tailwind"],wishlist:["iPhone"],cart:[{product:"Earbuds",qty:2}],likedPosts:["post7"]
// },
// {
// name:"Vivek",age:30,city:"Noida",skills:["Node.js","React"],wishlist:["PS5"],cart:[{product:"Game",qty:5}],likedPosts:["post1"]
// },
// {
// name:"Ritu",age:26,city:"Delhi",skills:["HTML","CSS"],wishlist:["Kindle"],cart:[{product:"Book",qty:2}],likedPosts:["post10"]
// },
// {
// name:"Manish",age:29,city:"Lucknow",skills:["React","MongoDB"],wishlist:["MacBook"],cart:[{product:"Router",qty:1}],likedPosts:["post4"]
// },
// {
// name:"Pankaj",age:35,city:"Delhi",skills:["Express","Node.js"],wishlist:["Samsung TV"],cart:[{product:"Remote",qty:2}],likedPosts:["post8"]
// },
// {
// name:"Sakshi",age:22,city:"Jaipur",skills:["Tailwind","React"],wishlist:["iPad"],cart:[{product:"Stylus",qty:1}],likedPosts:["post5"]
// },
// {
// name:"Ashish",age:27,city:"Kanpur",skills:["MongoDB","React"],wishlist:["iPhone"],cart:[{product:"Laptop",qty:1}],likedPosts:["post2"]
// },
// {
// name:"Kriti",age:24,city:"Delhi",skills:["CSS","HTML"],wishlist:["MacBook"],cart:[{product:"Keyboard",qty:2}],likedPosts:["post9"]
// },
// {
// name:"Naveen",age:32,city:"Agra",skills:["Node.js","Express"],wishlist:["Xbox"],cart:[{product:"Controller",qty:1}],likedPosts:["post6"]
// },
// {
// name:"Raman",age:28,city:"Delhi",skills:["React","Redux","MongoDB"],wishlist:["Apple Watch"],cart:[{product:"Watch",qty:1}],likedPosts:["post1","post3"]
// },
// {
// name:"Seema",age:23,city:"Mumbai",skills:["HTML","CSS","JavaScript"],wishlist:["iPhone","AirPods"],cart:[{product:"Speaker",qty:2}],likedPosts:["post4","post10"]
// }
// ]
// )

// console.log("user inserted");


// await Student.updateOne(
//   {name:"Ram"},{
//     $push:{
// skills:"Javascript",
// wishlist:"ipad"
//     }
//   }
// )



// await Student.updateOne(
//   {name:"Ram"},{
//     $addToSet:{
// wishlist:{
//   $each:["ps5","gaming pc","dairy"]
// }
//     }
//   }
// )

// $Pull:->used to remove elemenet from array
// await Student.updateOne(
//   {name:"Ram"},{
//     $pull:{
// wishlist:
//  "dairy"

//     }
//   }
// )

// $Pop:->used to remove last elemenet from array(1)
// await Student.updateOne(
//   {name:"Ram"},{
//     $pop:{
// wishlist:
//  1

//     }
//   }
// )

// $Pop:->used to remove first elemenet from array(-1)
// await Student.updateOne(
//   {name:"Ram"},{
//     $pop:{
// wishlist:
//  -1

//     }
//   }
// )

//  await Student.updateOne(
//   {name:"Ram"},{
//     $unset:{
// city:
//  1}})


//  await Student.updateOne(
//   {name:"Ram"},{
//     $unset:{
// city:
//  -1}})



// await Student.updateMany(
//   {},{
//     $rename:{
//       city:location
//     }
//   })

// await Student.findOneAndUpdate(
//   { 
//     name: "Shyam", 
//     "cart.product": "Keyboard" 
//   },
//   { 
//     $set: { "cart.$.qty": 3 } 
//   },
// );


// 
// const result=await Student.aggregate(
//   [
//     // Stage 1.Find out user whose location is noida?
//     {
//       $match:{
//         city:"Noida"
//       }
//     },
//     // . $project->field ki value ko select krne ke liye
//     {
//       $project:{
//         name:1,
//         age:1,
//         _id:0
//       }
//     },
//     // Stage 3. sort on the basis of any parameter $sort method ->1->Assending order->2->descending
//     {
//       $sort:{
//         age:1
//       }
//     },
//     {
//       //stage 4:->Limit the Users $limit0
//       $limit:3
//     },
//     {
//       // stage5:->$skip
//       $skip:2
//     }
//   ]
// )
// console.log(result);




 const result=await Student.aggregate(
  [
    {
      $limit:10
    },
    {
      $sort:1
    },
    
  ])



console.log("updated suceesfully");





// console.log(TotalPeople);
// //     // await Student.save();
//     console.log("Student Inserted Successfully");
}
main();


// require("dotenv").config();
// const connectDb=require("./config/db");
// const People=require("./models/People");
// async function main() {
//     await connectDb();
//     await People.insertMany([

//   {
//     name: "Ram",
//     age: 22,
//     course: "MERN",
//     marks: 91,
//     city: "Kanpur",
//     gender: "Male",
//     skills: ["HTML", "CSS", "JavaScript", "React"],
//     isPlaced: true,
//     salary: 800000
//   },
//   {
//     name: "Shyam",
//     age: 21,
//     course: "React",
//     marks: 85,
//     city: "Lucknow",
//     gender: "Male",
//     skills: ["React", "Redux", "Tailwind"],
//     isPlaced: false,
//     salary: 0
//   },
//   {
//     name: "Mohan",
//     age: 24,
//     course: "Node",
//     marks: 74,
//     city: "Delhi",
//     gender: "Male",
//     skills: ["Node", "Express", "MongoDB"],
//     isPlaced: true,
//     salary: 900000
//   },
//   {
//     name: "Sita",
//     age: 20,
//     course: "Java",
//     marks: 96,
//     city: "Noida",
//     gender: "Female",
//     skills: ["Java", "Spring Boot"],
//     isPlaced: true,
//     salary: 1000000
//   },
//   {
//     name: "Gita",
//     age: 23,
//     course: "Python",
//     marks: 88,
//     city: "Kanpur",
//     gender: "Female",
//     skills: ["Python", "Django"],
//     isPlaced: false,
//     salary: 0
//   },
//   {
//     name: "Rohit",
//     age: 25,
//     course: "MERN",
//     marks: 67,
//     city: "Delhi",
//     gender: "Male",
//     skills: ["React", "Node", "MongoDB"],
//     isPlaced: true,
//     salary: 750000
//   },
//   {
//     name: "Priya",
//     age: 22,
//     course: "React",
//     marks: 79,
//     city: "Jaipur",
//     gender: "Female",
//     skills: ["React", "Tailwind"],
//     isPlaced: false,
//     salary: 0
//   },
//   {
//     name: "Amit",
//     age: 19,
//     course: "Node",
//     marks: 62,
//     city: "Kanpur",
//     gender: "Male",
//     skills: ["Express", "MongoDB"],
//     isPlaced: false,
//     salary: 0
//   },
//   {
//     name: "Neha",
//     age: 21,
//     course: "Python",
//     marks: 83,
//     city: "Delhi",
//     gender: "Female",
//     skills: ["Python", "Flask"],
//     isPlaced: true,
//     salary: 850000
//   },
//   {
//     name: "Karan",
//     age: 26,
//     course: "MERN",
//     marks: 94,
//     city: "Mumbai",
//     gender: "Male",
//     skills: ["React", "Node", "MongoDB", "Docker"],
//     isPlaced: true,
//     salary: 1200000
//   }



//     ])
// // const q2 = await People.find({ course: "MERN" });
// // console.log("Q2 Result:", q2);
// // const q3 = await People.find({ gender: "Female" });
// //     console.log("Q3:", q3);
// // const q4 = await People.find({ isPlaced: true });
// //     console.log("Q4:", q4);
// // 5. Retrieve all Peoples from Kanpur.
//     // const q5 = await People.find({ city: "Kanpur" });
//     // console.log("Q5:", q5);

//     // 6. Retrieve Peoples whose age is exactly 22.
//     // const q6 = await People.find({ age: 22 });
//     // console.log("Q6:", q6);

//     // 7. Retrieve Peoples whose salary is 0.
//     // const q7 = await People.find({ salary: 0 });
//     // console.log("Q7:", q7);

//     // 8. Retrieve Peoples who scored 91 marks.
//     // const q8 = await People.find({ marks: 91 });
//     // console.log("Q8:", q8);

//     // 9. Retrieve all Peoples enrolled in the React course.
//     // const q9 = await People.find({ course: "React" });
//     // console.log("Q9:", q9);

//     // 10. Retrieve all male Peoples.
//     // const q10 = await People.find({ gender: "Male" });
//     // console.log("Q10:", q10);


   

//     // 11. Retrieve Peoples whose age is greater than 22.
//     // const q11 = await People.find({ age: { $gt: 22 } });
//     // console.log("Q11:", q11);

//     // 12. Retrieve Peoples whose age is less than 22.
//     // const q12 = await People.find({ age: { $lt: 22 } });
//     // console.log("Q12:", q12);

//     // 13. Retrieve Peoples whose marks are greater than or equal to 80.
//     // const q13 = await People.find({ marks: { $gte: 80 } });
//     // console.log("Q13:", q13);

//     // 14. Retrieve Peoples whose marks are less than 70.
//     // const q14 = await People.find({ marks: { $lt: 70 } });
//     // console.log("Q14:", q14);

//     // 15. Retrieve Peoples whose salary is greater than 8,00,000.
//     // const q15 = await People.find({ salary: { $gt: 800000 } });
//     // console.log("Q15:", q15);

//     // 16. Retrieve Peoples whose age is between 20 and 24.
//     // const q16 = await People.find({ age: { $gte: 20, $lte: 24 } });
//     // console.log("Q16:", q16);

//     // 17. Retrieve Peoples whose marks are between 75 and 90.
//     // const q17 = await People.find({ marks: { $gte: 75, $lte: 90 } });
//     // console.log("Q17:", q17);

//     // 18. Retrieve Peoples whose salary is between 7,00,000 and 10,00,000.
//     // const q18 = await People.find({ salary: { $gte: 700000, $lte: 1000000 } });
//     // console.log("Q18:", q18);

//     // 19. Retrieve Peoples whose course is either React or Node.
//     // const q19 = await People.find({ course: { $in: ["React", "Node"] } });
//     // console.log("Q19:", q19);

//     // 20. Retrieve Peoples who belong to either Delhi or Kanpur.
//     // const q20 = await People.find({ city: { $in: ["Delhi", "Kanpur"] } });
//     // console.log("Q20:", q20);


  

//     // 21. Return only the name field.
//     // const q21 = await People.find({}, { name: 1, _id: 0 });
//     // console.log("Q21:", q21);

//     // 22. Return only name and marks.
//     // const q22 = await People.find({}, { name: 1, marks: 1, _id: 0 });
//     // console.log("Q22:", q22);

//     // 23. Exclude the salary field.
//     // const q23 = await People.find({}, { salary: 0 });
//     // console.log("Q23:", q23);

//     // 24. Exclude the marks field.
//     // const q24 = await People.find({}, { marks: 0 });
//     // console.log("Q24:", q24);

//     // 25. Exclude the gender field.
//     // const q25 = await People.find({}, { gender: 0 });
//     // console.log("Q25:", q25);

//     // 26. Return only name and skills.
//     // const q26 = await People.find({}, { name: 1, skills: 1, _id: 0 });
//     // console.log("Q26:", q26);

//     // 27. Exclude the _id field.
//     // const q27 = await People.find({}, { _id: 0 });
//     // console.log("Q27:", q27);

//     // 28. Return only course and city.
//     // const q28 = await People.find({}, { course: 1, city: 1, _id: 0 });
//     // console.log("Q28:", q28);

//     // 29. Return only the salary field.
//     // const q29 = await People.find({}, { salary: 1, _id: 0 });
//     // console.log("Q29:", q29);

//     // 30. Return only age and city.
//     // const q30 = await People.find({}, { age: 1, city: 1, _id: 0 });
//     // console.log("Q30:", q30);

//        console.log("People Inserted Successfully");
       
// }
// main();
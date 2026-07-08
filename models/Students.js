const mongoose =require("mongoose");
const studentSchema=new mongoose.Schema({
    name:{type:String,required:true},
    age:"Number",
    course:"String",
    Address:{type:String,required:true,enum:["UP","Haryana"]},
    phoneNumber:"Number"
});
const Student=mongoose.model("Student",studentSchema)
module.exports=Student;
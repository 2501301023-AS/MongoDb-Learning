const mongoose =require("mongoose");
const PeopleSchema=new mongoose.Schema({
    name:"String",
    age:"Number",
    course:"String",
    Address:"String",
    phoneNumber:"Number",
    marks:"Number",
    City:"String",
    Gender:"String",
    Skills:"String",
    isPlaced:"String",
    salary:"Number"
});
const People=mongoose.model("People",PeopleSchema)
module.exports=People;
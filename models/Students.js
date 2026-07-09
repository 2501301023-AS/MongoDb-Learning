// const mongoose =require("mongoose");
// const studentSchema=new mongoose.Schema({
//     name:{type:String,required:true},
//     age:{type:Number,required:true,min:18,max:60},
//     course:"String",
//     Address:{type:String,required:true,enum:["UP","Haryana"]},
//     phoneNumber:"Number"
// });
// const Student=mongoose.model("Student",studentSchema)
// module.exports=Student;


const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    product: {
      type: String,
      required: true,
    },
    qty: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false }
);

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      min: 18,
      max: 60,
    },

    city: {
      type: String,
    },

    skills: [
      {
        type: String,
      },
    ],

    wishlist: [
      {
        type: String,
      },
    ],

    cart: [cartSchema],

    likedPosts: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Student", studentSchema);

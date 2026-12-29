const mongoose =require("mongoose");

const userSchema = new mongoose.Schema({
  name:{
    type: String,
    required: true,
  },
  email:{
    type: String,
    required: true,
    unique: true,
  },
  role:{
    type: String,
    enum:["passenger","driver"],
    default:"passenger"
  },
  password: {
    type: String,
    required:true,
  },
  assignedBus:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bus",
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model("User", userSchema);
const mongoose = require("mongoose");

const categorySchema = mongoose.Schema({

    name:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true,
        trim:true
    },
    image: 
  { 
    type: String,
     required: true,
      trim: true
     }
},{
    timestamps:true,
})

module.exports= mongoose.model('Category',categorySchema);
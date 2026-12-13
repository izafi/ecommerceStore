const mongoose = require("mongoose");
const category = require("./category");

const subCategorySchema = mongoose.Schema({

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
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Category",
        required:true
    }
},
{
    timestamp:true,
}
)

module.exports= mongoose.model('SubCategory',subCategorySchema);
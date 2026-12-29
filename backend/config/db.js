const mongoose=require('mongoose');

const connnectDB=async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb Connected Successfully");
    }
    catch(error){
        console.log(error);
        process.exit(1);
    }
};
module.exports =connnectDB;
const jwt=require("jsonwebtoken");
const User=require("../models/Users");

const auth=async (req,res,next)=>{
    try{
        const token=req.headers.authorization?.split(" ")[1];
        const {userid}=jwt.verify(token,process.env.JWT_SECRET);
        req.user=await User.findById(userid);
        if(!req.user) throw new Error();
        next();
    }
    catch{
        res.status(400).json({message:"Please Login First"});
    }
};

const driverOnly=(req,res,next)=> req.user.role==="driver"?next():res.status(403).json({message:"Only Drivers allowed"});
module.exports={auth,driverOnly};
import express from "express";
import {config} from "dotenv";
import cors from "cors";
import {sendEmail} from "./utils/sendemail.js";

const app = express();
const router = express.Router();

config({path : "./config.env"})

app.use(cors({
    origin:[process.env.FRONTEND_URL],
    methods:["POST"],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({extended: true}));

router.post("/send/mail",async (req , res , next)=>{
    const {name , email , message} = req.body;
    if(!name || !email || !message){
        return next(res.status(400).json({
            success:false,
            message:"Please Provide all details"
        }))
    }
    try {
        await sendEmail({
            email:"21smverma18058@gmail.com",
            subject: "GYM WEBSITE EMAIL",
            message,
            userEmail:email,
        });
        res.status(200).json({
            success: true,
            message:"Message sent Succesfully"
        })
    }catch(error){
           res.status(500).json({
            success:false,
            message:"Internal server Error"
           })
    }
    
}) 

app.use(router)
app.listen(process.env.PORT, ()=>{
    console.log(`Server listening at port ${process.env.PORT}`)
})
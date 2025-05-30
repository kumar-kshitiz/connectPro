import express, {Request,Response,Application} from 'express';
import chalk from 'chalk';
import cors from 'cors';
import mongoose from 'mongoose';
import {User,IUser} from '../models/user';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

mongoose.connect('mongodb://127.0.0.1:27017/ntkcnct')   
  .then(() => console.log('Database connected!'));

const app: Application = express();
app.use(express.json()); // for JSON payloads
app.use(express.urlencoded({ extended: true })); // for form submissions

app.use(cors({
    origin: ["http://localhost:8080"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
  
app.get('/', async(req,res)=>{
    res.json({message:"Working"});
    console.log("It is working");
});

app.post('/auth/signin', async(req,res)=>{
    const { email, password } = req.body;
    if (!email || !password){
        return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({ message: "Invalid Credentials!" });
    }

    const isMatch = await bcrypt.compare(password,user.password);

    if(!isMatch){
        return res.status(400).json({ message: "Invalid Credentials!" });
    }

    const token = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
    );

    res.status(200).json({ token, message: "Login successful" });
  
});

app.post('/auth/signup', async(req: Request, res: Response) => {

    try {
        const {firstName, lastName, email, password, confirmPassword} = req.body;
        if(!firstName || !lastName || !email || !password || !confirmPassword){
            return res.status(400).json({message: "All fields are required!"});
        }
        const existinguser = await User.findOne({email});
        if(existinguser){
            return res.status(400).json({message: "Email already exists!"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ firstName,lastName, email, password:hashedPassword });   
        const savedUser = await newUser.save();
        return res.status(201).json({ message: 'User registered successfully' });
    }
    catch(err){
        console.log(err);
        return res.status(500).json({ message: 'Server error' });
    }
});

app.listen(3001,()=>{
    console.log(chalk.green("Server is running on port 3001"));
}); 
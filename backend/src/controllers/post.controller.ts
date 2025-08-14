import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { Post } from '../models/post.model'; // This should be your DB model, not an array
import cloudinary from '../config/cloudinary';
import dotenv from 'dotenv';
import multer from 'multer';

const storage = multer.memoryStorage();


dotenv.config();

export const createPost = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.token;    
    // let token = tokenObj.token;
    // console.log(token);
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string };
    const userId = decoded.userId;
    // console.log(userId);
    const { contentText, mediaUrls, mediaTypes } = req.body;
    if (!contentText && (!mediaUrls || mediaUrls.length === 0)) {
      return res.status(400).json({ error: 'Post must have content or media.' });
    }
    // upload file using multer:
    // console.log(mediaUrls,mediaTypes);

    const newPost = await Post.create({
      userId,            // Link post to the logged-in user
      contentText,
      mediaUrls,
      mediaTypes,
      createdAt: new Date(),
    });

    res.status(201).json({
      message: 'Post created successfully.',
      post: newPost,
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

export const getAllPosts = async (req:Request, res:Response) => {
    try{
        const token = req.cookies.token;
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string };
        const userId = decoded.userId;
        // console.log(userId);
        // const posts = await Post.find({userId:userId});
        const posts = await Post.find({userId:userId}).populate('userId','firstName lastName');
        // console.log(posts); 
        res.status(200).json(posts);
        
    }
    catch(e){
        console.log(e);
    }
};
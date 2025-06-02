import express  from 'express';
import { createPost, getAllPosts } from '../controllers/post.controller';

const router = express.Router();
// POST /post
router.post('/feed', createPost);
router.get('/feed', getAllPosts);

export default router;
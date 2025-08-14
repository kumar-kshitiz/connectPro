import { Schema, model, Document, Types } from 'mongoose';
export interface IPost extends Document {
  userId: Types.ObjectId;
  contentText: string;
  mediaUrls?: string[];
  // documentUrls?: string[];
  // tags?: string[];
  // visibility: 'public' | 'connections' | 'private';
  // location?: string;
  mediaTypes: ('text' | 'media' | 'job' | 'article' | 'image' | 'video')[];
  createdAt: Date;
  updatedAt: Date;
  // likesCount: number;
  // commentsCount: number;
  // sharesCount: number;
  // isEdited: boolean;
}

const PostSchema = new Schema<IPost>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    contentText: { type: String, required: true },
    mediaUrls: { type: [String], default: [] },
    // documentUrls: { type: [String], default: [] },
    // tags: { type: [String], default: [] },
    // visibility: {
    //   type: String,
    //   enum: ['public', 'connections', 'private'],
    //   default: 'connections',
    // },
    // location: { type: String },
    mediaTypes: {
      type: [String],
      enum: ['text', 'media', 'job', 'article' , 'image', 'video'],
      required: true,
    },  
    // likesCount: { type: Number, default: 0 },
    // commentsCount: { type: Number, default: 0 },
    // sharesCount: { type: Number, default: 0 },
    // isEdited: { type: Boolean, default: false },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

export const Post = model<IPost>('Post', PostSchema);
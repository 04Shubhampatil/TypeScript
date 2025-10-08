import  { model, Schema } from "mongoose";

export interface IBook {
  title: string;
  author: string;
  publishedYear: number;
  description:string;
}

const bookSchema = new Schema<IBook>({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  author: {
    type: String,
    required: true,
    trim: true,
  },
  publishedYear: {
    type: Number,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
});

const Book = model<IBook>("Book", bookSchema);

export { Book };

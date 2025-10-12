import  { model, Schema } from "mongoose";

export interface IBook {
  title: string;
  author: string;
  publishedYear: number;
  description:string;
  posterUrl?: string;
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
  posterUrl: {
    type: String,
    default: "https://res-console.cloudinary.com/shubhampatil/thumbnails/v1/image/upload/v1760075960/Q2hhdEdQVF9JbWFnZV9PY3RfMTBfMjAyNV8xMV8yOF81M19BTV9ka3FlYmY=/drilldown",
    trim: true,
  },
});

const Book = model<IBook>("Book", bookSchema);

export { Book };

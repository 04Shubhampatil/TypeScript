import mongoose, { model, Schema } from "mongoose";

export interface Iuser {
  userName: string;
  email: string;
  phone: string;
  password: string;
  booksAdded?: string[];
  role: string;
}

const userSchema = new Schema<Iuser>({
  userName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
  },

  role: {
    type: String,
    enum: ["user", "admin"],
    required: true,
  },
});
booksAdded: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
  },
];
const User = model<Iuser>("user", userSchema);

export default User;

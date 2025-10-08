import User from "../models/user.ts";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

interface Iresponce {
  success: boolean;
  message: string;
  data?: any;
}

const registerUser = async (req: Request, res: Response) => {
  const { userName, email, phone, password, role } = req.body;
  try {
    if (!userName || !email || !phone || !password || !role) {
      return res.status(401).json({
        success: false,
        message: "All field required",
      } as Iresponce);
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(401).json({
        success: false,
        message: "user alredy register",
      } as Iresponce);
    }
    const hasPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      userName,
      email,
      phone,
      password: hasPassword,
      role,
    });

    return res.status(200).json({
      success: true,
      message: "user register successfully",
      data: { user: newUser },
    } as Iresponce);
  } catch (error: any) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: "internal server error",
    } as Iresponce);
  }
};

const login = async (req: Request, res: Response) => {
  try {
    const { email, userName, password } = req.body;

    if ((!email && !userName) || !password) {
      return res.status(401).json({
        success: false,
        message: "username and password required",
      } as Iresponce);
    }
    const user = await User.findOne({
      $or: [{ email }, { userName }],
    });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "user not found",
      } as Iresponce);
    }
    const isPassword = await bcrypt.compare(password, user.password);
    if (!isPassword) {
      return res.status(401).json({
        success: false,
        message: "incorrect password",
      } as Iresponce);
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "", {
      expiresIn: "4h",
    });

    const newUser = {
      id: user._id,
      userName: user.userName,
      email: user.email,
    };
    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      })
      .json({
        success: true,
        message: "user loin",
        data: { user: newUser },
      } as Iresponce);
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
      data: null,
    } as Iresponce);
  }
};

export { registerUser, login };

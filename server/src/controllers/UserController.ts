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
    const { email, userName, password, role } = req.body;

    if ((!email && !userName) || !password || !role) {
      return res.status(401).json({
        success: false,
        message: "username,password and role required",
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
        if (role !== user.role) {
            return res.status(400).json({
                message: "Account doesn't exit with current  role",
                success: false
            });
        }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "", {
      expiresIn: "4h",
    });

    const userData = {
      _id: user._id,
      userName: user.userName,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };

    
    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      })
      .json({
        success: true,
        message: `welcom back ${user.userName}`,
        data: userData,
      } as Iresponce);
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
      data: null,
    } as Iresponce);
  }
};

const updateUser = async (req: Request, res: Response) => {
  try {
    const { userName, email, phone, role } = req.body;

    const userId = (req as any).user?.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      } as Iresponce);
    }

    if (userName) user.userName = userName;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (role) user.role = role;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
    } as Iresponce);
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    } as Iresponce);
  }
};
export { registerUser, login, updateUser };

import { Book } from "../models/Book.ts";
import type { Request, Response } from "express";

interface IResponse {
  success: boolean;
  message: string;
  data?: any;
}

const getBook = async (req: Request, res: Response) => {
  try {
    const books = await Book.find();
    if (!books) {
      return res.status(401).json({
        success: false,
        message: "no books here",
      } as IResponse);
    }
    return res.status(200).json({
      success: true,
      message: "All Books Fetch",
      data: books,
    } as IResponse);
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "internal server error" } as IResponse);
  }
};

const getSearch = async (req: Request, res: Response) => {
  try {
    const { q } = req.query || "";
    const books = await Book.find({ title: { $regex: q, $options: "i" } }).sort(
      { createdAt: -1 }
    );
    if (!books) {
      return res.status(401).json({
        success: false,
        message: "no books here",
      } as IResponse);
    }
    return res.status(200).json({
      success: true,
      message: "All Books Fetch",
      data: books,
    } as IResponse);
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "internal server error" } as IResponse);
  }
};

// ADD a new book
const addBook = async (req: Request, res: Response) => {
  try {
    const { title, author, publishedYear, description,posterUrl } = req.body;

    // Basic validation
    if (!title || !author || !publishedYear || !description) {
      return res.status(400).json({
        success: false,
        message:
          "All fields (name, author, publishedYear, description) are required",
      } as IResponse);
    }

    // Create book
    const book = await Book.create({
      title,
      author,
      publishedYear,
      description,
      posterUrl
      
    });

    return res.status(201).json({
      success: true,
      message: "Book added successfully",
      data: book,
    } as IResponse);
  } catch (error: any) {
    console.error("Error adding book:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "internal server error" } as IResponse);
  }
};

const updateBook = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const book = await Book.findByIdAndUpdate(id, req.body, { new: true });

    if (!book) {
      return res.status(401).json({
        success: false,
        message: "no books found",
      } as IResponse);
    }

    return res.status(200).json({
      success: true,
      message: "book updated successfully",
      data: book,
    } as IResponse);
  } catch (error: any) {
    return res
      .status(500)
      .json({ success: false, message: "internal server error" } as IResponse);
  }
};

const deleteBook = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Book.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "book deleted successfully",
    } as IResponse);
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    } as IResponse);
  }
};

export { getBook, addBook, updateBook, deleteBook , getSearch};

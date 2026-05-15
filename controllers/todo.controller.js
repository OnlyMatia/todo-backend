import mongoose from "mongoose";
import todoModel from "../models/todo.model.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const createTodo = asyncHandler(async (req, res) => {
  const { title, description } = req.body;
  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required and cannot be empty",
    });
  }

  const todo = await todoModel.create({
    title,
    description,
  });

  return res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: todo,
  });
});

export const getTodos = asyncHandler(async (req, res) => {
  const { search, sort, page = 1, limit = 10 } = req.query;
  let query = {};

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  let sortOptions = {};
  if (sort === "asc") {
    sortOptions.createdAt = 1;
  } else {
    sortOptions.createdAt = -1;
  }

  const skip = (page - 1) * limit;
  const todos = await todoModel
    .find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(parseInt(limit));
  const totalTodos = await todoModel.countDocuments(query);

  return res.status(200).json({
    success: true,
    message: "Todos retrieved successfully",
    data: todos,
    total: totalTodos,
    page: parseInt(page),
    limit: parseInt(limit),
  });
});

export const getTodoById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid todo id",
    });
  }

  const todo = await todoModel.findById(id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  } else {
    return res.status(200).json({
      success: true,
      message: "Todo retrieved successfully",
      data: todo,
    });
  }
});

export const updateTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid todo id",
    });
  }

  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required and cannot be empty",
    });
  }

  const todo = await todoModel.findByIdAndUpdate(
    id,
    { title, description },
    { new: true, runValidators: true },
  );

  return res.status(200).json({
    success: true,
    message: "Todo updated successfully",
    data: todo,
  });
});

export const toggleTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid todo id",
    });
  }

  const todo = await todoModel.findById(id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  todo.isCompleted = !todo.isCompleted;
  await todo.save();

  return res.status(200).json({
    success: true,
    message: "Todo toggled successfully",
    data: todo,
  });
});

export const deleteTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid todo id",
    });
  }

  const todo = await todoModel.findByIdAndDelete(id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Todo deleted successfully",
    data: todo,
  });
});

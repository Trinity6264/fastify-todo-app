import { FastifyInstance } from "fastify";
import {
  getAllTodosController,
  getTodoByIdController,
  createTodoController,
  updateTodoController,
  deleteTodoController,
} from "../controllers/todo_controllers";
import { validateTodoParams } from "../middlewares/validate_todo_params";

export const todoRoutes = async (fastify: FastifyInstance): Promise<void> => {
  fastify.get("/", getAllTodosController);
  fastify.get("/:id", { preHandler: [validateTodoParams] }, getTodoByIdController);
  fastify.post("/", createTodoController);
  fastify.put("/:id", { preHandler: [validateTodoParams] }, updateTodoController);
  fastify.delete("/:id", { preHandler: [validateTodoParams] }, deleteTodoController);
};

import { FastifyRequest, FastifyReply } from "fastify";
import {
  Todo,
  CreateTodoBody,
  UpdateTodoBody,
  TodoParams,
} from "../../common/interfaces/todo_interfaces";
import { asyncWrapper } from "../../helpers/async_wrapper";
import NotFound from "../../errors/not_found";
import { randomUUID } from "crypto";

const todos: Map<string, Todo> = new Map();

export const getAllTodosController = asyncWrapper(
  async (_request: FastifyRequest, reply: FastifyReply): Promise<void> => {
    const allTodos = Array.from(todos.values());
    reply.status(200).send({ success: true, data: allTodos });
  }
);

export const getTodoByIdController = asyncWrapper<{ Params: TodoParams }>(
  async (request: FastifyRequest<{ Params: TodoParams }>, reply: FastifyReply): Promise<void> => {
    const { id } = request.params;
    const todo = todos.get(id);

    if (!todo) {
      throw new NotFound("Todo not found");
    }

    reply.status(200).send({ success: true, data: todo });
  }
);

export const createTodoController = asyncWrapper<{ Body: CreateTodoBody }>(
  async (request: FastifyRequest<{ Body: CreateTodoBody }>, reply: FastifyReply): Promise<void> => {
    const { title } = request.body;

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      reply
        .status(400)
        .send({ success: false, message: "Title is required and must be a non-empty string" });
      return;
    }

    const now = new Date();
    const todo: Todo = {
      id: randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    todos.set(todo.id, todo);
    reply.status(201).send({ success: true, data: todo });
  }
);

export const updateTodoController = asyncWrapper<{ Params: TodoParams; Body: UpdateTodoBody }>(
  async (request: FastifyRequest<{ Params: TodoParams; Body: UpdateTodoBody }>, reply: FastifyReply): Promise<void> => {
    const { id } = request.params;
    const todo = todos.get(id);

    if (!todo) {
      throw new NotFound("Todo not found");
    }

    const { title, completed } = request.body;

    if (title !== undefined) {
      if (typeof title !== "string" || title.trim().length === 0) {
        reply
          .status(400)
          .send({ success: false, message: "Title must be a non-empty string" });
        return;
      }
      todo.title = title.trim();
    }

    if (completed !== undefined) {
      if (typeof completed !== "boolean") {
        reply
          .status(400)
          .send({ success: false, message: "Completed must be a boolean" });
        return;
      }
      todo.completed = completed;
    }

    todo.updatedAt = new Date();
    todos.set(id, todo);
    reply.status(200).send({ success: true, data: todo });
  }
);

export const deleteTodoController = asyncWrapper<{ Params: TodoParams }>(
  async (request: FastifyRequest<{ Params: TodoParams }>, reply: FastifyReply): Promise<void> => {
    const { id } = request.params;
    const todo = todos.get(id);

    if (!todo) {
      throw new NotFound("Todo not found");
    }

    todos.delete(id);
    reply.status(200).send({ success: true, message: "Todo deleted successfully" });
  }
);

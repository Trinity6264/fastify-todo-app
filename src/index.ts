import Fastify from "fastify";
import { todoRoutes } from "./todo/routes/todo_routes";
import { globalErrorHandler } from "./middlewares/global_error_exception";

const app = Fastify({ logger: true });

app.setErrorHandler(globalErrorHandler);

app.register(todoRoutes, { prefix: "/api/todos" });

const start = async (): Promise<void> => {
  const port = Number(process.env.PORT) || 3000;
  await app.listen({ port, host: "0.0.0.0" });
};

start();

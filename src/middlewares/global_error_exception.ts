import { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import CustomError from "../errors/custom_error";
import NotFound from "../errors/not_found";

export const globalErrorHandler = (
  error: FastifyError | Error,
  request: FastifyRequest,
  reply: FastifyReply
): void => {
  if (error instanceof NotFound) {
    request.log.error(error.message);
    reply.status(404).send({
      success: false,
      message: error.message,
    });
    return;
  }

  if (error instanceof CustomError) {
    request.log.error(error.message);
    reply.status(400).send({
      success: false,
      message: error.message,
    });
    return;
  }

  request.log.error(`Unknown Error: ${JSON.stringify(error)}`);
  reply.status(500).send({
    success: false,
    message: "Internal Server Error",
  });
};

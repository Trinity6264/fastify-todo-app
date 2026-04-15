import { FastifyReply, FastifyRequest, RouteGenericInterface } from "fastify";

type AsyncHandler<T extends RouteGenericInterface = RouteGenericInterface> = (
  request: FastifyRequest<T>,
  reply: FastifyReply
) => Promise<void>;

export const asyncWrapper = <T extends RouteGenericInterface = RouteGenericInterface>(
  fn: AsyncHandler<T>
): AsyncHandler<T> => {
  return async (request: FastifyRequest<T>, reply: FastifyReply) => {
    try {
      await fn(request, reply);
    } catch (error) {
      request.log.error(error);
      throw error;
    }
  };
};

import { FastifyRequest, FastifyReply } from "fastify";
import { TodoParams } from "../../common/interfaces/todo_interfaces";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Fastify preHandler hook that validates the `id` route parameter
 * is a well-formed UUID before any controller processes it.
 *
 * This middleware should be placed as a preHandler on routes that
 * accept a `:id` param to guarantee the controller receives a valid ID.
 */
export const validateTodoParams = async (
    request: FastifyRequest<{ Params: TodoParams }>,
    reply: FastifyReply
): Promise<void> => {
    const { id } = request.params;

    if (!id || !UUID_REGEX.test(id)) {
        reply.status(400).send({
            success: false,
            message: "Invalid todo ID. Must be a valid UUID.",
        });
        return;
    }
};

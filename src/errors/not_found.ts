import CustomError from "./custom_error";

class NotFound extends CustomError {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, NotFound.prototype);
    }
}

export default NotFound;

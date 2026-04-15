class CustomError extends Error {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, CustomError.prototype);
        Error.captureStackTrace(this, this.constructor);
    }
}

export default CustomError;

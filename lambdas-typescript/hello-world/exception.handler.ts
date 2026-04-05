import { APIGatewayProxyResult } from 'aws-lambda';

// Based on https://bobbyhadz.com/blog/aws-lambda-error-handling
export class CustomError extends Error {
    constructor(
        message: string,
        public statusCode: number,
        /**
         * Preserves the original error's stack trace when wrapping.
         * @example throw new CustomError('Downstream failed', 502, { cause: error });
         */
        options?: ErrorOptions
    ) {
        super(message, options);
        this.name = this.constructor.name;
    }
}

// TODO: Could be inlined???
export interface ValidationIssue {
    field: string;
    message: string;
    receivedValue?: unknown; // TODO: Think about removing it. Don't expose inputs.
}

// TODO: Make generic, as optional. Allow the user to pass in whatever information he wants.
export class ValidationError extends Error {
    public statusCode = 400;
    
    constructor(
        public validationIssues: ValidationIssue[]
    ) {
        super('Validation error');
        this.name = this.constructor.name;
    }
}

export const toErrorResponse = (error: unknown): APIGatewayProxyResult => {
    if (error instanceof ValidationError) {
        console.warn("Validation Error Response = ", error);
        return {
            statusCode: error.statusCode,
            body: JSON.stringify({
                message: error.message,
                errors: error.validationIssues,
                details: error.details,
            })
        };
    } else if (error instanceof CustomError) {
        console.error("Custom Error Response = ", error);
        return {
            statusCode: error.statusCode,
            body: JSON.stringify({
                message: error.message,
            })
        };
    } else {
        console.error("Unhandled Error Response = ", error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: 'Internal server error'
            }),
        };
    }
}

/**
 * Example of axios wrapping:
 * @example try {
        response = await axios.post('https://api.example.com/tickets', ticket);
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new CustomError(
                'Ticket service unavailable',
                error.response?.status ?? 502,
                { cause: error }
            );
        }
        throw error; // not an axios error, let the handler deal with it
    }
 */
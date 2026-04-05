import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { CreateTicketRequest } from './create-ticket.request';
import { validate } from './validator';
import { toErrorResponse } from './exception.handler';

/**
 *
 * Event doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html#api-gateway-simple-proxy-for-lambda-input-format
 * @param {Object} event - API Gateway Lambda Proxy Input Format
 *
 * Return doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html
 * @returns {Object} object - API Gateway Lambda Proxy Output Format
 *
 */

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        const body = JSON.parse(event.body ?? '{}');
        
        const request: CreateTicketRequest = validate(body);

        console.log('Valid request:', request);
        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Success' }),
        };

    } catch (error) {
        return toErrorResponse(error);
    }
};

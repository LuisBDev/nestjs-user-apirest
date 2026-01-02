import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionsFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const { status, body } = this.normalizeException(exception);

        response.status(status).json({
            ...body,
            path: request.url,
            method: request.method,
            timestamp: new Date().toISOString(),
        });
    }

    private normalizeException(exception: unknown): {
        status: number;
        body: Record<string, unknown>;
    } {
        if (exception instanceof HttpException) {
            const status = exception.getStatus();
            const response = exception.getResponse();

            let messages: string[];
            if (typeof response === 'string') {
                messages = [response];
            } else {
                const responseObj = response as Record<string, unknown>;
                if (Array.isArray(responseObj.message)) {
                    messages = responseObj.message as string[];
                } else if (typeof responseObj.message === 'string') {
                    messages = [responseObj.message];
                } else {
                    messages = [exception.message ?? 'Unexpected error'];
                }
            }

            return {
                status,
                body: {
                    statusCode: status,
                    message: messages[0],
                    errors: messages,
                },
            };
        }

        this.logger.error(
            'Unexpected error',
            exception instanceof Error ? exception.stack : JSON.stringify(exception),
        );

        return {
            status: HttpStatus.INTERNAL_SERVER_ERROR,
            body: {
                statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
                message: 'Internal server error',
                errors: ['Internal server error'],
            },
        };
    }
}

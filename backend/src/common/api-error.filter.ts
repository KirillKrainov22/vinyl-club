import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import type { Response } from 'express';

function describe(error: unknown): [number, string] {
  if (error instanceof HttpException && error.getStatus() < 500) {
    const body = error.getResponse();
    const detail = typeof body === 'string' ? body : 'message' in body ? body.message : error.message;
    return [error.getStatus(), Array.isArray(detail) ? detail.join('. ') : String(detail)];
  }
  if (error instanceof Error && 'code' in error) {
    switch (error.code) {
      case 'P2002': return [409, 'Лейбл с таким названием уже существует'];
      case 'P2003': return [400, 'Исполнитель или лейбл не найден'];
      case 'P2025': return [404, 'Запись не найдена'];
    }
  }
  return [500, 'Внутренняя ошибка сервера'];
}

@Catch()
export class ApiErrorFilter implements ExceptionFilter {
  catch(error: unknown, host: ArgumentsHost) {
    const [statusCode, message] = describe(error);
    host.switchToHttp().getResponse<Response>().status(statusCode).json({ statusCode, message });
  }
}

import { BadRequestException, createParamDecorator, ExecutionContext, PipeTransform } from '@nestjs/common';
import { maxId } from './fields';

// Read the raw segment before ValidationPipe can coerce "1e2" to 100.
export const RecordId = createParamDecorator((_: unknown, context: ExecutionContext) => {
    const value: string = context.switchToHttp().getRequest().params.id;
    const id = Number(value);
    if (!/^\d+$/.test(value) || id < 1 || id > maxId) {
      throw new BadRequestException('Некорректный id');
    }
    return id;
});

export class PatchPipe implements PipeTransform {
  transform(value: object) {
    if (!Object.values(value).some(field => field !== undefined)) {
      throw new BadRequestException('Укажите хотя бы одно поле для изменения');
    }
    return value;
  }
}

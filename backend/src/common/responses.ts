import { applyDecorators } from '@nestjs/common';
import { ApiParam, ApiProperty, ApiResponse } from '@nestjs/swagger';
import { CreateArtistDto } from '../artists/dto/artists.dto';
import { CreateLabelDto } from '../labels/dto/labels.dto';
import { CreateVinylDto } from '../vinyls/dto/vinyls.dto';
import { maxId } from './fields';

export class ArtistResponse extends CreateArtistDto {
  @ApiProperty({ example: 1 }) id!: number;
  @ApiProperty({ type: String, nullable: true }) declare photo: string | null;
}

export class LabelResponse extends CreateLabelDto {
  @ApiProperty({ example: 1 }) id!: number;
  @ApiProperty({ type: String, nullable: true }) declare logo: string | null;
}

export class VinylResponse extends CreateVinylDto {
  @ApiProperty({ example: 1 }) id!: number;
  @ApiProperty({ type: String, nullable: true }) declare cover: string | null;
  @ApiProperty({ example: '#DC6B35' }) declare vinylColor: string;
  @ApiProperty() artist!: ArtistResponse;
  @ApiProperty() label!: LabelResponse;
}

export class ArtistDetails extends ArtistResponse {
  @ApiProperty({ type: [VinylResponse] }) vinyls!: VinylResponse[];
}

export class LabelDetails extends LabelResponse {
  @ApiProperty({ type: [VinylResponse] }) vinyls!: VinylResponse[];
}

export function Errors(...statuses: number[]) {
  const messages: Record<number, string> = {
    400: 'Некорректные данные запроса',
    404: 'Запись не найдена',
    409: 'Лейбл с таким названием уже существует',
    500: 'Внутренняя ошибка сервера',
  };
  return applyDecorators(...statuses.map(status => ApiResponse({
    status, description: messages[status],
    schema: {
      type: 'object', required: ['statusCode', 'message'],
      properties: { statusCode: { type: 'integer' }, message: { type: 'string' } },
      example: { statusCode: status, message: messages[status] },
    },
  })));
}

export function ApiId() {
  return ApiParam({ name: 'id', schema: { type: 'integer', minimum: 1, maximum: maxId }, example: 1 });
}

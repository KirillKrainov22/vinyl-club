import { applyDecorators } from '@nestjs/common';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, IsOptional, IsString, IsUrl, Length, Max, Min } from 'class-validator';

export const maxId = 2147483647;
export const currentYear = new Date().getFullYear();

export function Trim() {
  return Transform(({ value }) => typeof value === 'string' ? value.trim() : value);
}

export function TextField(minLength: number, maxLength: number, example: string) {
  return applyDecorators(
    ApiProperty({ type: String, minLength, maxLength, example }),
    Trim(), IsString(), Length(minLength, maxLength),
  );
}

export function IntegerField(minimum: number, maximum: number, example: number) {
  return applyDecorators(
    ApiProperty({ type: 'integer', minimum, maximum, example }),
    IsInt(), Min(minimum), Max(maximum),
  );
}

export function ImageUrl() {
  return applyDecorators(
    ApiPropertyOptional({ type: String, format: 'uri', nullable: true, example: 'https://example.org/image.jpg' }),
    Trim(), IsOptional(), IsString(),
    IsUrl({ protocols: ['http', 'https'], require_protocol: true, require_tld: false }),
  );
}

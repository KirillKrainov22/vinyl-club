import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsString, Matches, ValidateIf } from 'class-validator';
import { currentYear, ImageUrl, IntegerField, maxId, Trim, TextField } from '../../common/fields';

export class CreateVinylDto {
  @TextField(1, 160, 'Night Lines')
  title!: string;

  @ImageUrl()
  cover?: string | null;

  @IntegerField(1900, currentYear + 1, 2020)
  year!: number;

  @TextField(1, 80, 'Jazz')
  genre!: string;

  @TextField(5, 5000, 'Дебютный альбом группы.')
  description!: string;

  @IntegerField(1, 1000, 8)
  trackCount!: number;

  @IntegerField(1, 1000, 42)
  duration!: number;

  @ApiPropertyOptional({ pattern: '^#[0-9a-fA-F]{6}$', example: '#DC6B35', description: 'При создании по умолчанию #202020' })
  @ValidateIf((_, value) => value !== undefined)
  @Trim()
  @IsString()
  @Matches(/^#[0-9a-fA-F]{6}$/)
  vinylColor?: string;

  @IntegerField(1, maxId, 1)
  artistId!: number;

  @IntegerField(1, maxId, 1)
  labelId!: number;
}

export class UpdateVinylDto extends PartialType(CreateVinylDto, { skipNullProperties: false }) {}

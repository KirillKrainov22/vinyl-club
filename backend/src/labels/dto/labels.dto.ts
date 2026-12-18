import { PartialType } from '@nestjs/swagger';
import { currentYear, ImageUrl, IntegerField, TextField } from '../../common/fields';

export class CreateLabelDto {
  @TextField(1, 160, 'Slow Spin Records')
  name!: string;

  @ImageUrl()
  logo?: string | null;

  @IntegerField(1800, currentYear, 2005)
  foundedYear!: number;

  @TextField(1, 80, 'Исландия')
  country!: string;

  @TextField(5, 5000, 'Независимый лейбл из Рейкьявика.')
  description!: string;
}

export class UpdateLabelDto extends PartialType(CreateLabelDto, { skipNullProperties: false }) {}

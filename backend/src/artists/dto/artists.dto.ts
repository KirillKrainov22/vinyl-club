import { PartialType } from '@nestjs/swagger';
import { currentYear, ImageUrl, IntegerField, TextField } from '../../common/fields';

export class CreateArtistDto {
  @TextField(1, 160, 'North Harbor')
  name!: string;

  @ImageUrl()
  photo?: string | null;

  @IntegerField(1900, currentYear, 2010)
  startedYear!: number;

  @TextField(1, 80, 'Исландия')
  country!: string;

  @TextField(5, 5000, 'Джазовый квартет из Рейкьявика.')
  biography!: string;
}

export class UpdateArtistDto extends PartialType(CreateArtistDto, { skipNullProperties: false }) {}

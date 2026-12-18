import { Injectable } from '@nestjs/common';
import { byId, withVinyls } from '../common/relations';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArtistDto, UpdateArtistDto } from './dto/artists.dto';

@Injectable()
export class ArtistsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.artist.findMany({ orderBy: byId });
  }

  findOne(id: number) {
    return this.prisma.artist.findUniqueOrThrow({ where: { id }, include: withVinyls });
  }

  create(dto: CreateArtistDto) {
    return this.prisma.artist.create({
      data: { ...dto, photo: dto.photo ?? null },
    });
  }

  update(id: number, dto: UpdateArtistDto) {
    return this.prisma.artist.update({ where: { id }, data: dto });
  }
}

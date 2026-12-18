import { BadRequestException, Injectable } from '@nestjs/common';
import { byId, vinylRelations } from '../common/relations';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVinylDto, UpdateVinylDto } from './dto/vinyls.dto';

@Injectable()
export class VinylsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.vinyl.findMany({ orderBy: byId, include: vinylRelations });
  }

  findOne(id: number) {
    return this.prisma.vinyl.findUniqueOrThrow({ where: { id }, include: vinylRelations });
  }

  async create(dto: CreateVinylDto) {
    await this.checkRelations(dto);
    return this.prisma.vinyl.create({
      data: { ...dto, cover: dto.cover ?? null, vinylColor: dto.vinylColor ?? '#202020' },
      include: vinylRelations,
    });
  }

  async update(id: number, dto: UpdateVinylDto) {
    await this.checkRelations(dto);
    return this.prisma.vinyl.update({ where: { id }, data: dto, include: vinylRelations });
  }

  private async checkRelations({ artistId, labelId }: UpdateVinylDto) {
    if (artistId !== undefined) {
      const artist = await this.prisma.artist.findUnique({ where: { id: artistId }, select: { id: true } });
      if (!artist) throw new BadRequestException('Исполнитель не найден');
    }
    if (labelId !== undefined) {
      const label = await this.prisma.label.findUnique({ where: { id: labelId }, select: { id: true } });
      if (!label) throw new BadRequestException('Лейбл не найден');
    }
  }
}

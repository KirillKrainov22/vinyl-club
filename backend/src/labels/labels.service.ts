import { Injectable } from '@nestjs/common';
import { byId, withVinyls } from '../common/relations';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLabelDto, UpdateLabelDto } from './dto/labels.dto';

@Injectable()
export class LabelsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.label.findMany({ orderBy: byId });
  }

  findOne(id: number) {
    return this.prisma.label.findUniqueOrThrow({ where: { id }, include: withVinyls });
  }

  create(dto: CreateLabelDto) {
    return this.prisma.label.create({
      data: { ...dto, logo: dto.logo ?? null },
    });
  }

  update(id: number, dto: UpdateLabelDto) {
    return this.prisma.label.update({ where: { id }, data: dto });
  }
}

import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ArtistsModule } from './artists/artists.module';
import { LabelsModule } from './labels/labels.module';
import { VinylsModule } from './vinyls/vinyls.module';

@Module({ imports: [PrismaModule, ArtistsModule, LabelsModule, VinylsModule] })
export class AppModule {}

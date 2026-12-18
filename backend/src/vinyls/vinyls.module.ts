import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { VinylsController } from './vinyls.controller';
import { VinylsService } from './vinyls.service';

@Module({
  imports: [PrismaModule],
  controllers: [VinylsController],
  providers: [VinylsService],
})
export class VinylsModule {}

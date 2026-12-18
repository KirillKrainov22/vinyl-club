import { Body, Controller, Get, Header, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { PatchPipe, RecordId } from '../common/requests';
import { ApiId, Errors, VinylResponse } from '../common/responses';
import { CreateVinylDto, UpdateVinylDto } from './dto/vinyls.dto';
import { VinylsService } from './vinyls.service';

@ApiTags('Vinyls')
@Controller('vinyls')
@Errors(500)
export class VinylsController {
  constructor(private readonly service: VinylsService) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  @ApiOkResponse({ type: [VinylResponse] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @Header('Cache-Control', 'no-store')
  @ApiId()
  @ApiOkResponse({ type: VinylResponse })
  @Errors(400, 404)
  findOne(@RecordId() id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ type: VinylResponse })
  @Errors(400)
  create(@Body() dto: CreateVinylDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiId()
  @ApiOkResponse({ type: VinylResponse })
  @Errors(400, 404)
  update(@RecordId() id: number, @Body(PatchPipe) dto: UpdateVinylDto) {
    return this.service.update(id, dto);
  }
}

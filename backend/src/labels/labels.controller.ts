import { Body, Controller, Get, Header, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { PatchPipe, RecordId } from '../common/requests';
import { ApiId, Errors, LabelResponse, LabelDetails } from '../common/responses';
import { CreateLabelDto, UpdateLabelDto } from './dto/labels.dto';
import { LabelsService } from './labels.service';

@ApiTags('Labels')
@Controller('labels')
@Errors(500)
export class LabelsController {
  constructor(private readonly service: LabelsService) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  @ApiOkResponse({ type: [LabelResponse] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @Header('Cache-Control', 'no-store')
  @ApiId()
  @ApiOkResponse({ type: LabelDetails })
  @Errors(400, 404)
  findOne(@RecordId() id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ type: LabelResponse })
  @Errors(400, 409)
  create(@Body() dto: CreateLabelDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiId()
  @ApiOkResponse({ type: LabelResponse })
  @Errors(400, 404, 409)
  update(@RecordId() id: number, @Body(PatchPipe) dto: UpdateLabelDto) {
    return this.service.update(id, dto);
  }
}

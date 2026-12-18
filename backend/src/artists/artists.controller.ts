import { Body, Controller, Get, Header, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { PatchPipe, RecordId } from '../common/requests';
import { ApiId, Errors, ArtistResponse, ArtistDetails } from '../common/responses';
import { CreateArtistDto, UpdateArtistDto } from './dto/artists.dto';
import { ArtistsService } from './artists.service';

@ApiTags('Artists')
@Controller('artists')
@Errors(500)
export class ArtistsController {
  constructor(private readonly service: ArtistsService) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  @ApiOkResponse({ type: [ArtistResponse] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @Header('Cache-Control', 'no-store')
  @ApiId()
  @ApiOkResponse({ type: ArtistDetails })
  @Errors(400, 404)
  findOne(@RecordId() id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ type: ArtistResponse })
  @Errors(400)
  create(@Body() dto: CreateArtistDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiId()
  @ApiOkResponse({ type: ArtistResponse })
  @Errors(400, 404)
  update(@RecordId() id: number, @Body(PatchPipe) dto: UpdateArtistDto) {
    return this.service.update(id, dto);
  }
}

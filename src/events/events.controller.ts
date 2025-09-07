import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  async getEvents(
    @Query('placeId') placeId?: string,
    @Query('year') year?: string,
  ) {
    const parsedYear = year !== undefined ? Number(year) : undefined;
    return this.eventsService.findByPlaceAndYear(placeId, parsedYear);
  }

  @Post()
  async createEvent(@Body() body: CreateEventDto) {
    return this.eventsService.create(body);
  }
}



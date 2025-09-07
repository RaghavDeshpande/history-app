import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Event, EventDocument } from './schemas/event.schema';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
  constructor(
    @InjectModel(Event.name) private readonly eventModel: Model<EventDocument>,
  ) {}

  async findByPlaceAndYear(placeId?: string, year?: number): Promise<Event[]> {
    const query: Record<string, unknown> = {};
    if (placeId) query.placeId = placeId;
    if (typeof year === 'number' && !Number.isNaN(year)) query.year = year;
    return this.eventModel.find(query).exec();
  }

  async create(createEventDto: CreateEventDto): Promise<Event> {
    const created = await this.eventModel.create(createEventDto);
    return created;
  }
}



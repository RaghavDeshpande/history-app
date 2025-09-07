import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EventDocument = HydratedDocument<Event>;

export type EventConfidence = 'low' | 'medium' | 'high';

@Schema({ timestamps: true })
export class Event {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  year: number;

  @Prop({ required: true })
  placeId: string;

  @Prop()
  summary?: string;

  @Prop({
    type: [
      {
        url: { type: String, required: true },
        label: { type: String, required: true },
      },
    ],
    default: [],
  })
  sources: { url: string; label: string }[];

  @Prop({ enum: ['low', 'medium', 'high'], required: true })
  confidence: EventConfidence;
}

export const EventSchema = SchemaFactory.createForClass(Event);



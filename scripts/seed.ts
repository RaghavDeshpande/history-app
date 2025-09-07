import 'dotenv/config';
import { parse } from 'csv-parse';
import fs from 'fs';
import mongoose from 'mongoose';

type EventRow = {
  placeId: string;
  year: string;
  title: string;
  summary?: string;
  sources?: string; // JSON array string
  confidence: 'low' | 'medium' | 'high';
};

async function main() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('MONGO_URI is not set');
  }

  await mongoose.connect(mongoUri);

  const eventSchema = new mongoose.Schema(
    {
      title: { type: String, required: true },
      year: { type: Number, required: true },
      placeId: { type: String, required: true },
      summary: { type: String },
      sources: {
        type: [
          {
            url: { type: String, required: true },
            label: { type: String, required: true },
          },
        ],
        default: [],
      },
      confidence: { type: String, enum: ['low', 'medium', 'high'], required: true },
    },
    { timestamps: true },
  );

  const EventModel = mongoose.model('Event', eventSchema);

  const csvPath = process.argv[2] ?? 'data/events.csv';
  if (!fs.existsSync(csvPath)) {
    throw new Error(`CSV file not found at ${csvPath}`);
  }

  const parser = fs
    .createReadStream(csvPath)
    .pipe(parse({ columns: true, trim: true, skip_empty_lines: true }));

  const documents: any[] = [];
  for await (const record of parser as unknown as AsyncIterable<EventRow>) {
    let parsedSources: { url: string; label: string }[] = [];
    if (record.sources) {
      try {
        const s = JSON.parse(record.sources);
        if (Array.isArray(s)) parsedSources = s;
      } catch {}
    }

    documents.push({
      placeId: record.placeId,
      year: Number(record.year),
      title: record.title,
      summary: record.summary || undefined,
      sources: parsedSources,
      confidence: record.confidence,
    });
  }

  if (documents.length > 0) {
    await EventModel.insertMany(documents);
    console.log(`Inserted ${documents.length} events from ${csvPath}`);
  } else {
    console.log('No records found.');
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});



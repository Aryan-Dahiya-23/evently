import { getEventById } from "@/lib/actions/event.actions";

import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        const id = searchParams.get('id') as string;

        if (!id) {
            return NextResponse.json({ error: 'Missing event id' }, { status: 400 });
        }

        const event = await getEventById(id);

        if (!event) {
            return NextResponse.json({ error: 'Event not found' }, { status: 404 });
        }

        return NextResponse.json(event);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to load event';
        const isNotFound = message.toLowerCase().includes('not found');

        return NextResponse.json(
            { error: isNotFound ? 'Event not found' : 'Failed to load event' },
            { status: isNotFound ? 404 : 500 }
        );
    }
}

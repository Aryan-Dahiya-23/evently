import { getAllEvents } from "@/lib/actions/event.actions";

import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        const query = searchParams.get('query') as string;
        const category = searchParams.get('category') as string;
        const page = Number(searchParams.get('page') || 1);

        const events = await getAllEvents({
            query,
            category,
            page,
            limit: 6
        })

        return NextResponse.json(events ?? { data: [], totalPages: 0 });
    } catch (error) {
        console.error('GET /api/events/allEvents failed', error);
        return NextResponse.json(
            { data: [], totalPages: 0, error: 'Failed to load events' },
            { status: 500 }
        );
    }

}

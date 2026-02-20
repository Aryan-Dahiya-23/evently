import { getRelatedEventsByCategory } from "@/lib/actions/event.actions";

import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        const categoryId = searchParams.get('categoryId') as string;
        const eventId = searchParams.get('eventId') as string;
        const page = Number(searchParams.get('page') || 1);

        if (!categoryId || !eventId) {
            return NextResponse.json(
                { data: [], totalPages: 0, error: 'Missing required params' },
                { status: 400 }
            );
        }

        const events = await getRelatedEventsByCategory({
            categoryId,
            eventId,
            page
        })

        return NextResponse.json(events ?? { data: [], totalPages: 0 });
    } catch (error) {
        console.error('GET /api/events/relatedEvents failed', error);
        return NextResponse.json(
            { data: [], totalPages: 0, error: 'Failed to load related events' },
            { status: 500 }
        );
    }
}

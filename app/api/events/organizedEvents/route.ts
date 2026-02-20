import { getEventsByUser } from "@/lib/actions/event.actions";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        const userId = searchParams.get('userId') as string;
        const page = Number(searchParams.get('page') || 1);

        if (!userId) {
            return NextResponse.json(
                { data: [], totalPages: 0, error: 'Missing userId' },
                { status: 400 }
            );
        }

        const events = await getEventsByUser({
            userId,
            page,
        })

        return NextResponse.json(events ?? { data: [], totalPages: 0 });
    } catch (error) {
        console.error('GET /api/events/organizedEvents failed', error);
        return NextResponse.json(
            { data: [], totalPages: 0, error: 'Failed to load organized events' },
            { status: 500 }
        );
    }
}

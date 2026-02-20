import { getOrdersByUser } from "@/lib/actions/order.actions";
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

        const orders = await getOrdersByUser({
            userId,
            page,
        })

        return NextResponse.json(orders ?? { data: [], totalPages: 0 });
    } catch (error) {
        console.error('GET /api/events/orderedEvents failed', error);
        return NextResponse.json(
            { data: [], totalPages: 0, error: 'Failed to load orders' },
            { status: 500 }
        );
    }
}

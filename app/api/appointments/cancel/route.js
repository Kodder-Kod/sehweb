import db from "@/app/componets/database/connection";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        const { referenceNumber } = body;

        // Check if appointment exists
        const [rows] = await db.execute(
            "SELECT * FROM appointments WHERE referenceNumber = ?",
            [referenceNumber]
        );

        if (rows.length === 0) {
            return NextResponse.json(
                { message: "Appointment not found" },
                { status: 404 }
            );
        }

        // Update status to 'cancelled'
        await db.execute(
            "UPDATE appointments SET status = ? WHERE referenceNumber = ?",
            ['cancelled', referenceNumber]
        );

        return NextResponse.json(
            { message: "Appointment cancelled successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error in cancel route:", error);
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        );
    }
}

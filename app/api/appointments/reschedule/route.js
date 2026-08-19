import db from "@/app/componets/database/connection";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        const { referenceNumber, newDate, rescheduleTime } = body;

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

        // Update the date, time, and status
        await db.execute(
            "UPDATE appointments SET preferredDate = ?, preferredTime = ?, status = ? WHERE referenceNumber = ?",
            [newDate, rescheduleTime, 'rescheduled', referenceNumber]
        );

        return NextResponse.json(
            { message: "Appointment rescheduled successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error in reschedule route:", error);
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        );
    }
}

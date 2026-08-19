import db from "@/app/componets/database/connection";
import { NextResponse } from "next/server";

// Helper to generate reference number
function generateReferenceNumber(length = 6) {
    const allowedChars = 'ABCDEFGHJKLMNPQRSTUWXY3456789'; // removed 0, O, 1, I, J, 2, Z
    let ref = '';
    for (let i = 0; i < length; i++) {
        ref += allowedChars.charAt(Math.floor(Math.random() * allowedChars.length));
    }
    return ref;
}

export async function POST(req) {
    try {
        const body = await req.json();

        const referenceNumber = generateReferenceNumber();
        const timestamp = new Date().toISOString().slice(0, 19).replace("T", " ");

        // Actual DB insert (MySQL version)
        const sql = `
        INSERT INTO appointments 
        (fullName, phoneNumber, appointmentMethod, service, preferredDate, preferredTime, hospital, referenceNumber, createdAt, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        const values = [
            body.fullName,
            body.phoneNumber,
            body.appointmentMethod,
            body.service,
            body.preferredDate,
            body.preferredTime,
            body.hospital,
            referenceNumber,
            timestamp,
            'active' // new status field
        ];


        await db.execute(sql, values);

        return NextResponse.json(
            { message: "Appointment booked", referenceNumber },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error in booking route:", error);
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        );
    }
}

import db from "@/app/componets/database/connection";
import { NextResponse } from "next/server";

// Helper to generate reference number
function generateReferenceNumber(length = 6) {
    const allowedChars = 'ABCDEFGHJKLMNPQRSTUWXY3456789';
    let ref = '';
    for (let i = 0; i < length; i++) {
        ref += allowedChars.charAt(Math.floor(Math.random() * allowedChars.length));
    }
    return ref;
}

// Replace empty values with 'N/A'
function sanitizeField(value) {
    return value && value.trim() !== '' ? value : 'N/A';
}

export async function POST(req) {
  try {
    const body = await req.json();

    const referenceNumber = generateReferenceNumber();
    const timestamp = new Date().toISOString().slice(0, 19).replace("T", " ");

    // Sanitize each field
    const name = sanitizeField(body.name);
    const email = sanitizeField(body.email);
    const mobile = sanitizeField(body.mobile);
    const remark = sanitizeField(body.remark);
    const hospital = sanitizeField(body.hospital);
    const department = sanitizeField(body.department);

    // Database insert (subject, enquiryType, enquiryCategory removed)
    const sql = `
      INSERT INTO contact_forms 
      (name, email, mobile, remark, hospital, department, referenceNumber, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      name,
      email,
      mobile,
      remark,
      hospital,
      department,
      referenceNumber,
      timestamp
    ];

    await db.execute(sql, values);

    return NextResponse.json(
      { message: "Form submitted successfully", referenceNumber },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in contact form route:", error);
    return NextResponse.json(
      { message: "Server error while submitting form" },
      { status: 500 }
    );
  }
}

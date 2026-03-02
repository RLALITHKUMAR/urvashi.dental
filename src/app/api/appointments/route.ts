import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, treatment, date, time } = body;

    // Validate required fields
    if (!name || !phone || !treatment || !date || !time) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate phone number (Indian format)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { error: "Invalid phone number. Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    // Create appointment
    const appointment = await db.appointment.create({
      data: {
        name,
        phone,
        email: email || null,
        treatment,
        date: new Date(date),
        time,
        status: "pending",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Appointment booked successfully!",
      appointment: {
        id: appointment.id,
        name: appointment.name,
        treatment: appointment.treatment,
        date: appointment.date,
        time: appointment.time,
        status: appointment.status,
      },
    });
  } catch (error) {
    console.error("Error booking appointment:", error);
    return NextResponse.json(
      { error: "Failed to book appointment. Please try again." },
      { status: 500 }
    );
  }
}

// GET all appointments (for admin use)
export async function GET() {
  try {
    const appointments = await db.appointment.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ appointments });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json(
      { error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

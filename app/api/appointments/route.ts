import { NextResponse } from 'next/server';
import { AppointmentInput } from '../../../src/lib/validation';

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Validate using Zod schema
  const parsed = AppointmentInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.format() }, { status: 400 });
  }

  // In production, this would save to the database via Prisma client, e.g.:
  // const appointment = await prisma.appointment.create({ data: parsed.data });

  return NextResponse.json(
    {
      success: true,
      message: "Appointment request received successfully",
      data: parsed.data
    },
    { status: 201 }
  );
}

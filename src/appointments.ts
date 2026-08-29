import prisma from "./lib/prisma.js";

export async function createAppointment(
  patient_id: number,
  doctor_id: number,
  appointment_date: Date,
  status?: string,
  notes?: string
) {
  return await prisma.appointments.create({
    data: {
  patient_id,
  doctor_id,
  appointment_date,
  ...(status !== undefined && { status }),
  ...(notes !== undefined && { notes }),
},
  });
}

export async function bookAppointment(
  patient_id: number,
  doctor_id: number,
  appointment_date: Date,
  notes?: string
) {
  return createAppointment(patient_id, doctor_id, appointment_date, undefined, notes);
}

export async function getAppointmentFull(id: number) {
  return prisma.appointments.findUniqueOrThrow({
    where: { id },
    include: { patients: true, doctors: true },
  });
}

export async function getDoctorUpcomingAppointments(doctor_id: number) {
  return prisma.appointments.findMany({
    where: {
      doctor_id,
      appointment_date: { gte: new Date() },
    },
    include: { patients: true, doctors: true },
    orderBy: { appointment_date: "asc" },
  });
}

export async function getAppointments() {
  return await prisma.appointments.findMany({
    include: {
      patients: true,
      doctors: true,
    },
  });
}
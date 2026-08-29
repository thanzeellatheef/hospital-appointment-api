import prisma from "./lib/prisma.js";

type PatientInput = {
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
};

export async function createPatient({
  name,
  email,
  phone,
  dateOfBirth,
}: PatientInput) {
  return await prisma.patients.create({
    data: {
      name,
      email,
      ...(phone !== undefined && { phone }),
      ...(dateOfBirth !== undefined && { date_of_birth: dateOfBirth }),
    },
  });
}

export async function getPatients() {
  return await prisma.patients.findMany();
}
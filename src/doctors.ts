import prisma from "./lib/prisma.js";

type DoctorInput = {
  name: string;
  specialty: string;
  email: string;
};

export async function createDoctor({ name, specialty, email }: DoctorInput) {
  return await prisma.doctors.create({
    data: {
      name,
      specialty,
      email,
    },
  });
}

export async function getDoctors() {
  return await prisma.doctors.findMany();
}
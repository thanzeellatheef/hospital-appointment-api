import prisma from "./lib/prisma.js";

async function main() {
  const doctor = await prisma.doctors.upsert({
    where: { email: "ahmed@hospital.com" },
    update: {
      name: "Dr. Ahmed",
      specialty: "Cardiology",
    },
    create: {
      name: "Dr. Ahmed",
      specialty: "Cardiology",
      email: "ahmed@hospital.com",
    },
  });

  const patient = await prisma.patients.upsert({
    where: { email: "john@example.com" },
    update: {
      name: "John Doe",
      phone: "9876543210",
    },
    create: {
      name: "John Doe",
      email: "john@example.com",
      phone: "9876543210",
    },
  });

  console.log("Doctor created:", doctor);
  console.log("Patient created:", patient);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
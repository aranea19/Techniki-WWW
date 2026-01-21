const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

/**
 * CREATE – dodaj uczestnika
 */
app.post("/participants", async (req, res) => {
  try {
    const participant = await prisma.participant.create({
      data: req.body,
    });
    res.status(201).json(participant);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * READ – lista uczestników
 */
app.get("/participants", async (req, res) => {
  const participants = await prisma.participant.findMany();
  res.json(participants);
});

/**
 * READ – jeden uczestnik
 */
app.get("/participants/:id", async (req, res) => {
  const participant = await prisma.participant.findUnique({
    where: { id: Number(req.params.id) },
  });

  if (!participant) {
    return res.status(404).json({ error: "Nie znaleziono uczestnika" });
  }

  res.json(participant);
});

/**
 * UPDATE – edycja uczestnika
 */
app.put("/participants/:id", async (req, res) => {
  try {
    const participant = await prisma.participant.update({
      where: { id: Number(req.params.id) },
      data: req.body,
    });
    res.json(participant);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * DELETE – usuń uczestnika
 */
app.delete("/participants/:id", async (req, res) => {
  await prisma.participant.delete({
    where: { id: Number(req.params.id) },
  });
  res.status(204).send();
});

app.listen(3000, () => {
  console.log("API działa na http://localhost:3000");
});

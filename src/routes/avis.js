import { Router } from "express";
import { z } from "zod";
import { prisma } from '../prisma.js';

const router = Router();

const avisSchema = z.object({
  note: z.number().int().min(1).max(5),
  commentaire: z.string().optional(),
  clientId: z.number().int().positive(),
  produitId: z.number().int().positive(),
});

router.get("/", async (req, res, next) => {
  try {
    const data = await prisma.avis.findMany();
    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const valid = avisSchema.parse(req.body);
    const created = await prisma.avis.create({ data: valid });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "ID invalide" });
    const item = await prisma.avis.findUnique({ where: { id } });
    if (!item) return res.status(404).json({ error: "Avis introuvable" });
    res.status(200).json(item);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "ID invalide" });
    const valid = avisSchema.partial().parse(req.body);
    const updated = await prisma.avis.update({ where: { id }, data: valid });
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "ID invalide" });
    await prisma.avis.delete({ where: { id } });
    res.status(200).json({ message: "Avis supprimé" });
  } catch (err) {
    next(err);
  }
});

export default router;
import { Router } from "express";
import { z } from "zod";
import { prisma } from "../prisma.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

// Adjust fields to match your model in prisma/schema.prisma
const createSchema = z.object({
  nom: z.string().trim().min(1, "nom is required"),
});

const updateSchema = createSchema.partial();

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error("Invalid ID");
    err.status = 400;
    throw err;
  }
  return id;
}

// GET /<resource>?search=...&sort=asc|desc
router.get("/", async (req, res, next) => {
  try {
    const { search, sort } = req.query;
    const orderDirection = sort === "desc" ? "desc" : "asc";

    const items = await prisma.client.findMany({
      where: search
        ? { nom: { contains: String(search), mode: "insensitive" } }
        : undefined,
      orderBy: { id: orderDirection },
    });

    res.status(200).json(items);
  } catch (err) {
    next(err);
  }
});

// GET /<resource>/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const item = await prisma.client.findUnique({ where: { id } });

    if (!item) {
      return res.status(404).json({ error: "Not found" });
    }
    res.status(200).json(item);
  } catch (err) {
    next(err);
  }
});

// POST /<resource>
router.post("/", validate(createSchema), async (req, res, next) => {
  try {
    const created = await prisma.client.create({ data: req.body });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// PATCH /<resource>/:id
router.patch("/:id", validate(updateSchema), async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const existing = await prisma.client.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Not found" });
    }

    const updated = await prisma.client.update({
      where: { id },
      data: req.body,
    });
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /<resource>/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const existing = await prisma.client.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Not found" });
    }

    await prisma.client.delete({ where: { id } });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
});

export default router;
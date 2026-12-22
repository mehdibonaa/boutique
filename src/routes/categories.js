import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prismaClient.js';

const router = Router();
const categorieSchema = z.object({
  nom: z.string().min(2),
});

router.get('/', async (req, res, next) => {
  try {
    const data = await prisma.categorie.findMany();
    res.status(200).json(data);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const valid = categorieSchema.parse(req.body);
    const created = await prisma.categorie.create({ data: valid });
    res.status(201).json(created);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const item = await prisma.categorie.findUnique({ where: { id }, include: { produits: true } });
    if (!item) return res.status(404).json({ error: 'Catégorie introuvable' });
    res.status(200).json(item);
  } catch (err) { next(err); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const valid = categorieSchema.partial().parse(req.body);
    const updated = await prisma.categorie.update({ where: { id }, data: valid });
    res.status(200).json(updated);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    await prisma.categorie.delete({ where: { id } });
    res.status(200).json({ message: 'Catégorie supprimée' });
  } catch (err) { next(err); }
});

export default router;

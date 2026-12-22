import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prismaClient.js';

const router = Router();
const produitSchema = z.object({
  nom: z.string().min(2),
  prix: z.number().positive(),
  categorieId: z.number().int().positive(),
});

router.get('/', async (req, res, next) => {
  try {
    const { categorieId, sort, page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const data = await prisma.produit.findMany({
      where: categorieId ? { categorieId: Number(categorieId) } : undefined,
      orderBy: sort ? { prix: sort === 'desc' ? 'desc' : 'asc' } : undefined,
      skip,
      take: Number(limit),
    });
    res.status(200).json(data);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const valid = produitSchema.parse(req.body);
    const created = await prisma.produit.create({ data: valid });
    res.status(201).json(created);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const item = await prisma.produit.findUnique({ where: { id }, include: { categorie: true } });
    if (!item) return res.status(404).json({ error: 'Produit introuvable' });
    res.status(200).json(item);
  } catch (err) { next(err); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const valid = produitSchema.partial().parse(req.body);
    const updated = await prisma.produit.update({ where: { id }, data: valid });
    res.status(200).json(updated);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    await prisma.produit.delete({ where: { id } });
    res.status(200).json({ message: 'Produit supprimé' });
  } catch (err) { next(err); }
});

export default router;

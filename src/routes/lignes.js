import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prismaClient.js';

const router = Router();
const ligneSchema = z.object({
  quantite: z.number().int().positive(),
  commandeId: z.number().int().positive(),
  produitId: z.number().int().positive(),
});

router.get('/', async (req, res, next) => {
  try {
    const data = await prisma.ligneCommande.findMany({ include: { produit: true, commande: true } });
    res.status(200).json(data);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const valid = ligneSchema.parse(req.body);
    const created = await prisma.ligneCommande.create({ data: valid });
    res.status(201).json(created);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const item = await prisma.ligneCommande.findUnique({ where: { id } });
    if (!item) return res.status(404).json({ error: 'Ligne de commande introuvable' });
    res.status(200).json(item);
  } catch (err) { next(err); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const valid = ligneSchema.partial().parse(req.body);
    const updated = await prisma.ligneCommande.update({ where: { id }, data: valid });
    res.status(200).json(updated);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    await prisma.ligneCommande.delete({ where: { id } });
    res.status(200).json({ message: 'Ligne supprimée' });
  } catch (err) { next(err); }
});

export default router;

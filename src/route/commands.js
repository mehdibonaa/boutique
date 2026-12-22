import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prismaClient.js';

const router = Router();
const commandeSchema = z.object({
  statut: z.string().optional(),
  clientId: z.number().int().positive(),
});

router.get('/', async (req, res, next) => {
  try {
    const data = await prisma.commande.findMany({ include: { client: true, lignes: true } });
    res.status(200).json(data);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const valid = commandeSchema.parse(req.body);
    const created = await prisma.commande.create({ data: valid });
    res.status(201).json(created);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const item = await prisma.commande.findUnique({ where: { id }, include: { lignes: true } });
    if (!item) return res.status(404).json({ error: 'Commande introuvable' });
    res.status(200).json(item);
  } catch (err) { next(err); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const valid = commandeSchema.partial().parse(req.body);
    const updated = await prisma.commande.update({ where: { id }, data: valid });
    res.status(200).json(updated);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    await prisma.commande.delete({ where: { id } });
    res.status(200).json({ message: 'Commande supprimée' });
  } catch (err) { next(err); }
});

export default router;

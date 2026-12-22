import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prismaClient.js';

const router = Router();
const clientSchema = z.object({
  nom: z.string().min(2),
  email: z.string().email(),
});

router.get('/', async (req, res, next) => {
  try {
    const data = await prisma.client.findMany();
    res.status(200).json(data);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const valid = clientSchema.parse(req.body);
    const created = await prisma.client.create({ data: valid });
    res.status(201).json(created);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const item = await prisma.client.findUnique({ where: { id }, include: { commandes: true } });
    if (!item) return res.status(404).json({ error: 'Client introuvable' });
    res.status(200).json(item);
  } catch (err) { next(err); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    const valid = clientSchema.partial().parse(req.body);
    const updated = await prisma.client.update({ where: { id }, data: valid });
    res.status(200).json(updated);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });
    await prisma.client.delete({ where: { id } });
    res.status(200).json({ message: 'Client supprimé' });
  } catch (err) { next(err); }
});

export default router;

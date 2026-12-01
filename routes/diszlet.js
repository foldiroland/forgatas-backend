import express from 'express';
import db from '../config/db.js';
const router = express.Router();

// oasszes bevetele egy diszletnek
router.get('/:id/bevetel', async (req, res) => {
  const [rows] = await db.query(
    `SELECT d.id, d.nev,
     COALESCE(SUM(f.forgatasi_napok * d.napidij), 0) AS bevetel
     FROM diszlet d
     INNER JOIN forgatas f ON f.diszlet_id = d.id AND f.statusz = 'kesz'
     WHERE d.id = ?
     GROUP BY d.id, d.nev`,
    [req.params.id]
  );
  if (rows.length === 0) return res.status(404).json({ hiba: 'Nincs ilyen díszlet' });
  res.json(rows[0]);
});

export default router;
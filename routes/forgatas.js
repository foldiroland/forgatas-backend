import express from 'express';
import db from '../config/db.js';
const router = express.Router();

// osszes forgatas lekerese
router.get('/api/forgatas', async (req, res) => {
    try {
        const [result] = await db.query(`SELECT * FROM forgatas`);
        res.json(result);
    } catch (error) {
        console.log(error);
        res.status(500).json("Internal server error.");
    }
});

// adott rendezo osszes forgatasanak lekerese
router.get('/api/rendezo/:nev', async (req, res) => {
    try {
        const {nev} = req.params;
        const [result] = await db.query(`SELECT produkcio_cim, diszlet.nev, diszlet.kategoria FROM forgatas INNER JOIN diszlet ON forgatas.diszlet_id = diszlet.id WHERE rendezo_nev = ?`, [nev])
    } catch (error) {
        console.log(error);
    }
})

// uj forgatas hozzaadasaa
router.post('/', async (req, res) => {
    try {
        const [diszlet_id] = await db.query(`SELECT * from diszlet WHERE id = ?`, [diszlet_id]);
        const { rendezo_nev, produkcio_cim, diszlet_id, forgatasi_napok } = req.body;
        if(diszlet_id.length === 0) return res.status(404).json("Nincs ilyen diszlet.")
        
        const [result] = await db.query(`INSERT INTO forgatas (rendezo_nev, produkcio_cim, diszlet_id, forgatasi_napok) values (?, ?, ?, ?, 'folyamatban')`,[rendezo_nev, produkcio_cim, diszlet_id, forgatasi_napok]);
        res.json("Sikeres feltoltes!")
    } catch (error) {
        console.log(error);
        res.staus(500).json("Internal server error.");
    }
});

// statusz es napok szamanak modositasa
router.put('/:id', async (req ,res) => {
    try {
        const {forgatasi_napok} = req.body;
        const {id} = req.params;
        const [result] = await db.query(`UPDATE forgatas status = "kesz", forgatasi_napok = ?, WHERE id = ?`, [forgatasi_napok])
        res.status(201).json("Sikeres modositas.")
    } catch (error) {
        console.error(error);
        res.staus(500).json("Internal server error.")
    }
})

// forgatas torlese
router.delete('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const [result] = await db.query(`DELETE FROM forgatas WHERE id = ?`, [id])
        res.json("Sikeres torles.")
    } catch (error) {
        console.error(error);
        res.status(500).json("Internal server error.")
    }
})

// jelebnleg foglalt diszletek
router.get('/foglalt', async (req, res) => {
    try {
        const [result] = await db.query(`SELECT produkcio_cim, diszlet.nev, diszlet.kategoria 
            FROM forgatas I
            NNER JOIN diszlet ON forgatas.diszlet_id = diszlet.id 
            WHERE status = "folyamatban"`)
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json("internal server error.");
    }
})

export default router;
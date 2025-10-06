
const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', (req, res) => {
    const { usuario_id, medico_id, fecha, hora } = req.body;
    const sql = 'SELECT * FROM citas WHERE medico_id = ? AND fecha = ? AND hora = ?';
    db.query(sql, [medico_id, fecha, hora], (err, results) => {
        if (results.length > 0) {
            return res.status(409).json({ mensaje: 'Horario no disponible' });
        }
        const insertSql = 'INSERT INTO citas (usuario_id, medico_id, fecha, hora) VALUES (?, ?, ?, ?)';
        db.query(insertSql, [usuario_id, medico_id, fecha, hora], (err, result) => {
            if (err) return res.status(500).json({ error: err });
            res.status(201).json({ mensaje: 'Cita registrada correctamente' });
        });
    });
});
// En tu citascontroller.js - Agregar esta nueva ruta
router.get('/hoy/:medico_id', (req, res) => {
    const medico_id = req.params.medico_id;
    const hoy = new Date().toISOString().split('T')[0]; // Fecha de hoy en formato YYYY-MM-DD
    
    const sql = `
        SELECT 
            c.id,
            c.fecha,
            c.hora,
            c.estado,
            u.nombre,
            u.email,
            u.telefono,
            u.edad,
            c.sintomas
        FROM citas c
        JOIN usuarios u ON c.usuario_id = u.id
        WHERE c.medico_id = ? AND c.fecha = ?
        ORDER BY c.hora
    `;
    
    db.query(sql, [medico_id, hoy], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});
module.exports = router;

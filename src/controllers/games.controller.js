const pool = require('../db/pool');

const JOIN = `
  SELECT g.*, s.name AS studio_name
  FROM games g
  JOIN studios s ON g.studio_id = s.id
`;

exports.getAll = async (req, res, next) => {
  try {
    const { rows } = await pool.query(JOIN + ' ORDER BY g.id');
    res.json(rows);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const { rows } = await pool.query(JOIN + ' WHERE g.id = $1', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Videojuego no encontrado' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, genre, release_year, studio_id } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO games (title, genre, release_year, studio_id) VALUES ($1,$2,$3,$4) RETURNING *',
      [title, genre, release_year, studio_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { title, genre, release_year, studio_id } = req.body;
    const { rows } = await pool.query(
      'UPDATE games SET title=$1, genre=$2, release_year=$3, studio_id=$4 WHERE id=$5 RETURNING *',
      [title, genre, release_year, studio_id, req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Videojuego no encontrado' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const { rows } = await pool.query('DELETE FROM games WHERE id=$1 RETURNING *', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Videojuego no encontrado' });
    res.json({ message: 'Videojuego eliminado' });
  } catch (err) { next(err); }
};
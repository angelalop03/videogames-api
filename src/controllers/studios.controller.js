const pool = require('../db/pool');

exports.getAll = async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM studios ORDER BY id');
    res.json(rows);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM studios WHERE id = $1', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Estudio no encontrado' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, country, founded_year } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO studios (name, country, founded_year) VALUES ($1, $2, $3) RETURNING *',
      [name, country, founded_year]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { name, country, founded_year } = req.body;
    const { rows } = await pool.query(
      'UPDATE studios SET name=$1, country=$2, founded_year=$3 WHERE id=$4 RETURNING *',
      [name, country, founded_year, req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Estudio no encontrado' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const games = await pool.query('SELECT id FROM games WHERE studio_id = $1', [req.params.id]);
    if (games.rows.length > 0) return res.status(409).json({ error: 'El estudio tiene videojuegos asociados' });

    const { rows } = await pool.query('DELETE FROM studios WHERE id=$1 RETURNING *', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Estudio no encontrado' });
    res.json({ message: 'Estudio eliminado' });
  } catch (err) { next(err); }
};

exports.getGames = async (req, res, next) => {
  try {
    const studio = await pool.query('SELECT * FROM studios WHERE id=$1', [req.params.id]);
    if (!studio.rows[0]) return res.status(404).json({ error: 'Estudio no encontrado' });

    const games = await pool.query('SELECT * FROM games WHERE studio_id=$1', [req.params.id]);
    res.json({ studio: studio.rows[0], games: games.rows });
  } catch (err) { next(err); }
};
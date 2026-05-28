const router = require('express').Router();
const ctrl = require('../controllers/games.controller');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { gameSchema } = require('../schemas/game.schema');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', auth, validate(gameSchema), ctrl.create);
router.put('/:id', auth, validate(gameSchema), ctrl.update);
router.delete('/:id', auth, ctrl.remove);

module.exports = router;
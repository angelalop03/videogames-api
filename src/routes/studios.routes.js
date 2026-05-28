const router = require('express').Router();
const ctrl = require('../controllers/studios.controller');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { studioSchema } = require('../schemas/studio.schema');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.get('/:id/games', ctrl.getGames);
router.post('/', auth, validate(studioSchema), ctrl.create);
router.put('/:id', auth, validate(studioSchema), ctrl.update);
router.delete('/:id', auth, ctrl.remove);

module.exports = router;
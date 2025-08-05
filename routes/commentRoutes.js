const comctrl = require('../controllers/commentControllers');
const { validateComment, validateCommentUpdate } = require('../validators/commentValidators');
const express = require('express');
const router = express.Router();

router.post('/', validateComment, comctrl.createComment);
router.get('/', comctrl.getComments);
router.get('/:id', comctrl.getCommentById);
router.put('/:id', validateCommentUpdate, comctrl.updateComment);
router.delete('/:id', comctrl.deleteComment);

module.exports = router;
const catctrl = require('../controllers/categoryControllers');
const{validateCategory,validateCategoryUpdate} = require('../validators/categoryValidators');
const express = require('express');

const router = express.Router();

// Route to create a new category
router.post('/', validateCategory,catctrl.createCategory);
router.get('/', catctrl.getCategories);
router.get('/:id', catctrl.getCategoryById);
router.put('/:id', validateCategoryUpdate, catctrl.updateCategory);
router.delete('/:id', catctrl.deleteCategory);
router.get('/:categoryId/comments', catctrl.getCommentsByCategoryId); // Assuming you want to get categories by categoryId

module.exports = router;
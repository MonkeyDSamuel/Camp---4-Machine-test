const validateCategory = (req, res, next) => {
    const { categoryName, slug } = req.body;
    if (!categoryName || !slug) {
        return res.status(400).json({ message: 'Category name and slug are required' });
    }
    if (typeof categoryName !== 'string' || typeof slug !== 'string') {
        return res.status(400).json({ message: 'Category name and slug must be strings' });
    }
    next();
};

const validateCategoryUpdate = (req, res, next) => {
    const { categoryName, slug } = req.body;
    if (!categoryName && !slug) {
        return res.status(400).json({ message: 'At least one field (category name or slug) must be provided for update' });
    }
    if (categoryName && typeof categoryName !== 'string') {
        return res.status(400).json({ message: 'Category name must be a string' });
    }
    if (slug && typeof slug !== 'string') {
        return res.status(400).json({ message: 'Slug must be a string' });
    }
    next();
};
module.exports = {
    validateCategory,
    validateCategoryUpdate
};
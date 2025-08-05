const validateComment = (req, res, next) => {
    const { title, description, categoryId, rating } = req.body;
    if (!title || !description || !categoryId || !rating) {
        return res.status(400).json({ message: 'Title, description, category ID, and rating are required' });
    }
    if (typeof title !== 'string' || typeof description !== 'string') {
        return res.status(400).json({ message: 'Title and description must be strings' });
    }
    if (typeof rating !== 'number' || rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Rating must be a number between 1 and 5' });
    }
    next();
};
const validateCommentUpdate = (req, res, next) => {
    const { title, description, categoryId, rating } = req.body;
    if (!title && !description && !categoryId && !rating) {
        return res.status(400).json({ message: 'At least one field (title, description, category ID, or rating) must be provided for update' });
    }
    if (title && typeof title !== 'string') {
        return res.status(400).json({ message: 'Title must be a string' });
    }
    if (description && typeof description !== 'string') {
        return res.status(400).json({ message: 'Description must be a string' });
    }
    if (rating && (typeof rating !== 'number' || rating < 1 || rating > 5)) {
        return res.status(400).json({ message: 'Rating must be a number between 1 and 5' });
    }
    next();
};
module.exports = {
    validateComment,
    validateCommentUpdate
};
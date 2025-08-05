const Comment = require('../models/comment');

const createComment = async (req, res) => {
    try {
        const { title, description, categoryId, rating } = req.body;
        const newComment = new Comment({ title, description, categoryId, rating });
        await newComment.save();
        res.status(201).json({ message: 'Comment created successfully', comment: newComment });
    } catch (error) {
        res.status(500).json({ message: 'Error creating comment', error: error.message });
    }
};
const getComments = async (req, res) => {
    try {
        const comments = await Comment.find().populate('categoryId', 'categoryName slug');
        res.status(200).json(comments);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching comments', error: error.message });
    }
};
const getCommentById = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id).populate('categoryId', 'categoryName slug');
        if (!comment) {
            return res.status(404).json({ message: 'Comment not found' });
        }
        res.status(200).json(comment);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching comment', error: error.message });
    }
};
const updateComment = async (req, res) => { 
    try {
        const { title, description, categoryId, rating } = req.body;
        const updatedComment = await Comment.findByIdAndUpdate(
            req.params.id,
            { title, description, categoryId, rating },
            { new: true }
        );
        if (!updatedComment) {
            return res.status(404).json({ message: 'Comment not found' });
        }
        res.status(200).json({ message: 'Comment updated successfully', comment: updatedComment });
    } catch (error) {
        res.status(500).json({ message: 'Error updating comment', error: error.message });
    }
};
const deleteComment = async (req, res) => {
    try {
        const deletedComment = await Comment.findByIdAndDelete(req.params.id);
        if (!deletedComment) {
            return res.status(404).json({ message: 'Comment not found' });
        }
        res.status(200).json({ message: 'Comment deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting comment', error: error.message });
    }
};

module.exports = {
    createComment,
    getComments,
    getCommentById,
    updateComment,
    deleteComment
};
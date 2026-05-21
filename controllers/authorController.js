const Author = require('../models/Author');

// @desc    Create a new author
// @route   POST /authors
exports.createAuthor = async (req, res) => {
  try {
    const { name, bio } = req.body;
    
    const author = await Author.create({ name, bio });
    res.status(201).json({ success: true, data: author });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all authors
// @route   GET /authors
exports.getAuthors = async (req, res) => {
  try {
    const authors = await Author.find();
    res.status(200).json({ success: true, count: authors.length, data: authors });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get a single author by ID
// @route   GET /authors/:id
exports.getAuthorById = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) {
      return res.status(404).json({ success: false, error: 'Author not found' });
    }
    res.status(200).json({ success: true, data: author });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
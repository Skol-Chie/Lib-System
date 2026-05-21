const express = require('express');
const router = express.Router();
const { createAuthor, getAuthors, getAuthorById } = require('../controllers/authorController');

// Map paths to controller functions
router.route('/')
  .post(createAuthor)
  .get(getAuthors);

router.route('/:id')
  .get(getAuthorById);

module.exports = router;
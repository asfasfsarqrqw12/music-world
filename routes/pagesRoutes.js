
const express = require('express');
const router = express.Router();
const pagesController = require('../controllers/pagesController');

router.get('/', pagesController.home);
router.get('/about', pagesController.about);
router.get('/contact', pagesController.contact);

module.exports = router;

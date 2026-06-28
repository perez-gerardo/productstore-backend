const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

router.get('/', async (_req, res) => {
  try {
    const categories = await Category.findAll({ order: [['nombre', 'ASC']] });
    res.json({ success: true, message: 'Categorías obtenidas', data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener categorías', error: error.message });
  }
});

module.exports = router;

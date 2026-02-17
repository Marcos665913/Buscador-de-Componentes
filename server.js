const express = require('express');
const cors = require('cors');
const data = require('./data.json');

const app = express();
app.use(cors());

app.get('/api/search', (req, res) => {
    let { q, category, min, max, sort } = req.query;
    let results = [...data];

    // Búsqueda simple por texto
    if (q) {
        const query = q.toLowerCase().trim();
        results = results.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.tags.some(t => t.toLowerCase().includes(query))
        );
    }

    // Filtros avanzados
    if (category) {
        results = results.filter(item => item.category === category);
    }
    if (min) results = results.filter(item => item.price >= parseFloat(min));
    if (max) results = results.filter(item => item.price <= parseFloat(max));

    // Ordenamiento
    if (sort === 'price_asc') results.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') results.sort((a, b) => b.price - a.price);
    if (sort === 'newest') results.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Respuesta sin límite de paginación
    res.json({
        total: results.length,
        items: results 
    });
});

app.listen(3000, () => console.log('🚀 API activa en http://localhost:3000'));
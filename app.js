const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', require('./routes/pagesRoutes'));
app.use('/', require('./routes/contactRoutes'));
app.use('/', require('./routes/searchRoutes'));
app.use('/', require('./routes/itemRoutes'));

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, () => {
    console.log(`ALBUMLOG running at http://localhost:${PORT}`);
});

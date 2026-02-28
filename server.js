const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Aevo running on http://localhost:${PORT}`);
});
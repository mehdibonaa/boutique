const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server is running');
});

app.post('/', (req, res) => {
    const name = req.body?.name;

    if (!name) {
        return res.status(400).send('Name is required');
    }

    res.send(`Hello ${name}!`);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
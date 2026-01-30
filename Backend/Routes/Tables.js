const express = require('express');
const router = express.Router();
const user = require('../Models/userSchema');

router.post('/', (req, res) => {
    const { name, age } = req.body;
    const newUser = new user({ name, age });
    newUser.save()
        .then(savedUser => {
            res.status(201).json(savedUser);
        })
        .catch(err => {
            res.status(400).json({ error: err.message });
        });
});
router.get('/', (req, res) => {
    const sampleData = [
        { id: 1, name: 'John Doe', age: 28 },
        { id: 2, name: 'Jane Smith', age: 34 },
        { id: 3, name: 'Sam Johnson', age: 45 }
    ];
    res.json(sampleData);
});
module.exports = router;
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { getTodayDate, buildFlightInfoUrl, dataHandler } = require('./utils');

const app = express();
const port = 3000;

app.use(cors({
    origin: process.env.CORS || 'http://localhost:5173'
}));

app.get('/', (req, res) => {
    res.send('Server is running...')
});

app.get('/get-flights-info', (req, res) => {
    const todayDate = getTodayDate();
    const url = buildFlightInfoUrl(todayDate);

    fetch(url).then(response => response.json()).then(data => {
        data = dataHandler(data)
        res.send(data)
    }).catch(error => {
        console.error('Error fetching data:', error)
        res.status(500).send('Error fetching data')
    })
});

app.listen(port, () => {
    console.log(`Flight info server is listening on port ${port}`)
});
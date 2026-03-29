const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/cj/:endpoint', async (req, res) => {
    try {
        const { endpoint } = req.params;
        const { apiKey, base64, ...body } = req.body;
        
        const response = await axios({
            method: 'POST',
            url: `https://developers.cjdropshipping.com/api2.0/${endpoint}`,
            headers: {
                'api-key': apiKey,
                'authorization': base64,
                'Content-Type': 'application/json'
            },
            data: body
        });
        
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => {
    console.log('Proxy CJ funcionando');
});
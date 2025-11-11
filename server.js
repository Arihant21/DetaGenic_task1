import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
app.use(cors());

//Route to check server is running
app.get('/', (req, res) => {
    res.send('API is running...');
});

//API Endpoint
app.get('/api/users', async(req, res) => {
    try {
       const response = await axios.get('https://jsonplaceholder.typicode.com/users');
       const apiData = response.data;

       const formattedData = apiData.map(user => ({
           id: user.id,
           name: user.name,
           email: user.email,
           city: user.address.city
       }));

       res.status(200).json({
        success: true,
        data: formattedData
       });

    } catch (error) {
        console.error('Error fetching data from external API:', error.message);
        res.status(500).json({
            success: false, 
            message: 'Failed to fetch data',
            error: error.message
        });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
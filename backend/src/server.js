import express from 'express';
import path from 'path'
import { ENV } from './config/env.js';


const app = express();


const __dirname = path.resolve();


app.get('/api/hello', (req, res) => {
    res.send('Hello, World! 123');
});


// make our app ready for deployment


if(ENV.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname, '../admin/out')));

    app.get('/*splat', (req, res) => {
        res.sendFile(path.join(__dirname, '../admin/out', 'index.html'));
    })
}


app.listen(ENV.PORT,() => {
    console.log('Server is running on port 3000');
})
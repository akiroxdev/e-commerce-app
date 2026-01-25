import express from 'express';
import path from 'path'
import cors from 'cors';
import { clerkMiddleware } from '@clerk/express';
import { serve } from 'inngest/express';

import { functions, inngest } from './config/inggest.js';

import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';

import adminRouter from './routes/admin.route.js';
import userRouter from './routes/user.route.js';
import orderRouter from './routes/order.route.js';
import reviewRouter from './routes/review.route.js';
import productRouter from './routes/product.route.js';
import cartRouter from './routes/cart.route.js';

const app = express();


const __dirname = path.resolve();

app.use(cors({
    origin: ENV.CLIENT_URL, 
    credentials: true
}))
app.use(express.json());
app.use(clerkMiddleware())
// req.auth

app.use('/api/inngest', serve( {client: inngest, functions}))


app.use('/api/admin', adminRouter)
app.use('/api/users', userRouter)
app.use('/api/orders', orderRouter)
app.use('/api/reviews', reviewRouter)
app.use('/api/products', productRouter)
app.use('/api/cart', cartRouter)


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
    connectDB();
})
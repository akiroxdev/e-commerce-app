import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import {Review }from "../models/review.model.js"

export async function createOrder(req, res) {
    try {
        const user = req.user;
        const { orderItems, shippingAddress, paymentResult, totalPrice } = req.body;

        if(!orderItems || orderItems.length === 0) {
            return res.status(400).json({ message: 'No order items provided' });
        }

        for (const item of orderItems) {
            const product = await Product.findById(item.product._id);

            if(!product) {
                return res.status(400).json({ message: 'Product not found' });
            }

            if(product.stock < item.quantity) {
                return res.status(400).json({ message: 'Product out of stock' });
            }
        }

        const order = await Order({
            user: user._id,
            clerkId: user.clerkId,
            orderItems,
            shippingAddress,
            paymentResult,
            totalPrice
        })

        for (const item of orderItems) {
            const product = await Product.findById(item.product._id);
            product.stock -= item.quantity;
            await product.save();
        }

        await order.save();
        res.status(201).json({ message: 'Order created successfully', order });

    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: 'Server error while creating order' });
    }
}

export async function getUserOrder(req, res) {
    try {
        const orders = await Order.find({ clerkId: req.user.clerkId })
                                    .populate("orderItems.product").sort({ createdAt: -1 });

        const ordersWithReviewStatus = await Promise.all(
            orders.map(async (order) => {
                const review = await Review.findOne({ orderId: order._id });
                return {
                    ...order._doc,
                    reviewStatus: !!review
                }
            })
        )

        res.status(200).json({ ordersWithReviewStatus });
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ message: 'Server error while fetching orders' });
    }
}

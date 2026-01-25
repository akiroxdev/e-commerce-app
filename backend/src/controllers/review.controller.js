import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import { Review } from "../models/review.model.js";

export async function createReview (req, res) {
    try {
        const { productId, orderId, rating } = req.body;
        if(!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ message: 'Invalid rating value' });
        }
        const user = req.user;

        const order = await Order.findById(orderId);

        if(!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if(order.clerkId !== user.clerkId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        if(order.status !== 'delivered') {
            return res.status(400).json({ message: 'Order is not delivered' });
        }

        const productInOrder = order.orderItems.find(item => item.product._id.toString() === prodcutId);

        if(!productInOrder) {
            return res.status(404).json({ message: 'Product not found in order' });
        }

        const existingReview = await Review.findOne({ productId, userId: user._id });

        if(existingReview) {
            return res.status(400).json({ message: 'You have already reviewed this product' });
        }

        const review = await Review.create({
            productId,
            userId: user._id,
            rating,
            comment: req.body.comment
        })

        const product = await Product.findById(productId);
        const reviews = await Review.find({ productId });
        const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
        product.averageRating = totalRating / reviews.length;
        product.totalReviews = reviews.length;

        await product.save();

        res.status(201).json({ review });

    } catch (error) {
        
    }
}

export async function deleteReview (req, res) {
    try {
        const { reviewId } = req.params;

        const user = req.user;

        const review = await Review.findById(reviewId);

        if(!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if(review.userId !== user._id) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const prodcutId = review.productId;

        await Review.findByIdAndDelete(reviewId);


        const reviews = await Review.find({ productId: prodcutId });
        const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
        await Product.findByIdAndUpdate(prodcutId, {
            averageRating: reviews.length > 0 ? totalRating / reviews.length : 0,
            totalReviews: reviews.length,
        })

        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
        console.error('Error deleting review:', error);
        res.status(500).json({ message: 'Server error while deleting review' });
    }
}
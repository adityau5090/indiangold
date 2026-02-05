import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name for the medicine'],
        maxlength: 60,
    },
    title: {
        type: String,
        required: [true, 'Please provide a title'],
        maxlength: 100,
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
    },
    category: {
        type: String,
        required: [true, 'Please specify a category'],
        index: true,
    },
    images: {
        type: [String],
        validate: [(val) => val.length > 0, 'Must have at least one image'],
    },
    price: {
        type: Number,
        required: false,
    },
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);

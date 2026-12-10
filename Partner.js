const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Menu item name is required'],
      trim: true
    },
    desc: {
      type: String,
      default: '',
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Menu item price is required'],
      min: [0, 'Price cannot be negative']
    },
    img: {
      type: String,
      default: '',
      trim: true
    }
  },
  { _id: true }
);

const partnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Partner name is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['restaurants', 'groceries', 'pizza', 'sushi', 'coffee'],
        message: 'Category must be one of: restaurants, groceries, pizza, sushi, coffee'
      }
    },
    tag: {
      type: String,
      required: [true, 'Tag is required'],
      trim: true
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
      default: 4.5
    },
    deliveryTime: {
      type: String,
      required: [true, 'Delivery time is required'],
      trim: true
    },
    deliveryFee: {
      type: Number,
      required: [true, 'Delivery fee is required'],
      min: [0, 'Delivery fee cannot be negative'],
      default: 15
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true
    },
    img: {
      type: String,
      default: 'images/watermarked_img_5563143827673391890.jpg',
      trim: true
    },
    items: {
      type: [menuItemSchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Partner', partnerSchema);

import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    user_name: {
      type: String,
      required: true,
      trim: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },
    image_url: {
      type: String,
      default: null
    },
    rating_summary: {
      average: {
        type: Number,
        default: 0
      },
      count: {
        type: Number,
        default: 0
      }
    },
    reviews: [reviewSchema]
  },
  {
    timestamps: true
  }
);

export const buildRatingSummary = (reviews = []) => {
  const count = reviews.length;
  const average = count
    ? Number((reviews.reduce((sum, review) => sum + Number(review.rating), 0) / count).toFixed(1))
    : 0;

  return { average, count };
};

const Product = mongoose.model('Product', productSchema);

export default Product;

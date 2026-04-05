const toIsoString = (value) => (value ? new Date(value).toISOString() : null);

export const serializeUser = (user) => ({
  id: String(user._id || user.id),
  name: user.name,
  email: user.email,
  role: user.role,
  created_at: toIsoString(user.createdAt || user.created_at),
  updated_at: toIsoString(user.updatedAt || user.updated_at)
});

export const serializeProduct = (product, options = {}) => {
  const includeReviews = options.includeReviews || false;
  const ratingSummary = product.rating_summary || { average: 0, count: 0 };

  return {
    id: String(product._id || product.id),
    name: product.name,
    description: product.description,
    price: Number(product.price),
    category: product.category,
    stock: Number(product.stock),
    image_url: product.image_url || null,
    created_at: toIsoString(product.createdAt || product.created_at),
    updated_at: toIsoString(product.updatedAt || product.updated_at),
    rating_summary: {
      average: Number(ratingSummary.average || 0),
      count: Number(ratingSummary.count || 0)
    },
    ...(includeReviews
      ? {
          reviews: [...(product.reviews || [])]
            .sort((left, right) => new Date(right.createdAt || right.created_at) - new Date(left.createdAt || left.created_at))
            .map((review) => ({
              id: String(review._id || review.id),
              rating: Number(review.rating),
              comment: review.comment,
              created_at: toIsoString(review.createdAt || review.created_at),
              updated_at: toIsoString(review.updatedAt || review.updated_at),
              user_id: String(review.user || review.user_id),
              user_name: review.user_name || review.userName || 'Unknown User'
            }))
        }
      : {})
  };
};

export const serializeOrder = (order, options = {}) => ({
  id: String(order._id || order.id),
  user_id: String(order.user?._id || order.user || order.user_id),
  total_price: Number(order.total_price),
  status: order.status,
  payment_method: order.payment_method,
  created_at: toIsoString(order.createdAt || order.created_at),
  updated_at: toIsoString(order.updatedAt || order.updated_at),
  items: (order.items || []).map((item) => ({
    id: String(item._id || item.id),
    product_id: String(item.product?._id || item.product || item.product_id),
    name: item.name,
    image_url: item.image_url || null,
    quantity: Number(item.quantity),
    price: Number(item.price)
  })),
  ...(options.includeUser
    ? {
        user_name: order.user?.name || order.user_name || 'Unknown User',
        user_email: order.user?.email || order.user_email || 'unknown@example.com'
      }
    : {})
});

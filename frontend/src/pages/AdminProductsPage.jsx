import { useEffect, useState } from 'react';
import { productApi } from '../api/services';

const defaultForm = {
  name: '',
  description: '',
  price: '',
  category: '',
  stock: '',
  image_url: ''
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    const { data } = await productApi.list({ page: 1, limit: 100 });
    setProducts(data.data.items);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const reset = () => {
    setEditingId(null);
    setForm(defaultForm);
    setImageFile(null);
  };

  const uploadImageIfNeeded = async () => {
    if (!imageFile) return form.image_url;

    const fd = new FormData();
    fd.append('image', imageFile);
    const { data } = await productApi.uploadImage(fd);
    return data.data.image_url;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const uploadedImage = await uploadImageIfNeeded();
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        image_url: uploadedImage || form.image_url
      };

      if (editingId) {
        await productApi.update(editingId, payload);
        setMessage('Product updated');
      } else {
        await productApi.create(payload);
        setMessage('Product created');
      }

      reset();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      image_url: product.image_url || ''
    });
    setMessage('');
    setError('');
  };

  const removeProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await productApi.remove(id);
    fetchProducts();
  };

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Product Management</h1>

      <form onSubmit={onSubmit} className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-semibold">{editingId ? 'Edit Product' : 'Add Product'}</h2>
        {message && <p className="mt-2 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}
        {error && <p className="mt-2 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input
            name="name"
            required
            placeholder="Name"
            value={form.name}
            onChange={onChange}
            className="rounded-md border border-slate-300 px-3 py-2"
          />
          <input
            name="category"
            required
            placeholder="Category"
            value={form.category}
            onChange={onChange}
            className="rounded-md border border-slate-300 px-3 py-2"
          />
          <input
            name="price"
            type="number"
            step="0.01"
            required
            placeholder="Price"
            value={form.price}
            onChange={onChange}
            className="rounded-md border border-slate-300 px-3 py-2"
          />
          <input
            name="stock"
            type="number"
            required
            placeholder="Stock"
            value={form.stock}
            onChange={onChange}
            className="rounded-md border border-slate-300 px-3 py-2"
          />
          <input
            name="image_url"
            placeholder="Image URL"
            value={form.image_url}
            onChange={onChange}
            className="rounded-md border border-slate-300 px-3 py-2 sm:col-span-2"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="rounded-md border border-slate-300 px-3 py-2 sm:col-span-2"
          />
          <textarea
            name="description"
            required
            rows="3"
            placeholder="Description"
            value={form.description}
            onChange={onChange}
            className="rounded-md border border-slate-300 px-3 py-2 sm:col-span-2"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            {editingId ? 'Update Product' : 'Create Product'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3 md:hidden">
        {products.map((product) => (
          <article key={product.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold">{product.name}</p>
            <p className="mt-1 text-sm text-slate-500">{product.category}</p>
            <p className="mt-1 text-sm text-slate-600">Price: ${Number(product.price).toFixed(2)}</p>
            <p className="text-sm text-slate-600">Stock: {product.stock}</p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => editProduct(product)}
                className="rounded-md bg-slate-900 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-700"
              >
                Edit
              </button>
              <button
                onClick={() => removeProduct(product.id)}
                className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="min-w-[720px] text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-slate-200">
                <td className="px-4 py-3">{product.name}</td>
                <td className="px-4 py-3">{product.category}</td>
                <td className="px-4 py-3">${Number(product.price).toFixed(2)}</td>
                <td className="px-4 py-3">{product.stock}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => editProduct(product)}
                      className="rounded-md bg-slate-900 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => removeProduct(product.id)}
                      className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

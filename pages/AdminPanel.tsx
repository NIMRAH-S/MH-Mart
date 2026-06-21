// export default function AdminPanel() {
//   return (
//     <div>
//       <h1>Admin Panel</h1>
//       <p>Orders will appear here</p>
//     </div>
//   );
// }




// import React, { useEffect, useState } from 'react';
// import { LogOut } from 'lucide-react';
// import { subscribeOrders } from '../services/orderService';
// import { logOut } from '../services/authService';
// import { Order, UserProfile } from '../types';

// interface AdminPanelProps {
//   profile: UserProfile;
// }

// const AdminPanel: React.FC<AdminPanelProps> = ({ profile }) => {
//   const [orders, setOrders] = useState<Order[]>([]);

//   useEffect(() => {
//     const unsubscribe = subscribeOrders(setOrders);
//     return () => unsubscribe();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <header className="bg-white shadow-sm">
//         <div className="container mx-auto px-4 h-16 flex items-center justify-between">
//           <h1 className="text-xl font-bold text-green-700">MH Mart — Admin</h1>
//           <div className="flex items-center gap-4">
//             <span className="text-sm text-gray-500">{profile.email}</span>
//             <button
//               onClick={() => logOut()}
//               className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600"
//             >
//               <LogOut size={16} /> Log out
//             </button>
//           </div>
//         </div>
//       </header>

//       <div className="container mx-auto px-4 py-8">
//         <h2 className="text-2xl font-bold mb-6">Orders Dashboard</h2>
//         {orders.length === 0 ? (
//           <p className="text-gray-500">No orders yet.</p>
//         ) : (
//           <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-100">
//             <table className="min-w-full">
//               <thead>
//                 <tr className="bg-green-600 text-white text-left">
//                   <th className="p-3">Time</th>
//                   <th className="p-3">Name</th>
//                   <th className="p-3">Phone</th>
//                   <th className="p-3">Address</th>
//                   <th className="p-3">Payment</th>
//                   <th className="p-3">Items</th>
//                   <th className="p-3">Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {orders.map((o) => (
//                   <tr key={o.id} className="border-t border-gray-100">
//                     <td className="p-3 whitespace-nowrap">
//                       {o.timestamp?.toDate ? o.timestamp.toDate().toLocaleString() : ''}
//                     </td>
//                     <td className="p-3">{o.customerName}</td>
//                     <td className="p-3">{o.phone}</td>
//                     <td className="p-3 max-w-xs">{o.address}</td>
//                     <td className="p-3">{o.paymentMethod}</td>
//                     <td className="p-3">{o.items?.map(i => `${i.name} x${i.quantity}`).join(", ")}</td>
//                     <td className="p-3 font-semibold">Rs. {o.totalAmount}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminPanel;




// import React, { useEffect, useState } from 'react';
// import { LogOut } from 'lucide-react';
// import { subscribeOrders } from '../services/orderService';
// import { logOut } from '../services/authService';
// import { Order, UserProfile } from '../types';

// interface AdminPanelProps {
//   profile: UserProfile;
// }

// const AdminPanel: React.FC<AdminPanelProps> = ({ profile }) => {
//   const [orders, setOrders] = useState<Order[]>([]);

//   useEffect(() => {
//     const unsubscribe = subscribeOrders(setOrders);
//     return () => unsubscribe();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <header className="bg-white shadow-sm">
//         <div className="container mx-auto px-4 h-16 flex items-center justify-between">
//           <h1 className="text-xl font-bold text-green-700">MH Mart — Admin</h1>
//           <div className="flex items-center gap-4">
//             <span className="text-sm text-gray-500">{profile.email}</span>
//             <button
//               onClick={() => logOut()}
//               className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600"
//             >
//               <LogOut size={16} /> Log out
//             </button>
//           </div>
//         </div>
//       </header>

//       <div className="container mx-auto px-4 py-8">
//         <h2 className="text-2xl font-bold mb-6">Orders Dashboard</h2>
//         {orders.length === 0 ? (
//           <p className="text-gray-500">No orders yet.</p>
//         ) : (
//           <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-100">
//             <table className="min-w-full">
//               <thead>
//                 <tr className="bg-green-600 text-white text-left">
//                   <th className="p-3">Time</th>
//                   <th className="p-3">Name</th>
//                   <th className="p-3">Phone</th>
//                   <th className="p-3">Address</th>
//                   <th className="p-3">Payment</th>
//                   <th className="p-3">Items</th>
//                   <th className="p-3">Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {orders.map((o) => (
//                   <tr key={o.id} className="border-t border-gray-100">
//                     <td className="p-3 whitespace-nowrap">
//                       {o.timestamp?.toDate ? o.timestamp.toDate().toLocaleString() : ''}
//                     </td>
//                     <td className="p-3">{o.customerName}</td>
//                     <td className="p-3">{o.phone}</td>
//                     <td className="p-3 max-w-xs">{o.address}</td>
//                     <td className="p-3">{o.paymentMethod}</td>
//                     <td className="p-3">{o.items?.map(i => `${i.name} x${i.quantity}`).join(", ")}</td>
//                     <td className="p-3 font-semibold">Rs. {o.totalAmount}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminPanel;




import React, { useEffect, useState } from 'react';
import { LogOut, Trash2, Plus, Pencil, Package, ShoppingBag } from 'lucide-react';
import { subscribeOrders, updateOrderStatus, deleteOrder } from '../services/orderService';
import {
  subscribeProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  seedProducts,
  ProductInput,
} from '../services/productService';
import { logOut } from '../services/authService';
import { Order, OrderStatus, Product, UserProfile } from '../types';
import { CATEGORIES, DEFAULT_PRODUCTS } from '../constants';
import { Button } from '../components/Button';

interface AdminPanelProps {
  profile: UserProfile;
}

type AdminTab = 'orders' | 'products';

const STATUS_OPTIONS: OrderStatus[] = ['pending', 'processing', 'dispatched', 'delivered', 'cancelled'];

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  dispatched: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const EMPTY_PRODUCT_FORM: ProductInput = {
  name: '',
  category: CATEGORIES[0],
  price: 0,
  stock: 0,
  unit: '',
  image: '',
};

const AdminPanel: React.FC<AdminPanelProps> = ({ profile }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmDeleteProductId, setConfirmDeleteProductId] = useState<string | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<ProductInput>(EMPTY_PRODUCT_FORM);
  const [savingProduct, setSavingProduct] = useState(false);
  const [seedingProducts, setSeedingProducts] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeOrders(setOrders);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeProducts(setProducts);
    return () => unsubscribe();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (err) {
      alert('Failed to update order status. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (orderId: string) => {
    try {
      await deleteOrder(orderId);
    } catch (err) {
      alert('Failed to delete order. Please try again.');
    } finally {
      setConfirmDeleteId(null);
    }
  };

  const openAddProductForm = () => {
    setEditingProduct(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setShowProductForm(true);
  };

  const openEditProductForm = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      unit: product.unit,
      image: product.image,
    });
    setShowProductForm(true);
  };

  const closeProductForm = () => {
    setShowProductForm(false);
    setEditingProduct(null);
    setProductForm(EMPTY_PRODUCT_FORM);
  };

  const handleProductFormChange = (field: keyof ProductInput, value: string | number) => {
    setProductForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!productForm.name.trim() || !productForm.unit.trim() || !productForm.image.trim()) {
      alert('Please fill in name, unit, and image URL.');
      return;
    }

    if (productForm.price <= 0) {
      alert('Price must be greater than 0.');
      return;
    }

    if (productForm.stock < 0) {
      alert('Stock cannot be negative.');
      return;
    }

    setSavingProduct(true);
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, productForm);
      } else {
        await createProduct(productForm);
      }
      closeProductForm();
    } catch (err) {
      alert('Failed to save product. Please try again.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    try {
      await deleteProduct(productId);
    } catch (err) {
      alert('Failed to delete product. Please try again.');
    } finally {
      setConfirmDeleteProductId(null);
    }
  };

  const handleSeedProducts = async () => {
    setSeedingProducts(true);
    try {
      const seeded = await seedProducts(DEFAULT_PRODUCTS);
      if (!seeded) {
        alert('Products already exist in the database.');
      }
    } catch (err) {
      alert('Failed to import default products. Please try again.');
    } finally {
      setSeedingProducts(false);
    }
  };

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(o => (o.status ?? 'pending') === statusFilter);

  const filteredProducts = categoryFilter === 'all'
    ? products
    : products.filter(p => p.category === categoryFilter);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-green-700">MH Mart — Admin</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">{profile.email}</span>
            <button
              onClick={() => logOut()}
              className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600"
            >
              <LogOut size={16} /> Log out
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <ShoppingBag size={18} /> Orders
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === 'products'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Package size={18} /> Products
          </button>
        </div>

        {activeTab === 'orders' ? (
          <>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <h2 className="text-2xl font-bold">Orders Dashboard</h2>
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-500">Filter:</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
                  className="border rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                >
                  <option value="all">All Orders</option>
                  {STATUS_OPTIONS.map(s => (
                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <p className="text-gray-500">No orders found.</p>
            ) : (
              <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-100">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-green-600 text-white text-left">
                      <th className="p-3">Time</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Address</th>
                      <th className="p-3">Payment</th>
                      <th className="p-3">Items</th>
                      <th className="p-3">Total</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((o) => {
                      const currentStatus: OrderStatus = (o.status as OrderStatus) ?? 'pending';
                      return (
                        <tr key={o.id} className="border-t border-gray-100">
                          <td className="p-3 whitespace-nowrap">
                            {o.timestamp?.toDate ? o.timestamp.toDate().toLocaleString() : ''}
                          </td>
                          <td className="p-3">{o.customerName}</td>
                          <td className="p-3">{o.phone}</td>
                          <td className="p-3 max-w-xs">{o.address}</td>
                          <td className="p-3">{o.paymentMethod}</td>
                          <td className="p-3">{o.items?.map(i => `${i.name} x${i.quantity}`).join(", ")}</td>
                          <td className="p-3 font-semibold whitespace-nowrap">Rs. {o.totalAmount}</td>
                          <td className="p-3">
                            <select
                              value={currentStatus}
                              disabled={updatingId === o.id}
                              onChange={(e) => o.id && handleStatusChange(o.id, e.target.value as OrderStatus)}
                              className={`text-xs font-semibold px-2 py-1 rounded-full border-0 cursor-pointer ${STATUS_STYLES[currentStatus]} ${updatingId === o.id ? 'opacity-50' : ''}`}
                            >
                              {STATUS_OPTIONS.map(s => (
                                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                              ))}
                            </select>
                          </td>
                          <td className="p-3">
                            {confirmDeleteId === o.id ? (
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => o.id && handleDelete(o.id)}
                                  className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteId(o.id ?? null)}
                                className="text-red-500 hover:text-red-700 p-1"
                                title="Delete order"
                              >
                                <Trash2 size={18} />
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <h2 className="text-2xl font-bold">Products</h2>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-500">Category:</label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="border rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                  >
                    <option value="all">All Categories</option>
                    {CATEGORIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                {products.length === 0 && (
                  <Button
                    variant="outline"
                    onClick={handleSeedProducts}
                    disabled={seedingProducts}
                  >
                    {seedingProducts ? 'Importing...' : 'Import Default Products'}
                  </Button>
                )}
                <Button onClick={openAddProductForm}>
                  <Plus size={18} /> Add Product
                </Button>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 text-center">
                <p className="text-gray-500 mb-4">No products found.</p>
                {products.length === 0 && (
                  <p className="text-sm text-gray-400">
                    Click &quot;Import Default Products&quot; to load the existing catalog, or add products manually.
                  </p>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-100">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-green-600 text-white text-left">
                      <th className="p-3">Image</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3">Unit</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="border-t border-gray-100">
                        <td className="p-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded-lg bg-gray-100"
                          />
                        </td>
                        <td className="p-3 font-medium">{product.name}</td>
                        <td className="p-3 text-sm text-gray-600">{product.category}</td>
                        <td className="p-3 whitespace-nowrap">Rs. {product.price}</td>
                        <td className="p-3">
                          <span className={product.stock <= 0 ? 'text-red-600 font-semibold' : ''}>
                            {product.stock}
                          </span>
                        </td>
                        <td className="p-3">{product.unit}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openEditProductForm(product)}
                              className="text-green-600 hover:text-green-800 p-1"
                              title="Edit product"
                            >
                              <Pencil size={18} />
                            </button>
                            {confirmDeleteProductId === product.id ? (
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleDeleteProduct(product.id)}
                                  className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteProductId(null)}
                                  className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteProductId(product.id)}
                                className="text-red-500 hover:text-red-700 p-1"
                                title="Delete product"
                              >
                                <Trash2 size={18} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {showProductForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-4">
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </h3>
              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => handleProductFormChange('name', e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => handleProductFormChange('category', e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (Rs.)</label>
                    <input
                      type="number"
                      min="1"
                      value={productForm.price || ''}
                      onChange={(e) => handleProductFormChange('price', Number(e.target.value))}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                    <input
                      type="number"
                      min="0"
                      value={productForm.stock || ''}
                      onChange={(e) => handleProductFormChange('stock', Number(e.target.value))}
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                  <input
                    type="text"
                    placeholder="e.g. pc, pack, bottle"
                    value={productForm.unit}
                    onChange={(e) => handleProductFormChange('unit', e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                  <input
                    type="url"
                    value={productForm.image}
                    onChange={(e) => handleProductFormChange('image', e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                    required
                  />
                  {productForm.image && (
                    <img
                      src={productForm.image}
                      alt="Preview"
                      className="mt-2 w-20 h-20 object-cover rounded-lg bg-gray-100"
                    />
                  )}
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="submit" disabled={savingProduct}>
                    {savingProduct ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}
                  </Button>
                  <Button type="button" variant="secondary" onClick={closeProductForm}>
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
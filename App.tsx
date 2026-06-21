// import React, { useState, useEffect, useMemo } from 'react';
// import { ShoppingCart, Menu, X, Phone, MapPin, Search, Trash2, CheckCircle } from 'lucide-react';
// import { Product, CartItem, PaymentMethod, ViewState, OrderDetails } from './types';
// import { PRODUCTS, CATEGORIES } from './constants';
// import { getCartFromStorage, saveCartToStorage, clearCartStorage } from './services/cartService';
// import { ProductCard } from './components/ProductCard';
// import { Button } from './components/Button';
// import { submitOrder } from './services/orderService';

// const App = () => {
//   // State
//   const [view, setView] = useState<ViewState>('home');
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [orderComplete, setOrderComplete] = useState(false);

//   // Initialize Cart
//   useEffect(() => {
//     setCart(getCartFromStorage());
//   }, []);

//   // Persist Cart
//   useEffect(() => {
//     saveCartToStorage(cart);
//   }, [cart]);

//   // Cart Logic
//   const addToCart = (product: Product) => {
//     setCart(prev => {
//       const existing = prev.find(item => item.id === product.id);
//       if (existing) {
//         if (existing.quantity >= product.stock) return prev; // Stock limit
//         return prev.map(item =>
//           item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
//         );
//       }
//       return [...prev, { ...product, quantity: 1 }];
//     });
//   };

//   const updateQuantity = (id: number, delta: number) => {
//     setCart(prev => {
//       return prev.map(item => {
//         if (item.id === id) {
//           const newQty = item.quantity + delta;
//           if (newQty <= 0) return item; // Don't remove here, use remove button
//           if (newQty > item.stock) return item; // Stock limit
//           return { ...item, quantity: newQty };
//         }
//         return item;
//       });
//     });
//   };

//   const removeFromCart = (id: number) => {
//     setCart(prev => prev.filter(item => item.id !== id));
//   };

//   const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//   const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   // Filter Products
//   const filteredProducts = useMemo(() => {
//     return PRODUCTS.filter(p => {
//       const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
//       const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
//       return matchesSearch && matchesCategory;
//     });
//   }, [searchQuery, selectedCategory]);

//   // Navigation Handlers
//   const handleNavClick = (newView: ViewState, category?: string) => {
//     setView(newView);
//     if (category) {
//       setSelectedCategory(category);
//     } else if (newView === 'shop' && !category) {
//       setSelectedCategory(null);
//     }
//     setIsMenuOpen(false);
//     setOrderComplete(false);
//     window.scrollTo(0, 0);
//   };

//   // Checkout Handler
//   const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const formData = new FormData(e.currentTarget);

//     const orderDetails = {
//       name: formData.get('name') as string,
//       phone: formData.get('phone') as string,
//       address: formData.get('address') as string,
//       paymentMethod: formData.get('payment') as string,
//       cartItems: cart,
//       totalAmount: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
//       timestamp: new Date()
//     };

//     // Send to Firestore
//     await submitOrder(orderDetails);

//     clearCartStorage();
//     setCart([]);
//     setOrderComplete(true);
//     setView('checkout');
//   };


//   // --- VIEWS ---

//   const renderHome = () => (
//     <div className="space-y-8">
//       {/* Hero */}
//       <div className="bg-green-600 rounded-2xl p-8 text-white text-center md:text-left md:flex md:items-center md:justify-between shadow-lg">
//         <div className="md:w-2/3">
//           <h1 className="text-3xl md:text-5xl font-bold mb-4">Quality Crockery & Groceries</h1>
//           <p className="text-green-100 text-lg mb-6">Your one-stop shop for household essentials in Faisalabad.</p>
//           <Button variant="secondary" onClick={() => handleNavClick('shop')}>Shop Now</Button>
//         </div>
//         <div className="hidden md:block md:w-1/3">
//           <img
//             src="https://normec.bynder.com/asset/0648356a-b6fe-487f-b9ca-ca6b29246a0b/Mobile/1157106624.jpg"
//             alt="MH Mart Logo"
//             className="mx-auto max-h-56 opacity-90"
//           />
//           <div className="text-9xl opacity-20 text-center"></div>
//         </div>
//       </div>

//       {/* Categories Grid */}
//       <div>
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">Shop by Category</h2>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//           {CATEGORIES.map(cat => (
//             <button
//               key={cat}
//               onClick={() => handleNavClick('shop', cat)}
//               className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-500 transition-all text-center h-full flex flex-col items-center justify-center gap-2 group"
//             >
//               <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
//                 {/* Simple icon mapping based on category name could be here, using generic dot for now */}
//                 <div className="w-2 h-2 rounded-full bg-current"></div>
//               </div>
//               <span className="font-medium text-sm md:text-base text-gray-700 group-hover:text-green-700">{cat}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Featured Products */}
//       <div>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-2xl font-bold text-gray-800">Featured Items</h2>
//           <button onClick={() => handleNavClick('shop')} className="text-green-600 font-medium hover:underline">View All</button>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {PRODUCTS.slice(0, 4).map(product => (
//             <ProductCard
//               key={product.id}
//               product={product}
//               onAddToCart={addToCart}
//               cartQuantity={cart.find(c => c.id === product.id)?.quantity}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );

//   const renderShop = () => (
//     <div className="space-y-6">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
//         <h2 className="text-2xl font-bold text-gray-800">
//           {selectedCategory || "All Products"}
//         </h2>
//         <div className="flex flex-wrap gap-2">
//           <button
//             onClick={() => setSelectedCategory(null)}
//             className={`px-3 py-1 rounded-full text-sm ${!selectedCategory ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
//           >
//             All
//           </button>
//           {CATEGORIES.map(cat => (
//             <button
//               key={cat}
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-3 py-1 rounded-full text-sm ${selectedCategory === cat ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>
//       </div>

//       {filteredProducts.length === 0 ? (
//         <div className="text-center py-20">
//           <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
//           <Button variant="outline" className="mt-4 mx-auto" onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}>Clear Filters</Button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {filteredProducts.map(product => (
//             <ProductCard
//               key={product.id}
//               product={product}
//               onAddToCart={addToCart}
//               cartQuantity={cart.find(c => c.id === product.id)?.quantity}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );

//   // const renderCart = () => (
//   //   <div className="max-w-4xl mx-auto">
//   //     <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
//   //     {cart.length === 0 ? (
//   //       <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
//   //         <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
//   //           <ShoppingCart size={40} />
//   //         </div>
//   //         <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
//   //         <Button onClick={() => handleNavClick('shop')}>Start Shopping</Button>
//   //       </div>
//   //     ) : (
//   //       <div className="grid md:grid-cols-3 gap-8">
//   //         <div className="md:col-span-2 space-y-4">
//   //           {cart.map(item => (
//   //             <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
//   //               <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
//   //               <div className="flex-grow">
//   //                 <h3 className="font-semibold text-gray-800">{item.name}</h3>
//   //                 <p className="text-sm text-gray-500">Rs. {item.price} x {item.quantity}</p>
//   //                 <p className="font-bold text-green-600 mt-1">Rs. {item.price * item.quantity}</p>
//   //               </div>
//   //               <div className="flex flex-col items-end gap-2">
//   //                 <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
//   //                   <button 
//   //                     onClick={() => updateQuantity(item.id, -1)}
//   //                     className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//   //                     disabled={item.quantity <= 1}
//   //                   >
//   //                     -
//   //                   </button>
//   //                   <span className="w-8 text-center font-medium">{item.quantity}</span>
//   //                   <button 
//   //                     onClick={() => updateQuantity(item.id, 1)}
//   //                     className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//   //                     disabled={item.quantity >= item.stock}
//   //                   >
//   //                     +
//   //                   </button>
//   //                 </div>
//   //                 <button 
//   //                   onClick={() => removeFromCart(item.id)}
//   //                   className="text-red-500 text-sm hover:underline flex items-center gap-1"
//   //                 >
//   //                   <Trash2 size={14} /> Remove
//   //                 </button>
//   //               </div>
//   //             </div>
//   //           ))}
//   //         </div>
//   //         <div className="md:col-span-1">
//   //           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
//   //             <h3 className="font-bold text-lg mb-4">Order Summary</h3>
//   //             <div className="space-y-2 mb-4 text-gray-600">
//   //               <div className="flex justify-between">
//   //                 <span>Subtotal</span>
//   //                 <span>Rs. {cartTotal}</span>
//   //               </div>
//   //               <div className="flex justify-between">
//   //                 <span>Delivery</span>
//   //                 <span className="text-green-600">Free</span>
//   //               </div>
//   //             </div>
//   //             <div className="border-t pt-4 mb-6">
//   //               <div className="flex justify-between items-center font-bold text-xl text-gray-800">
//   //                 <span>Total</span>
//   //                 <span>Rs. {cartTotal}</span>
//   //               </div>
//   //             </div>
//   //             <Button fullWidth onClick={() => handleNavClick('checkout')}>Proceed to Checkout</Button>
//   //           </div>
//   //         </div>
//   //       </div>
//   //     )}
//   //   </div>
//   // );

//   // Bill Calculation-Second ;ast Page
//   const renderCart = () => {
//     // Calculate charges
//     const deliveryCharges = 100;
//     const bagCharges = 10;
//     const finalTotal = cartTotal + deliveryCharges + bagCharges;

//     return (
//       <div className="max-w-4xl mx-auto">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
//         {cart.length === 0 ? (
//           <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
//             <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
//               <ShoppingCart size={40} />
//             </div>
//             <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
//             <Button onClick={() => handleNavClick('shop')}>Start Shopping</Button>
//           </div>
//         ) : (
//           <div className="grid md:grid-cols-3 gap-8">
//             <div className="md:col-span-2 space-y-4">
//               {cart.map(item => (
//                 <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
//                   <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
//                   <div className="flex-grow">
//                     <h3 className="font-semibold text-gray-800">{item.name}</h3>
//                     <p className="text-sm text-gray-500">Rs. {item.price} x {item.quantity}</p>
//                     <p className="font-bold text-green-600 mt-1">Rs. {item.price * item.quantity}</p>
//                   </div>
//                   <div className="flex flex-col items-end gap-2">
//                     <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
//                       <button
//                         onClick={() => updateQuantity(item.id, -1)}
//                         className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//                         disabled={item.quantity <= 1}
//                       >
//                         -
//                       </button>
//                       <span className="w-8 text-center font-medium">{item.quantity}</span>
//                       <button
//                         onClick={() => updateQuantity(item.id, 1)}
//                         className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//                         disabled={item.quantity >= item.stock}
//                       >
//                         +
//                       </button>
//                     </div>
//                     <button
//                       onClick={() => removeFromCart(item.id)}
//                       className="text-red-500 text-sm hover:underline flex items-center gap-1"
//                     >
//                       <Trash2 size={14} /> Remove
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className="md:col-span-1">
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
//                 <h3 className="font-bold text-lg mb-4">Order Summary</h3>
//                 <div className="space-y-2 mb-4 text-gray-600">
//                   <div className="flex justify-between">
//                     <span>Subtotal</span>
//                     <span>Rs. {cartTotal}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Delivery Charges</span>
//                     <span>Rs. {deliveryCharges}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Bag Charges</span>
//                     <span>Rs. {bagCharges}</span>
//                   </div>
//                 </div>
//                 <div className="border-t pt-4 mb-6">
//                   <div className="flex justify-between items-center font-bold text-xl text-gray-800">
//                     <span>Total</span>
//                     <span>Rs. {finalTotal}</span>
//                   </div>
//                 </div>
//                 <Button fullWidth onClick={() => handleNavClick('checkout')}>Proceed to Checkout</Button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };
//   // Bill Calculation-Final Page
//   const renderCheckout = () => {
//     // Calculate charges (same as cart)
//     const deliveryCharges = 100;
//     const bagCharges = 10;
//     const finalTotal = cartTotal + deliveryCharges + bagCharges;

//     if (orderComplete) {
//       return (
//         <div className="max-w-md mx-auto text-center py-16 bg-white rounded-xl shadow-sm p-8">
//           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
//             <CheckCircle size={48} />
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
//           <p className="text-gray-600 mb-8">Thank you for shopping with MH Mart. We will contact you shortly to confirm your order.</p>
//           <Button onClick={() => handleNavClick('home')}>Return Home</Button>
//         </div>
//       );
//     }

//     if (cart.length === 0) {
//       return (
//         <div className="text-center py-20">
//           <h2 className="text-xl font-bold mb-4">Your cart is empty</h2>
//           <Button onClick={() => handleNavClick('shop')}>Go Shopping</Button>
//         </div>
//       );
//     }

//     return (
//       <div className="max-w-2xl mx-auto">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h2>
//         <form onSubmit={handlePlaceOrder} className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">

//           <div className="space-y-4">
//             <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//               <input name="name" required type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="Enter your name" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//               <input name="phone" required type="tel" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="0300-1234567" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
//               <textarea name="address" required rows={3} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="House #, Street, Area..."></textarea>
//             </div>
//           </div>

//           <div className="space-y-4">
//             <h3 className="font-semibold text-lg border-b pb-2">Payment Method</h3>
//             <div className="space-y-2">
//               {[PaymentMethod.COD, PaymentMethod.JAZZCASH, PaymentMethod.EASYPAISA].map((method) => (
//                 <label key={method} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
//                   <input type="radio" name="payment" value={method} required className="w-4 h-4 text-green-600 focus:ring-green-500" />
//                   <span className="ml-3 font-medium text-gray-700">{method}</span>
//                 </label>
//               ))}
//             </div>
//           </div>

//           <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm text-gray-600">
//             <div className="flex justify-between">
//               <span>Total Items:</span>
//               <span>{cartItemCount}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Subtotal:</span>
//               <span>Rs. {cartTotal}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Delivery Charges:</span>
//               <span>Rs. {deliveryCharges}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Bag Charges:</span>
//               <span>Rs. {bagCharges}</span>
//             </div>
//             <div className="flex justify-between font-bold text-lg text-gray-800 border-t pt-2 border-gray-200 mt-2">
//               <span>Total Amount:</span>
//               <span>Rs. {finalTotal}</span>
//             </div>
//           </div>

//           <Button fullWidth type="submit" size="lg" className="mt-4">Place Order</Button>
//         </form>
//       </div>
//     );
//   };

//   const renderContact = () => (
//     <div className="max-w-2xl mx-auto space-y-8">
//       <div className="text-center space-y-2">
//         <h2 className="text-3xl font-bold text-gray-800">Contact Us</h2>
//         <p className="text-gray-600">We'd love to hear from you. Visit us or give us a call.</p>
//       </div>

//       <div className="grid md:grid-cols-2 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
//           <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
//             <MapPin size={24} />
//           </div>
//           <h3 className="font-bold text-lg mb-2">Visit Shop</h3>
//           <p className="text-gray-600">MH Mart Kalash Crockery<br />Millat Town, Near Kalash Park</p>
//         </div>
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
//           <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
//             <Phone size={24} />
//           </div>
//           <h3 className="font-bold text-lg mb-2">Call Us</h3>
//           <p className="text-gray-600">0300-7901012<br />Monday - Saturday</p>
//         </div>
//       </div>
//     </div>
//   );


//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Header */}
//       <header className="bg-white shadow-sm sticky top-0 z-50">
//         <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//               {isMenuOpen ? <X /> : <Menu />}
//             </button>
//             <div
//               className="font-bold text-xl md:text-2xl text-green-700 tracking-tight cursor-pointer truncate"
//               onClick={() => handleNavClick('home')}
//             >
//               MH Mart
//             </div>
//           </div>

//           <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
//             <input
//               type="text"
//               placeholder="Search products..."
//               value={searchQuery}
//               onChange={(e) => {
//                 setSearchQuery(e.target.value);
//                 if (e.target.value && view !== 'shop') setView('shop');
//               }}
//               className="w-full bg-gray-100 border-none rounded-full py-2 pl-4 pr-10 focus:ring-2 focus:ring-green-500 outline-none"
//             />
//             <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
//           </div>

//           <div className="flex items-center gap-4">
//             <button
//               className="relative p-2 text-gray-600 hover:text-green-600 transition-colors"
//               onClick={() => handleNavClick('cart')}
//             >
//               <ShoppingCart size={24} />
//               {cartItemCount > 0 && (
//                 <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                   {cartItemCount}
//                 </span>
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu & Nav */}
//         <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block bg-white border-t md:border-none`}>
//           <div className="container mx-auto px-4">
//             {/* Mobile Search */}
//             <div className="md:hidden py-4 border-b">
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   value={searchQuery}
//                   onChange={(e) => {
//                     setSearchQuery(e.target.value);
//                     if (e.target.value) handleNavClick('shop');
//                   }}
//                   className="w-full bg-gray-100 border-none rounded-lg py-2 pl-10 pr-4 outline-none"
//                 />
//                 <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
//               </div>
//             </div>

//             <nav className="flex flex-col md:flex-row md:gap-8 text-sm font-medium py-2 md:py-0">
//               <button onClick={() => handleNavClick('home')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'home' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Home</button>
//               <button onClick={() => handleNavClick('shop')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'shop' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Shop All</button>
//               <div className="hidden md:flex items-center gap-6">
//                 {CATEGORIES.slice(0, 3).map(cat => (
//                   <button key={cat} onClick={() => handleNavClick('shop', cat)} className="text-gray-500 hover:text-green-600">{cat}</button>
//                 ))}
//               </div>
//               <button onClick={() => handleNavClick('contact')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'contact' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Contact</button>
//             </nav>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="flex-grow container mx-auto px-4 py-8">
//         {view === 'home' && renderHome()}
//         {view === 'shop' && renderShop()}
//         {view === 'cart' && renderCart()}
//         {view === 'checkout' && renderCheckout()}
//         {view === 'contact' && renderContact()}
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-gray-300 py-12 mt-auto">
//         <div className="container mx-auto px-4">
//           <div className="grid md:grid-cols-3 gap-8 text-sm">
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">MH Mart Kalash Crockery</h3>
//               <p className="mb-4">Your trusted local partner for quality household items, groceries, and crockery. Committed to serving the Faisalabad community.</p>
//             </div>
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
//               <ul className="space-y-2">
//                 <li><button onClick={() => handleNavClick('home')} className="hover:text-green-400">Home</button></li>
//                 <li><button onClick={() => handleNavClick('shop')} className="hover:text-green-400">Shop</button></li>
//                 <li><button onClick={() => handleNavClick('cart')} className="hover:text-green-400">My Cart</button></li>
//                 <li><button onClick={() => handleNavClick('contact')} className="hover:text-green-400">Contact Us</button></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">Opening Hours</h3>
//               <ul className="space-y-2">
//                 <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 10:00 PM</span></li>
//                 <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 11:00 PM</span></li>
//                 <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
//               </ul>
//             </div>
//           </div>
//           <div className="border-t border-gray-700 mt-8 pt-8 text-center text-xs text-gray-500">
//             &copy; {new Date().getFullYear()} MH Mart Kalash Crockery. All rights reserved.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default App;


// import React, { useState, useEffect, useMemo } from 'react';
// import { ShoppingCart, Menu, X, Phone, MapPin, Search, Trash2, CheckCircle, LogOut, Loader2 } from 'lucide-react';
// import { Product, CartItem, PaymentMethod, ViewState, OrderDetails, UserProfile } from './types';
// import { PRODUCTS, CATEGORIES } from './constants';
// import { getCartFromStorage, saveCartToStorage, clearCartStorage } from './services/cartService';
// import { ProductCard } from './components/ProductCard';
// import { Button } from './components/Button';
// import { submitOrder } from './services/orderService';
// import { subscribeToAuthChanges, logOut } from './services/authService';
// import Auth from './components/Auth';
// import AdminPanel from './pages/AdminPanel';

// const App = () => {
//   // Auth State
//   const [authLoading, setAuthLoading] = useState(true);
//   const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

//   useEffect(() => {
//     const unsubscribe = subscribeToAuthChanges((profile) => {
//       setUserProfile(profile);
//       setAuthLoading(false);
//     });
//     return () => unsubscribe();
//   }, []);

//   // State
//   const [view, setView] = useState<ViewState>('home');
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [orderComplete, setOrderComplete] = useState(false);

//   // Initialize Cart
//   useEffect(() => {
//     setCart(getCartFromStorage());
//   }, []);

//   // Persist Cart
//   useEffect(() => {
//     saveCartToStorage(cart);
//   }, [cart]);

//   // Cart Logic
//   const addToCart = (product: Product) => {
//     setCart(prev => {
//       const existing = prev.find(item => item.id === product.id);
//       if (existing) {
//         if (existing.quantity >= product.stock) return prev; // Stock limit
//         return prev.map(item =>
//           item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
//         );
//       }
//       return [...prev, { ...product, quantity: 1 }];
//     });
//   };

//   const updateQuantity = (id: number, delta: number) => {
//     setCart(prev => {
//       return prev.map(item => {
//         if (item.id === id) {
//           const newQty = item.quantity + delta;
//           if (newQty <= 0) return item; // Don't remove here, use remove button
//           if (newQty > item.stock) return item; // Stock limit
//           return { ...item, quantity: newQty };
//         }
//         return item;
//       });
//     });
//   };

//   const removeFromCart = (id: number) => {
//     setCart(prev => prev.filter(item => item.id !== id));
//   };

//   const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//   const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   // Filter Products
//   const filteredProducts = useMemo(() => {
//     return PRODUCTS.filter(p => {
//       const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
//       const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
//       return matchesSearch && matchesCategory;
//     });
//   }, [searchQuery, selectedCategory]);

//   // Navigation Handlers
//   const handleNavClick = (newView: ViewState, category?: string) => {
//     setView(newView);
//     if (category) {
//       setSelectedCategory(category);
//     } else if (newView === 'shop' && !category) {
//       setSelectedCategory(null);
//     }
//     setIsMenuOpen(false);
//     setOrderComplete(false);
//     window.scrollTo(0, 0);
//   };

//   // Checkout Handler
//   const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const formData = new FormData(e.currentTarget);

//     const orderDetails = {
//       name: formData.get('name') as string,
//       phone: formData.get('phone') as string,
//       address: formData.get('address') as string,
//       paymentMethod: formData.get('payment') as string,
//       cartItems: cart,
//       totalAmount: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
//       timestamp: new Date()
//     };

//     // Send to Firestore
//     await submitOrder(orderDetails);

//     clearCartStorage();
//     setCart([]);
//     setOrderComplete(true);
//     setView('checkout');
//   };


//   // --- VIEWS ---

//   const renderHome = () => (
//     <div className="space-y-8">
//       {/* Hero */}
//       <div className="bg-green-600 rounded-2xl p-8 text-white text-center md:text-left md:flex md:items-center md:justify-between shadow-lg">
//         <div className="md:w-2/3">
//           <h1 className="text-3xl md:text-5xl font-bold mb-4">Quality Crockery & Groceries</h1>
//           <p className="text-green-100 text-lg mb-6">Your one-stop shop for household essentials in Faisalabad.</p>
//           <Button variant="secondary" onClick={() => handleNavClick('shop')}>Shop Now</Button>
//         </div>
//         <div className="hidden md:block md:w-1/3">
//           <img
//             src="https://normec.bynder.com/asset/0648356a-b6fe-487f-b9ca-ca6b29246a0b/Mobile/1157106624.jpg"
//             alt="MH Mart Logo"
//             className="mx-auto max-h-56 opacity-90"
//           />
//           <div className="text-9xl opacity-20 text-center"></div>
//         </div>
//       </div>

//       {/* Categories Grid */}
//       <div>
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">Shop by Category</h2>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//           {CATEGORIES.map(cat => (
//             <button
//               key={cat}
//               onClick={() => handleNavClick('shop', cat)}
//               className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-500 transition-all text-center h-full flex flex-col items-center justify-center gap-2 group"
//             >
//               <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
//                 {/* Simple icon mapping based on category name could be here, using generic dot for now */}
//                 <div className="w-2 h-2 rounded-full bg-current"></div>
//               </div>
//               <span className="font-medium text-sm md:text-base text-gray-700 group-hover:text-green-700">{cat}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Featured Products */}
//       <div>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-2xl font-bold text-gray-800">Featured Items</h2>
//           <button onClick={() => handleNavClick('shop')} className="text-green-600 font-medium hover:underline">View All</button>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {PRODUCTS.slice(0, 4).map(product => (
//             <ProductCard
//               key={product.id}
//               product={product}
//               onAddToCart={addToCart}
//               cartQuantity={cart.find(c => c.id === product.id)?.quantity}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );

//   const renderShop = () => (
//     <div className="space-y-6">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
//         <h2 className="text-2xl font-bold text-gray-800">
//           {selectedCategory || "All Products"}
//         </h2>
//         <div className="flex flex-wrap gap-2">
//           <button
//             onClick={() => setSelectedCategory(null)}
//             className={`px-3 py-1 rounded-full text-sm ${!selectedCategory ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
//           >
//             All
//           </button>
//           {CATEGORIES.map(cat => (
//             <button
//               key={cat}
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-3 py-1 rounded-full text-sm ${selectedCategory === cat ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>
//       </div>

//       {filteredProducts.length === 0 ? (
//         <div className="text-center py-20">
//           <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
//           <Button variant="outline" className="mt-4 mx-auto" onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}>Clear Filters</Button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {filteredProducts.map(product => (
//             <ProductCard
//               key={product.id}
//               product={product}
//               onAddToCart={addToCart}
//               cartQuantity={cart.find(c => c.id === product.id)?.quantity}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );

//   // const renderCart = () => (
//   //   <div className="max-w-4xl mx-auto">
//   //     <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
//   //     {cart.length === 0 ? (
//   //       <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
//   //         <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
//   //           <ShoppingCart size={40} />
//   //         </div>
//   //         <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
//   //         <Button onClick={() => handleNavClick('shop')}>Start Shopping</Button>
//   //       </div>
//   //     ) : (
//   //       <div className="grid md:grid-cols-3 gap-8">
//   //         <div className="md:col-span-2 space-y-4">
//   //           {cart.map(item => (
//   //             <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
//   //               <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
//   //               <div className="flex-grow">
//   //                 <h3 className="font-semibold text-gray-800">{item.name}</h3>
//   //                 <p className="text-sm text-gray-500">Rs. {item.price} x {item.quantity}</p>
//   //                 <p className="font-bold text-green-600 mt-1">Rs. {item.price * item.quantity}</p>
//   //               </div>
//   //               <div className="flex flex-col items-end gap-2">
//   //                 <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
//   //                   <button 
//   //                     onClick={() => updateQuantity(item.id, -1)}
//   //                     className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//   //                     disabled={item.quantity <= 1}
//   //                   >
//   //                     -
//   //                   </button>
//   //                   <span className="w-8 text-center font-medium">{item.quantity}</span>
//   //                   <button 
//   //                     onClick={() => updateQuantity(item.id, 1)}
//   //                     className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//   //                     disabled={item.quantity >= item.stock}
//   //                   >
//   //                     +
//   //                   </button>
//   //                 </div>
//   //                 <button 
//   //                   onClick={() => removeFromCart(item.id)}
//   //                   className="text-red-500 text-sm hover:underline flex items-center gap-1"
//   //                 >
//   //                   <Trash2 size={14} /> Remove
//   //                 </button>
//   //               </div>
//   //             </div>
//   //           ))}
//   //         </div>
//   //         <div className="md:col-span-1">
//   //           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
//   //             <h3 className="font-bold text-lg mb-4">Order Summary</h3>
//   //             <div className="space-y-2 mb-4 text-gray-600">
//   //               <div className="flex justify-between">
//   //                 <span>Subtotal</span>
//   //                 <span>Rs. {cartTotal}</span>
//   //               </div>
//   //               <div className="flex justify-between">
//   //                 <span>Delivery</span>
//   //                 <span className="text-green-600">Free</span>
//   //               </div>
//   //             </div>
//   //             <div className="border-t pt-4 mb-6">
//   //               <div className="flex justify-between items-center font-bold text-xl text-gray-800">
//   //                 <span>Total</span>
//   //                 <span>Rs. {cartTotal}</span>
//   //               </div>
//   //             </div>
//   //             <Button fullWidth onClick={() => handleNavClick('checkout')}>Proceed to Checkout</Button>
//   //           </div>
//   //         </div>
//   //       </div>
//   //     )}
//   //   </div>
//   // );

//   // Bill Calculation-Second ;ast Page
//   const renderCart = () => {
//     // Calculate charges
//     const deliveryCharges = 100;
//     const bagCharges = 10;
//     const finalTotal = cartTotal + deliveryCharges + bagCharges;

//     return (
//       <div className="max-w-4xl mx-auto">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
//         {cart.length === 0 ? (
//           <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
//             <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
//               <ShoppingCart size={40} />
//             </div>
//             <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
//             <Button onClick={() => handleNavClick('shop')}>Start Shopping</Button>
//           </div>
//         ) : (
//           <div className="grid md:grid-cols-3 gap-8">
//             <div className="md:col-span-2 space-y-4">
//               {cart.map(item => (
//                 <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
//                   <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
//                   <div className="flex-grow">
//                     <h3 className="font-semibold text-gray-800">{item.name}</h3>
//                     <p className="text-sm text-gray-500">Rs. {item.price} x {item.quantity}</p>
//                     <p className="font-bold text-green-600 mt-1">Rs. {item.price * item.quantity}</p>
//                   </div>
//                   <div className="flex flex-col items-end gap-2">
//                     <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
//                       <button
//                         onClick={() => updateQuantity(item.id, -1)}
//                         className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//                         disabled={item.quantity <= 1}
//                       >
//                         -
//                       </button>
//                       <span className="w-8 text-center font-medium">{item.quantity}</span>
//                       <button
//                         onClick={() => updateQuantity(item.id, 1)}
//                         className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//                         disabled={item.quantity >= item.stock}
//                       >
//                         +
//                       </button>
//                     </div>
//                     <button
//                       onClick={() => removeFromCart(item.id)}
//                       className="text-red-500 text-sm hover:underline flex items-center gap-1"
//                     >
//                       <Trash2 size={14} /> Remove
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className="md:col-span-1">
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
//                 <h3 className="font-bold text-lg mb-4">Order Summary</h3>
//                 <div className="space-y-2 mb-4 text-gray-600">
//                   <div className="flex justify-between">
//                     <span>Subtotal</span>
//                     <span>Rs. {cartTotal}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Delivery Charges</span>
//                     <span>Rs. {deliveryCharges}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Bag Charges</span>
//                     <span>Rs. {bagCharges}</span>
//                   </div>
//                 </div>
//                 <div className="border-t pt-4 mb-6">
//                   <div className="flex justify-between items-center font-bold text-xl text-gray-800">
//                     <span>Total</span>
//                     <span>Rs. {finalTotal}</span>
//                   </div>
//                 </div>
//                 <Button fullWidth onClick={() => handleNavClick('checkout')}>Proceed to Checkout</Button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };
//   // Bill Calculation-Final Page
//   const renderCheckout = () => {
//     // Calculate charges (same as cart)
//     const deliveryCharges = 100;
//     const bagCharges = 10;
//     const finalTotal = cartTotal + deliveryCharges + bagCharges;

//     if (orderComplete) {
//       return (
//         <div className="max-w-md mx-auto text-center py-16 bg-white rounded-xl shadow-sm p-8">
//           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
//             <CheckCircle size={48} />
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
//           <p className="text-gray-600 mb-8">Thank you for shopping with MH Mart. We will contact you shortly to confirm your order.</p>
//           <Button onClick={() => handleNavClick('home')}>Return Home</Button>
//         </div>
//       );
//     }

//     if (cart.length === 0) {
//       return (
//         <div className="text-center py-20">
//           <h2 className="text-xl font-bold mb-4">Your cart is empty</h2>
//           <Button onClick={() => handleNavClick('shop')}>Go Shopping</Button>
//         </div>
//       );
//     }

//     return (
//       <div className="max-w-2xl mx-auto">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h2>
//         <form onSubmit={handlePlaceOrder} className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">

//           <div className="space-y-4">
//             <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//               <input name="name" required type="text" defaultValue={userProfile?.name ?? ''} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="Enter your name" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//               <input name="phone" required type="tel" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="0300-1234567" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
//               <textarea name="address" required rows={3} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="House #, Street, Area..."></textarea>
//             </div>
//           </div>

//           <div className="space-y-4">
//             <h3 className="font-semibold text-lg border-b pb-2">Payment Method</h3>
//             <div className="space-y-2">
//               {[PaymentMethod.COD, PaymentMethod.JAZZCASH, PaymentMethod.EASYPAISA].map((method) => (
//                 <label key={method} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
//                   <input type="radio" name="payment" value={method} required className="w-4 h-4 text-green-600 focus:ring-green-500" />
//                   <span className="ml-3 font-medium text-gray-700">{method}</span>
//                 </label>
//               ))}
//             </div>
//           </div>

//           <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm text-gray-600">
//             <div className="flex justify-between">
//               <span>Total Items:</span>
//               <span>{cartItemCount}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Subtotal:</span>
//               <span>Rs. {cartTotal}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Delivery Charges:</span>
//               <span>Rs. {deliveryCharges}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Bag Charges:</span>
//               <span>Rs. {bagCharges}</span>
//             </div>
//             <div className="flex justify-between font-bold text-lg text-gray-800 border-t pt-2 border-gray-200 mt-2">
//               <span>Total Amount:</span>
//               <span>Rs. {finalTotal}</span>
//             </div>
//           </div>

//           <Button fullWidth type="submit" size="lg" className="mt-4">Place Order</Button>
//         </form>
//       </div>
//     );
//   };

//   const renderContact = () => (
//     <div className="max-w-2xl mx-auto space-y-8">
//       <div className="text-center space-y-2">
//         <h2 className="text-3xl font-bold text-gray-800">Contact Us</h2>
//         <p className="text-gray-600">We'd love to hear from you. Visit us or give us a call.</p>
//       </div>

//       <div className="grid md:grid-cols-2 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
//           <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
//             <MapPin size={24} />
//           </div>
//           <h3 className="font-bold text-lg mb-2">Visit Shop</h3>
//           <p className="text-gray-600">MH Mart Kalash Crockery<br />Millat Town, Near Kalash Park</p>
//         </div>
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
//           <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
//             <Phone size={24} />
//           </div>
//           <h3 className="font-bold text-lg mb-2">Call Us</h3>
//           <p className="text-gray-600">0300-7901012<br />Monday - Saturday</p>
//         </div>
//       </div>
//     </div>
//   );


//   // --- AUTH GATE ---
//   if (authLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <Loader2 className="animate-spin text-green-600" size={32} />
//       </div>
//     );
//   }

//   if (!userProfile) {
//     return <Auth onAuthSuccess={setUserProfile} />;
//   }

//   if (userProfile.isAdmin) {
//     return <AdminPanel profile={userProfile} />;
//   }

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Header */}
//       <header className="bg-white shadow-sm sticky top-0 z-50">
//         <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//               {isMenuOpen ? <X /> : <Menu />}
//             </button>
//             <div
//               className="font-bold text-xl md:text-2xl text-green-700 tracking-tight cursor-pointer truncate"
//               onClick={() => handleNavClick('home')}
//             >
//               MH Mart
//             </div>
//           </div>

//           <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
//             <input
//               type="text"
//               placeholder="Search products..."
//               value={searchQuery}
//               onChange={(e) => {
//                 setSearchQuery(e.target.value);
//                 if (e.target.value && view !== 'shop') setView('shop');
//               }}
//               className="w-full bg-gray-100 border-none rounded-full py-2 pl-4 pr-10 focus:ring-2 focus:ring-green-500 outline-none"
//             />
//             <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
//           </div>

//           <div className="flex items-center gap-4">
//             <button
//               className="relative p-2 text-gray-600 hover:text-green-600 transition-colors"
//               onClick={() => handleNavClick('cart')}
//             >
//               <ShoppingCart size={24} />
//               {cartItemCount > 0 && (
//                 <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                   {cartItemCount}
//                 </span>
//               )}
//             </button>
//             <button
//               className="hidden sm:flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors"
//               onClick={() => logOut()}
//               title="Log out"
//             >
//               <LogOut size={18} />
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu & Nav */}
//         <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block bg-white border-t md:border-none`}>
//           <div className="container mx-auto px-4">
//             {/* Mobile Search */}
//             <div className="md:hidden py-4 border-b">
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   value={searchQuery}
//                   onChange={(e) => {
//                     setSearchQuery(e.target.value);
//                     if (e.target.value) handleNavClick('shop');
//                   }}
//                   className="w-full bg-gray-100 border-none rounded-lg py-2 pl-10 pr-4 outline-none"
//                 />
//                 <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
//               </div>
//             </div>

//             <nav className="flex flex-col md:flex-row md:gap-8 text-sm font-medium py-2 md:py-0">
//               <button onClick={() => handleNavClick('home')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'home' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Home</button>
//               <button onClick={() => handleNavClick('shop')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'shop' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Shop All</button>
//               <div className="hidden md:flex items-center gap-6">
//                 {CATEGORIES.slice(0, 3).map(cat => (
//                   <button key={cat} onClick={() => handleNavClick('shop', cat)} className="text-gray-500 hover:text-green-600">{cat}</button>
//                 ))}
//               </div>
//               <button onClick={() => handleNavClick('contact')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'contact' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Contact</button>
//             </nav>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="flex-grow container mx-auto px-4 py-8">
//         {view === 'home' && renderHome()}
//         {view === 'shop' && renderShop()}
//         {view === 'cart' && renderCart()}
//         {view === 'checkout' && renderCheckout()}
//         {view === 'contact' && renderContact()}
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-gray-300 py-12 mt-auto">
//         <div className="container mx-auto px-4">
//           <div className="grid md:grid-cols-3 gap-8 text-sm">
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">MH Mart Kalash Crockery</h3>
//               <p className="mb-4">Your trusted local partner for quality household items, groceries, and crockery. Committed to serving the Faisalabad community.</p>
//             </div>
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
//               <ul className="space-y-2">
//                 <li><button onClick={() => handleNavClick('home')} className="hover:text-green-400">Home</button></li>
//                 <li><button onClick={() => handleNavClick('shop')} className="hover:text-green-400">Shop</button></li>
//                 <li><button onClick={() => handleNavClick('cart')} className="hover:text-green-400">My Cart</button></li>
//                 <li><button onClick={() => handleNavClick('contact')} className="hover:text-green-400">Contact Us</button></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">Opening Hours</h3>
//               <ul className="space-y-2">
//                 <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 10:00 PM</span></li>
//                 <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 11:00 PM</span></li>
//                 <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
//               </ul>
//             </div>
//           </div>
//           <div className="border-t border-gray-700 mt-8 pt-8 text-center text-xs text-gray-500">
//             &copy; {new Date().getFullYear()} MH Mart Kalash Crockery. All rights reserved.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default App;




// import React, { useState, useEffect, useMemo } from 'react';
// import { ShoppingCart, Menu, X, Phone, MapPin, Search, Trash2, CheckCircle, LogOut, Loader2 } from 'lucide-react';
// import { Product, CartItem, PaymentMethod, ViewState, OrderDetails, UserProfile } from './types';
// import { PRODUCTS, CATEGORIES } from './constants';
// import { getCartFromStorage, saveCartToStorage, clearCartStorage } from './services/cartService';
// import { ProductCard } from './components/ProductCard';
// import { Button } from './components/Button';
// import { submitOrder } from './services/orderService';
// import { subscribeToAuthChanges, logOut } from './services/authService';
// import Auth from './components/Auth';
// import AdminPanel from './pages/AdminPanel';

// const App = () => {
//   // Auth State
//   const [authLoading, setAuthLoading] = useState(true);
//   const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

//   useEffect(() => {
//     const unsubscribe = subscribeToAuthChanges((profile) => {
//       setUserProfile(profile);
//       setAuthLoading(false);
//     });
//     return () => unsubscribe();
//   }, []);

//   // State
//   const [view, setView] = useState<ViewState>('home');
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [orderComplete, setOrderComplete] = useState(false);

//   // Initialize Cart
//   useEffect(() => {
//     setCart(getCartFromStorage());
//   }, []);

//   // Persist Cart
//   useEffect(() => {
//     saveCartToStorage(cart);
//   }, [cart]);

//   // Cart Logic
//   const addToCart = (product: Product) => {
//     setCart(prev => {
//       const existing = prev.find(item => item.id === product.id);
//       if (existing) {
//         if (existing.quantity >= product.stock) return prev; // Stock limit
//         return prev.map(item =>
//           item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
//         );
//       }
//       return [...prev, { ...product, quantity: 1 }];
//     });
//   };

//   const updateQuantity = (id: number, delta: number) => {
//     setCart(prev => {
//       return prev.map(item => {
//         if (item.id === id) {
//           const newQty = item.quantity + delta;
//           if (newQty <= 0) return item; // Don't remove here, use remove button
//           if (newQty > item.stock) return item; // Stock limit
//           return { ...item, quantity: newQty };
//         }
//         return item;
//       });
//     });
//   };

//   const removeFromCart = (id: number) => {
//     setCart(prev => prev.filter(item => item.id !== id));
//   };

//   const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//   const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   // Filter Products
//   const filteredProducts = useMemo(() => {
//     return PRODUCTS.filter(p => {
//       const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
//       const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
//       return matchesSearch && matchesCategory;
//     });
//   }, [searchQuery, selectedCategory]);

//   // Navigation Handlers
//   const handleNavClick = (newView: ViewState, category?: string) => {
//     setView(newView);
//     if (category) {
//       setSelectedCategory(category);
//     } else if (newView === 'shop' && !category) {
//       setSelectedCategory(null);
//     }
//     setIsMenuOpen(false);
//     setOrderComplete(false);
//     window.scrollTo(0, 0);
//   };

//   // Checkout Handler
//   const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const formData = new FormData(e.currentTarget);

//     const orderDetails = {
//       name: formData.get('name') as string,
//       phone: formData.get('phone') as string,
//       address: formData.get('address') as string,
//       paymentMethod: formData.get('payment') as string,
//       cartItems: cart,
//       totalAmount: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
//       timestamp: new Date()
//     };

//     // Send to Firestore
//     await submitOrder(orderDetails);

//     clearCartStorage();
//     setCart([]);
//     setOrderComplete(true);
//     setView('checkout');
//   };


//   // --- VIEWS ---

//   const renderHome = () => (
//     <div className="space-y-8">
//       {/* Hero */}
//       <div className="bg-green-600 rounded-2xl p-8 text-white text-center md:text-left md:flex md:items-center md:justify-between shadow-lg">
//         <div className="md:w-2/3">
//           <h1 className="text-3xl md:text-5xl font-bold mb-4">Quality Crockery & Groceries</h1>
//           <p className="text-green-100 text-lg mb-6">Your one-stop shop for household essentials in Faisalabad.</p>
//           <Button variant="secondary" onClick={() => handleNavClick('shop')}>Shop Now</Button>
//         </div>
//         <div className="hidden md:block md:w-1/3">
//           <img
//             src="https://normec.bynder.com/asset/0648356a-b6fe-487f-b9ca-ca6b29246a0b/Mobile/1157106624.jpg"
//             alt="MH Mart Logo"
//             className="mx-auto max-h-56 opacity-90"
//           />
//           <div className="text-9xl opacity-20 text-center"></div>
//         </div>
//       </div>

//       {/* Categories Grid */}
//       <div>
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">Shop by Category</h2>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//           {CATEGORIES.map(cat => (
//             <button
//               key={cat}
//               onClick={() => handleNavClick('shop', cat)}
//               className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-500 transition-all text-center h-full flex flex-col items-center justify-center gap-2 group"
//             >
//               <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
//                 {/* Simple icon mapping based on category name could be here, using generic dot for now */}
//                 <div className="w-2 h-2 rounded-full bg-current"></div>
//               </div>
//               <span className="font-medium text-sm md:text-base text-gray-700 group-hover:text-green-700">{cat}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Featured Products */}
//       <div>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-2xl font-bold text-gray-800">Featured Items</h2>
//           <button onClick={() => handleNavClick('shop')} className="text-green-600 font-medium hover:underline">View All</button>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {PRODUCTS.slice(0, 4).map(product => (
//             <ProductCard
//               key={product.id}
//               product={product}
//               onAddToCart={addToCart}
//               cartQuantity={cart.find(c => c.id === product.id)?.quantity}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );

//   const renderShop = () => (
//     <div className="space-y-6">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
//         <h2 className="text-2xl font-bold text-gray-800">
//           {selectedCategory || "All Products"}
//         </h2>
//         <div className="flex flex-wrap gap-2">
//           <button
//             onClick={() => setSelectedCategory(null)}
//             className={`px-3 py-1 rounded-full text-sm ${!selectedCategory ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
//           >
//             All
//           </button>
//           {CATEGORIES.map(cat => (
//             <button
//               key={cat}
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-3 py-1 rounded-full text-sm ${selectedCategory === cat ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>
//       </div>

//       {filteredProducts.length === 0 ? (
//         <div className="text-center py-20">
//           <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
//           <Button variant="outline" className="mt-4 mx-auto" onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}>Clear Filters</Button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {filteredProducts.map(product => (
//             <ProductCard
//               key={product.id}
//               product={product}
//               onAddToCart={addToCart}
//               cartQuantity={cart.find(c => c.id === product.id)?.quantity}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );

//   // const renderCart = () => (
//   //   <div className="max-w-4xl mx-auto">
//   //     <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
//   //     {cart.length === 0 ? (
//   //       <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
//   //         <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
//   //           <ShoppingCart size={40} />
//   //         </div>
//   //         <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
//   //         <Button onClick={() => handleNavClick('shop')}>Start Shopping</Button>
//   //       </div>
//   //     ) : (
//   //       <div className="grid md:grid-cols-3 gap-8">
//   //         <div className="md:col-span-2 space-y-4">
//   //           {cart.map(item => (
//   //             <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
//   //               <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
//   //               <div className="flex-grow">
//   //                 <h3 className="font-semibold text-gray-800">{item.name}</h3>
//   //                 <p className="text-sm text-gray-500">Rs. {item.price} x {item.quantity}</p>
//   //                 <p className="font-bold text-green-600 mt-1">Rs. {item.price * item.quantity}</p>
//   //               </div>
//   //               <div className="flex flex-col items-end gap-2">
//   //                 <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
//   //                   <button 
//   //                     onClick={() => updateQuantity(item.id, -1)}
//   //                     className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//   //                     disabled={item.quantity <= 1}
//   //                   >
//   //                     -
//   //                   </button>
//   //                   <span className="w-8 text-center font-medium">{item.quantity}</span>
//   //                   <button 
//   //                     onClick={() => updateQuantity(item.id, 1)}
//   //                     className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//   //                     disabled={item.quantity >= item.stock}
//   //                   >
//   //                     +
//   //                   </button>
//   //                 </div>
//   //                 <button 
//   //                   onClick={() => removeFromCart(item.id)}
//   //                   className="text-red-500 text-sm hover:underline flex items-center gap-1"
//   //                 >
//   //                   <Trash2 size={14} /> Remove
//   //                 </button>
//   //               </div>
//   //             </div>
//   //           ))}
//   //         </div>
//   //         <div className="md:col-span-1">
//   //           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
//   //             <h3 className="font-bold text-lg mb-4">Order Summary</h3>
//   //             <div className="space-y-2 mb-4 text-gray-600">
//   //               <div className="flex justify-between">
//   //                 <span>Subtotal</span>
//   //                 <span>Rs. {cartTotal}</span>
//   //               </div>
//   //               <div className="flex justify-between">
//   //                 <span>Delivery</span>
//   //                 <span className="text-green-600">Free</span>
//   //               </div>
//   //             </div>
//   //             <div className="border-t pt-4 mb-6">
//   //               <div className="flex justify-between items-center font-bold text-xl text-gray-800">
//   //                 <span>Total</span>
//   //                 <span>Rs. {cartTotal}</span>
//   //               </div>
//   //             </div>
//   //             <Button fullWidth onClick={() => handleNavClick('checkout')}>Proceed to Checkout</Button>
//   //           </div>
//   //         </div>
//   //       </div>
//   //     )}
//   //   </div>
//   // );

//   // Bill Calculation-Second ;ast Page
//   const renderCart = () => {
//     // Calculate charges
//     const deliveryCharges = 100;
//     const bagCharges = 10;
//     const finalTotal = cartTotal + deliveryCharges + bagCharges;

//     return (
//       <div className="max-w-4xl mx-auto">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
//         {cart.length === 0 ? (
//           <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
//             <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
//               <ShoppingCart size={40} />
//             </div>
//             <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
//             <Button onClick={() => handleNavClick('shop')}>Start Shopping</Button>
//           </div>
//         ) : (
//           <div className="grid md:grid-cols-3 gap-8">
//             <div className="md:col-span-2 space-y-4">
//               {cart.map(item => (
//                 <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
//                   <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
//                   <div className="flex-grow">
//                     <h3 className="font-semibold text-gray-800">{item.name}</h3>
//                     <p className="text-sm text-gray-500">Rs. {item.price} x {item.quantity}</p>
//                     <p className="font-bold text-green-600 mt-1">Rs. {item.price * item.quantity}</p>
//                   </div>
//                   <div className="flex flex-col items-end gap-2">
//                     <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
//                       <button
//                         onClick={() => updateQuantity(item.id, -1)}
//                         className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//                         disabled={item.quantity <= 1}
//                       >
//                         -
//                       </button>
//                       <span className="w-8 text-center font-medium">{item.quantity}</span>
//                       <button
//                         onClick={() => updateQuantity(item.id, 1)}
//                         className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
//                         disabled={item.quantity >= item.stock}
//                       >
//                         +
//                       </button>
//                     </div>
//                     <button
//                       onClick={() => removeFromCart(item.id)}
//                       className="text-red-500 text-sm hover:underline flex items-center gap-1"
//                     >
//                       <Trash2 size={14} /> Remove
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className="md:col-span-1">
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
//                 <h3 className="font-bold text-lg mb-4">Order Summary</h3>
//                 <div className="space-y-2 mb-4 text-gray-600">
//                   <div className="flex justify-between">
//                     <span>Subtotal</span>
//                     <span>Rs. {cartTotal}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Delivery Charges</span>
//                     <span>Rs. {deliveryCharges}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Bag Charges</span>
//                     <span>Rs. {bagCharges}</span>
//                   </div>
//                 </div>
//                 <div className="border-t pt-4 mb-6">
//                   <div className="flex justify-between items-center font-bold text-xl text-gray-800">
//                     <span>Total</span>
//                     <span>Rs. {finalTotal}</span>
//                   </div>
//                 </div>
//                 <Button fullWidth onClick={() => handleNavClick('checkout')}>Proceed to Checkout</Button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };
//   // Bill Calculation-Final Page
//   const renderCheckout = () => {
//     // Calculate charges (same as cart)
//     const deliveryCharges = 100;
//     const bagCharges = 10;
//     const finalTotal = cartTotal + deliveryCharges + bagCharges;

//     if (orderComplete) {
//       return (
//         <div className="max-w-md mx-auto text-center py-16 bg-white rounded-xl shadow-sm p-8">
//           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
//             <CheckCircle size={48} />
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
//           <p className="text-gray-600 mb-8">Thank you for shopping with MH Mart. We will contact you shortly to confirm your order.</p>
//           <Button onClick={() => handleNavClick('home')}>Return Home</Button>
//         </div>
//       );
//     }

//     if (cart.length === 0) {
//       return (
//         <div className="text-center py-20">
//           <h2 className="text-xl font-bold mb-4">Your cart is empty</h2>
//           <Button onClick={() => handleNavClick('shop')}>Go Shopping</Button>
//         </div>
//       );
//     }

//     return (
//       <div className="max-w-2xl mx-auto">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h2>
//         <form onSubmit={handlePlaceOrder} className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">

//           <div className="space-y-4">
//             <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//               <input name="name" required type="text" defaultValue={userProfile?.name ?? ''} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="Enter your name" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//               <input name="phone" required type="tel" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="0300-1234567" />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
//               <textarea name="address" required rows={3} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="House #, Street, Area..."></textarea>
//             </div>
//           </div>

//           <div className="space-y-4">
//             <h3 className="font-semibold text-lg border-b pb-2">Payment Method</h3>
//             <div className="space-y-2">
//               {[PaymentMethod.COD, PaymentMethod.JAZZCASH, PaymentMethod.EASYPAISA].map((method) => (
//                 <label key={method} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
//                   <input type="radio" name="payment" value={method} required className="w-4 h-4 text-green-600 focus:ring-green-500" />
//                   <span className="ml-3 font-medium text-gray-700">{method}</span>
//                 </label>
//               ))}
//             </div>
//           </div>

//           <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm text-gray-600">
//             <div className="flex justify-between">
//               <span>Total Items:</span>
//               <span>{cartItemCount}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Subtotal:</span>
//               <span>Rs. {cartTotal}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Delivery Charges:</span>
//               <span>Rs. {deliveryCharges}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Bag Charges:</span>
//               <span>Rs. {bagCharges}</span>
//             </div>
//             <div className="flex justify-between font-bold text-lg text-gray-800 border-t pt-2 border-gray-200 mt-2">
//               <span>Total Amount:</span>
//               <span>Rs. {finalTotal}</span>
//             </div>
//           </div>

//           <Button fullWidth type="submit" size="lg" className="mt-4">Place Order</Button>
//         </form>
//       </div>
//     );
//   };

//   const renderContact = () => (
//     <div className="max-w-2xl mx-auto space-y-8">
//       <div className="text-center space-y-2">
//         <h2 className="text-3xl font-bold text-gray-800">Contact Us</h2>
//         <p className="text-gray-600">We'd love to hear from you. Visit us or give us a call.</p>
//       </div>

//       <div className="grid md:grid-cols-2 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
//           <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
//             <MapPin size={24} />
//           </div>
//           <h3 className="font-bold text-lg mb-2">Visit Shop</h3>
//           <p className="text-gray-600">MH Mart Kalash Crockery<br />Millat Town, Near Kalash Park</p>
//         </div>
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
//           <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
//             <Phone size={24} />
//           </div>
//           <h3 className="font-bold text-lg mb-2">Call Us</h3>
//           <p className="text-gray-600">0300-7901012<br />Monday - Saturday</p>
//         </div>
//       </div>
//     </div>
//   );


//   // --- AUTH GATE ---
//   if (authLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <Loader2 className="animate-spin text-green-600" size={32} />
//       </div>
//     );
//   }

//   if (!userProfile) {
//     return <Auth onAuthSuccess={setUserProfile} />;
//   }

//   if (userProfile.isAdmin) {
//     return <AdminPanel profile={userProfile} />;
//   }

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Header */}
//       <header className="bg-white shadow-sm sticky top-0 z-50">
//         <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//               {isMenuOpen ? <X /> : <Menu />}
//             </button>
//             <div
//               className="font-bold text-xl md:text-2xl text-green-700 tracking-tight cursor-pointer truncate"
//               onClick={() => handleNavClick('home')}
//             >
//               MH Mart
//             </div>
//           </div>

//           <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
//             <input
//               type="text"
//               placeholder="Search products..."
//               value={searchQuery}
//               onChange={(e) => {
//                 setSearchQuery(e.target.value);
//                 if (e.target.value && view !== 'shop') setView('shop');
//               }}
//               className="w-full bg-gray-100 border-none rounded-full py-2 pl-4 pr-10 focus:ring-2 focus:ring-green-500 outline-none"
//             />
//             <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
//           </div>

//           <div className="flex items-center gap-4">
//             <button
//               className="relative p-2 text-gray-600 hover:text-green-600 transition-colors"
//               onClick={() => handleNavClick('cart')}
//             >
//               <ShoppingCart size={24} />
//               {cartItemCount > 0 && (
//                 <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                   {cartItemCount}
//                 </span>
//               )}
//             </button>
//             <button
//               className="hidden sm:flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors"
//               onClick={() => logOut()}
//               title="Log out"
//             >
//               <LogOut size={18} />
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu & Nav */}
//         <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block bg-white border-t md:border-none`}>
//           <div className="container mx-auto px-4">
//             {/* Mobile Search */}
//             <div className="md:hidden py-4 border-b">
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   value={searchQuery}
//                   onChange={(e) => {
//                     setSearchQuery(e.target.value);
//                     if (e.target.value) handleNavClick('shop');
//                   }}
//                   className="w-full bg-gray-100 border-none rounded-lg py-2 pl-10 pr-4 outline-none"
//                 />
//                 <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
//               </div>
//             </div>

//             <nav className="flex flex-col md:flex-row md:gap-8 text-sm font-medium py-2 md:py-0">
//               <button onClick={() => handleNavClick('home')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'home' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Home</button>
//               <button onClick={() => handleNavClick('shop')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'shop' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Shop All</button>
//               <div className="hidden md:flex items-center gap-6">
//                 {CATEGORIES.slice(0, 3).map(cat => (
//                   <button key={cat} onClick={() => handleNavClick('shop', cat)} className="text-gray-500 hover:text-green-600">{cat}</button>
//                 ))}
//               </div>
//               <button onClick={() => handleNavClick('contact')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'contact' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Contact</button>
//             </nav>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="flex-grow container mx-auto px-4 py-8">
//         {view === 'home' && renderHome()}
//         {view === 'shop' && renderShop()}
//         {view === 'cart' && renderCart()}
//         {view === 'checkout' && renderCheckout()}
//         {view === 'contact' && renderContact()}
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-gray-300 py-12 mt-auto">
//         <div className="container mx-auto px-4">
//           <div className="grid md:grid-cols-3 gap-8 text-sm">
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">MH Mart Kalash Crockery</h3>
//               <p className="mb-4">Your trusted local partner for quality household items, groceries, and crockery. Committed to serving the Faisalabad community.</p>
//             </div>
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
//               <ul className="space-y-2">
//                 <li><button onClick={() => handleNavClick('home')} className="hover:text-green-400">Home</button></li>
//                 <li><button onClick={() => handleNavClick('shop')} className="hover:text-green-400">Shop</button></li>
//                 <li><button onClick={() => handleNavClick('cart')} className="hover:text-green-400">My Cart</button></li>
//                 <li><button onClick={() => handleNavClick('contact')} className="hover:text-green-400">Contact Us</button></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="text-white font-bold text-lg mb-4">Opening Hours</h3>
//               <ul className="space-y-2">
//                 <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 10:00 PM</span></li>
//                 <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 11:00 PM</span></li>
//                 <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
//               </ul>
//             </div>
//           </div>
//           <div className="border-t border-gray-700 mt-8 pt-8 text-center text-xs text-gray-500">
//             &copy; {new Date().getFullYear()} MH Mart Kalash Crockery. All rights reserved.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default App;



import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingCart, Menu, X, Phone, MapPin, Search, Trash2, CheckCircle, LogOut, Loader2, UserCircle } from 'lucide-react';
import { Product, CartItem, PaymentMethod, ViewState, OrderDetails, UserProfile } from './types';
import { PRODUCTS, CATEGORIES } from './constants';
import { getCartFromStorage, saveCartToStorage, clearCartStorage } from './services/cartService';
import { subscribeProducts } from './services/productService';
import { ProductCard } from './components/ProductCard';
import { Button } from './components/Button';
import { submitOrder } from './services/orderService';
import { subscribeToAuthChanges, logOut } from './services/authService';
import Auth from './components/Auth';
import AdminPanel from './pages/AdminPanel';

const App = () => {
  // Auth State
  const [authLoading, setAuthLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((profile) => {
      setUserProfile(profile);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // State
  const [view, setView] = useState<ViewState>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [firestoreProducts, setFirestoreProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeProducts((prods) => {
      setFirestoreProducts(prods);
      setProductsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const products = firestoreProducts.length > 0 ? firestoreProducts : PRODUCTS;

  // Close account dropdown when clicking outside
  useEffect(() => {
    if (!isAccountMenuOpen) return;
    const handleClickOutside = () => setIsAccountMenuOpen(false);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isAccountMenuOpen]);

  // Initialize Cart
  useEffect(() => {
    setCart(getCartFromStorage());
  }, []);

  // Persist Cart
  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  // Cart Logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prev; // Stock limit
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return item; // Don't remove here, use remove button
          if (newQty > item.stock) return item; // Stock limit
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter Products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  // Navigation Handlers
  const handleNavClick = (newView: ViewState, category?: string) => {
    setView(newView);
    if (category) {
      setSelectedCategory(category);
    } else if (newView === 'shop' && !category) {
      setSelectedCategory(null);
    }
    setIsMenuOpen(false);
    setOrderComplete(false);
    window.scrollTo(0, 0);
  };

  // Checkout Handler
  const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const orderDetails = {
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      paymentMethod: formData.get('payment') as string,
      cartItems: cart,
      totalAmount: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      timestamp: new Date()
    };

    // Send to Firestore
    await submitOrder(orderDetails);

    clearCartStorage();
    setCart([]);
    setOrderComplete(true);
    setView('checkout');
  };


  // --- VIEWS ---

  const renderHome = () => (
    <div className="space-y-8">
      {/* Hero */}
      <div className="bg-green-600 rounded-2xl p-8 text-white text-center md:text-left md:flex md:items-center md:justify-between shadow-lg">
        <div className="md:w-2/3">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Quality Crockery & Groceries</h1>
          <p className="text-green-100 text-lg mb-6">Your one-stop shop for household essentials in Faisalabad.</p>
          <Button variant="secondary" onClick={() => handleNavClick('shop')}>Shop Now</Button>
        </div>
        <div className="hidden md:block md:w-1/3">
          <img
            src="https://normec.bynder.com/asset/0648356a-b6fe-487f-b9ca-ca6b29246a0b/Mobile/1157106624.jpg"
            alt="MH Mart Logo"
            className="mx-auto max-h-56 opacity-90"
          />
          <div className="text-9xl opacity-20 text-center"></div>
        </div>
      </div>

      {/* Categories Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleNavClick('shop', cat)}
              className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-500 transition-all text-center h-full flex flex-col items-center justify-center gap-2 group"
            >
              <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                {/* Simple icon mapping based on category name could be here, using generic dot for now */}
                <div className="w-2 h-2 rounded-full bg-current"></div>
              </div>
              <span className="font-medium text-sm md:text-base text-gray-700 group-hover:text-green-700">{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Featured Items</h2>
          <button onClick={() => handleNavClick('shop')} className="text-green-600 font-medium hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              cartQuantity={cart.find(c => c.id === product.id)?.quantity}
            />
          ))}
        </div>
      </div>
    </div>
  );

  const renderShop = () => (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800">
          {selectedCategory || "All Products"}
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1 rounded-full text-sm ${!selectedCategory ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            All
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-sm ${selectedCategory === cat ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          <Button variant="outline" className="mt-4 mx-auto" onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}>Clear Filters</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              cartQuantity={cart.find(c => c.id === product.id)?.quantity}
            />
          ))}
        </div>
      )}
    </div>
  );

  // const renderCart = () => (
  //   <div className="max-w-4xl mx-auto">
  //     <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
  //     {cart.length === 0 ? (
  //       <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
  //         <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
  //           <ShoppingCart size={40} />
  //         </div>
  //         <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
  //         <Button onClick={() => handleNavClick('shop')}>Start Shopping</Button>
  //       </div>
  //     ) : (
  //       <div className="grid md:grid-cols-3 gap-8">
  //         <div className="md:col-span-2 space-y-4">
  //           {cart.map(item => (
  //             <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
  //               <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
  //               <div className="flex-grow">
  //                 <h3 className="font-semibold text-gray-800">{item.name}</h3>
  //                 <p className="text-sm text-gray-500">Rs. {item.price} x {item.quantity}</p>
  //                 <p className="font-bold text-green-600 mt-1">Rs. {item.price * item.quantity}</p>
  //               </div>
  //               <div className="flex flex-col items-end gap-2">
  //                 <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
  //                   <button 
  //                     onClick={() => updateQuantity(item.id, -1)}
  //                     className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
  //                     disabled={item.quantity <= 1}
  //                   >
  //                     -
  //                   </button>
  //                   <span className="w-8 text-center font-medium">{item.quantity}</span>
  //                   <button 
  //                     onClick={() => updateQuantity(item.id, 1)}
  //                     className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
  //                     disabled={item.quantity >= item.stock}
  //                   >
  //                     +
  //                   </button>
  //                 </div>
  //                 <button 
  //                   onClick={() => removeFromCart(item.id)}
  //                   className="text-red-500 text-sm hover:underline flex items-center gap-1"
  //                 >
  //                   <Trash2 size={14} /> Remove
  //                 </button>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //         <div className="md:col-span-1">
  //           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
  //             <h3 className="font-bold text-lg mb-4">Order Summary</h3>
  //             <div className="space-y-2 mb-4 text-gray-600">
  //               <div className="flex justify-between">
  //                 <span>Subtotal</span>
  //                 <span>Rs. {cartTotal}</span>
  //               </div>
  //               <div className="flex justify-between">
  //                 <span>Delivery</span>
  //                 <span className="text-green-600">Free</span>
  //               </div>
  //             </div>
  //             <div className="border-t pt-4 mb-6">
  //               <div className="flex justify-between items-center font-bold text-xl text-gray-800">
  //                 <span>Total</span>
  //                 <span>Rs. {cartTotal}</span>
  //               </div>
  //             </div>
  //             <Button fullWidth onClick={() => handleNavClick('checkout')}>Proceed to Checkout</Button>
  //           </div>
  //         </div>
  //       </div>
  //     )}
  //   </div>
  // );

  // Bill Calculation-Second ;ast Page
  const renderCart = () => {
    // Calculate charges
    const deliveryCharges = 100;
    const bagCharges = 10;
    const finalTotal = cartTotal + deliveryCharges + bagCharges;

    return (
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <ShoppingCart size={40} />
            </div>
            <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
            <Button onClick={() => handleNavClick('shop')}>Start Shopping</Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50" />
                  <div className="flex-grow">
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-500">Rs. {item.price} x {item.quantity}</p>
                    <p className="font-bold text-green-600 mt-1">Rs. {item.price * item.quantity}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center rounded bg-white shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
                        disabled={item.quantity >= item.stock}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-sm hover:underline flex items-center gap-1"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="md:col-span-1">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                <div className="space-y-2 mb-4 text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {cartTotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charges</span>
                    <span>Rs. {deliveryCharges}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bag Charges</span>
                    <span>Rs. {bagCharges}</span>
                  </div>
                </div>
                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between items-center font-bold text-xl text-gray-800">
                    <span>Total</span>
                    <span>Rs. {finalTotal}</span>
                  </div>
                </div>
                <Button fullWidth onClick={() => handleNavClick('checkout')}>Proceed to Checkout</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
  // Bill Calculation-Final Page
  const renderCheckout = () => {
    // Calculate charges (same as cart)
    const deliveryCharges = 100;
    const bagCharges = 10;
    const finalTotal = cartTotal + deliveryCharges + bagCharges;

    if (orderComplete) {
      return (
        <div className="max-w-md mx-auto text-center py-16 bg-white rounded-xl shadow-sm p-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-600 mb-8">Thank you for shopping with MH Mart. We will contact you shortly to confirm your order.</p>
          <Button onClick={() => handleNavClick('home')}>Return Home</Button>
        </div>
      );
    }

    if (cart.length === 0) {
      return (
        <div className="text-center py-20">
          <h2 className="text-xl font-bold mb-4">Your cart is empty</h2>
          <Button onClick={() => handleNavClick('shop')}>Go Shopping</Button>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h2>
        <form onSubmit={handlePlaceOrder} className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">

          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input name="name" required type="text" defaultValue={userProfile?.name ?? ''} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="Enter your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input name="phone" required type="tel" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="0300-1234567" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
              <textarea name="address" required rows={3} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" placeholder="House #, Street, Area..."></textarea>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Payment Method</h3>
            <div className="space-y-2">
              {[PaymentMethod.COD, PaymentMethod.JAZZCASH, PaymentMethod.EASYPAISA].map((method) => (
                <label key={method} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input type="radio" name="payment" value={method} required className="w-4 h-4 text-green-600 focus:ring-green-500" />
                  <span className="ml-3 font-medium text-gray-700">{method}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Total Items:</span>
              <span>{cartItemCount}</span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>Rs. {cartTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charges:</span>
              <span>Rs. {deliveryCharges}</span>
            </div>
            <div className="flex justify-between">
              <span>Bag Charges:</span>
              <span>Rs. {bagCharges}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-gray-800 border-t pt-2 border-gray-200 mt-2">
              <span>Total Amount:</span>
              <span>Rs. {finalTotal}</span>
            </div>
          </div>

          <Button fullWidth type="submit" className="mt-4 py-3 text-lg">Place Order</Button>
        </form>
      </div>
    );
  };

  const renderContact = () => (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-gray-800">Contact Us</h2>
        <p className="text-gray-600">We'd love to hear from you. Visit us or give us a call.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
            <MapPin size={24} />
          </div>
          <h3 className="font-bold text-lg mb-2">Visit Shop</h3>
          <p className="text-gray-600">MH Mart Kalash Crockery<br />Millat Town, Near Kalash Park</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
            <Phone size={24} />
          </div>
          <h3 className="font-bold text-lg mb-2">Call Us</h3>
          <p className="text-gray-600">0300-7901012<br />Monday - Saturday</p>
        </div>
      </div>
    </div>
  );


  // --- AUTH GATE ---
  // Only blocks while we're checking auth state, or if the logged-in user is an admin.
  // Guests (logged out) fall through to the normal storefront below.
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin text-green-600" size={32} />
      </div>
    );
  }

  if (userProfile?.isAdmin) {
    return <AdminPanel profile={userProfile} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
            <div
              className="font-bold text-xl md:text-2xl text-green-700 tracking-tight cursor-pointer truncate"
              onClick={() => handleNavClick('home')}
            >
              MH Mart
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value && view !== 'shop') setView('shop');
              }}
              className="w-full bg-gray-100 border-none rounded-full py-2 pl-4 pr-10 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
          </div>

          <div className="flex items-center gap-4">
            <button
              className="relative p-2 text-gray-600 hover:text-green-600 transition-colors"
              onClick={() => handleNavClick('cart')}
            >
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            {userProfile ? (
              <div className="relative group">
                <button
                  className="flex items-center gap-2 p-2 text-gray-600 hover:text-green-600 transition-colors"
                  onClick={(e) => { e.stopPropagation(); setIsAccountMenuOpen(!isAccountMenuOpen); }}
                >
                  <UserCircle size={24} />
                  <span className="hidden sm:inline text-sm font-medium truncate max-w-[100px]">
                    {userProfile.name || userProfile.email}
                  </span>
                </button>
                {isAccountMenuOpen && (
                  <div
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="px-4 py-2 text-sm text-gray-500 border-b">
                      {userProfile.email}
                    </div>
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2"
                      onClick={() => { logOut(); setIsAccountMenuOpen(false); }}
                    >
                      <LogOut size={16} /> Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                className="flex items-center gap-2 p-2 text-gray-600 hover:text-green-600 transition-colors"
                onClick={() => handleNavClick('account')}
              >
                <UserCircle size={24} />
                <span className="hidden sm:inline text-sm font-medium">Login</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu & Nav */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block bg-white border-t md:border-none`}>
          <div className="container mx-auto px-4">
            {/* Mobile Search */}
            <div className="md:hidden py-4 border-b">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value) handleNavClick('shop');
                  }}
                  className="w-full bg-gray-100 border-none rounded-lg py-2 pl-10 pr-4 outline-none"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              </div>
            </div>

            <nav className="flex flex-col md:flex-row md:gap-8 text-sm font-medium py-2 md:py-0">
              <button onClick={() => handleNavClick('home')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'home' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Home</button>
              <button onClick={() => handleNavClick('shop')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'shop' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Shop All</button>
              <div className="hidden md:flex items-center gap-6">
                {CATEGORIES.slice(0, 3).map(cat => (
                  <button key={cat} onClick={() => handleNavClick('shop', cat)} className="text-gray-500 hover:text-green-600">{cat}</button>
                ))}
              </div>
              <button onClick={() => handleNavClick('contact')} className={`text-left py-3 md:py-4 hover:text-green-600 border-b md:border-b-2 md:border-transparent ${view === 'contact' ? 'text-green-600 md:border-green-600' : 'text-gray-600'}`}>Contact</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {view === 'home' && renderHome()}
        {view === 'shop' && renderShop()}
        {view === 'cart' && renderCart()}
        {view === 'checkout' && renderCheckout()}
        {view === 'contact' && renderContact()}
        {view === 'account' && (
          <Auth
            onAuthSuccess={(profile) => {
              setUserProfile(profile);
              handleNavClick('home');
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">MH Mart Kalash Crockery</h3>
              <p className="mb-4">Your trusted local partner for quality household items, groceries, and crockery. Committed to serving the Faisalabad community.</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><button onClick={() => handleNavClick('home')} className="hover:text-green-400">Home</button></li>
                <li><button onClick={() => handleNavClick('shop')} className="hover:text-green-400">Shop</button></li>
                <li><button onClick={() => handleNavClick('cart')} className="hover:text-green-400">My Cart</button></li>
                <li><button onClick={() => handleNavClick('contact')} className="hover:text-green-400">Contact Us</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Opening Hours</h3>
              <ul className="space-y-2">
                <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 10:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 11:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-xs text-gray-500">
            &copy; {new Date().getFullYear()} MH Mart Kalash Crockery. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
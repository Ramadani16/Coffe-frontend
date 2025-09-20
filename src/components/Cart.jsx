import { ArrowLeft, Plus, Minus, Trash2, CreditCard, MapPin } from "lucide-react";
import { useState } from "react";

function Cart({ setPage }) {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Espresso",
      price: 25,
      quantity: 2,
      size: "Medium",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=100&h=100&fit=crop",
      customizations: ["Extra Shot"]
    },
    {
      id: 2,
      name: "Cappuccino",
      price: 30,
      quantity: 1,
      size: "Large",
      image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=100&h=100&fit=crop",
      customizations: ["Whipped Cream"]
    },
    {
      id: 3,
      name: "Croissant",
      price: 20,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=100&h=100&fit=crop"
    },
    {
      id: 4,
      name: "Vanilla Latte",
      price: 32,
      quantity: 1,
      size: "Large",
      image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=100&h=100&fit=crop",
      customizations: ["Caramel Syrup"]
    },
    {
      id: 5,
      name: "Blueberry Muffin",
      price: 18,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=100&h=100&fit=crop"
    }
  ]);

  const deliveryFee = 5;
  const tax = 3;
  const discount = 10;

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const total = subtotal + deliveryFee + tax - discount;

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 flex items-center p-4 border-b shadow-sm">
        <button onClick={() => setPage("home")} className="p-2 mr-2">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Shopping Cart</h1>
        <span className="text-gray-500">{cartItems.length} items</span>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-24"> {/* Added padding at bottom for checkout button */}
        {/* Delivery Address */}
        <div className="bg-white p-4 mx-4 mt-4 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold flex items-center">
              <MapPin className="w-5 h-5 text-amber-600 mr-2" />
              Delivery Address
            </h2>
            <button className="text-amber-600 text-sm font-medium">Change</button>
          </div>
          <p className="text-gray-600 text-sm">123 Coffee Street, Jakarta 12345</p>
          <p className="text-gray-600 text-sm">+62 812-3456-7890</p>
        </div>

        {/* Cart Items */}
        <div className="mx-4 mt-4">
          {cartItems.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm mb-3">
              <div className="flex">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                
                <div className="ml-4 flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-semibold">{item.name}</h3>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {item.size && (
                    <p className="text-gray-500 text-sm mt-1">Size: {item.size}</p>
                  )}
                  
                  {item.customizations && item.customizations.length > 0 && (
                    <div className="mt-1">
                      {item.customizations.map((custom, index) => (
                        <span key={index} className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full mr-1">
                          +{custom}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center mt-3">
                    <div className="flex items-center border rounded-lg">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-gray-600"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3 py-1 text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-gray-600"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <p className="text-amber-600 font-bold">{item.price * item.quantity}K</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white mx-4 mt-4 p-4 rounded-xl shadow-sm">
          <h2 className="font-semibold mb-4">Order Summary</h2>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span>{subtotal}K</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery Fee</span>
              <span>{deliveryFee}K</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Tax</span>
              <span>{tax}K</span>
            </div>
            
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-{discount}K</span>
            </div>
            
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-amber-600">{total}K</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white mx-4 mt-4 p-4 rounded-xl shadow-sm mb-4">
          <h2 className="font-semibold mb-3">Payment Method</h2>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            <button className="flex items-center justify-center px-4 py-2 bg-amber-100 text-amber-700 rounded-lg min-w-[120px]">
              <CreditCard className="w-4 h-4 mr-2" />
              <span className="text-sm">Credit Card</span>
            </button>
            <button className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg min-w-[120px]">
              <span className="text-sm">E-Wallet</span>
            </button>
            <button className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg min-w-[120px]">
              <span className="text-sm">Cash</span>
            </button>
          </div>
        </div>
      </div>

      {/* Checkout Button - Fixed at bottom but not overlapping content */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t shadow-lg">
        <div className="flex justify-between items-center mb-3">
          <span className="text-gray-600">Total Payment</span>
          <span className="text-lg font-bold text-amber-600">{total}K</span>
        </div>
        <button
          onClick={() => setPage("confirm")}
          className="w-full bg-amber-500 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-amber-600 transition-colors"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );
}

export default Cart;
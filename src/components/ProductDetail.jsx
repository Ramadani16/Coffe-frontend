import { ArrowLeft, ShoppingCart, Heart, Star, Minus, Plus } from "lucide-react";
import { useState } from "react";

export default function ProductDetail({ onNavigate }) {
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedSize, setSelectedSize] = useState("medium");

  const product = {
    id: 1,
    name: "Espresso",
    price: 25,
    currency: "K",
    description: "Strong and rich coffee made by forcing a small amount of nearly boiling water through finely-ground coffee beans. Perfect for those who appreciate a bold coffee experience.",
    rating: 4.8,
    reviewCount: 142,
    preparationTime: "3-5 minutes",
    calories: "5 cal",
    ingredients: ["Finely ground coffee beans", "Hot water"],
    sizes: [
      { id: "small", name: "Small", price: 20 },
      { id: "medium", name: "Medium", price: 25 },
      { id: "large", name: "Large", price: 30 }
    ],
    customizations: [
      { id: "extra-shot", name: "Extra Espresso Shot", price: 5 },
      { id: "whipped-cream", name: "Whipped Cream", price: 3 },
      { id: "caramel-syrup", name: "Caramel Syrup", price: 4 }
    ],
    nutrition: {
      caffeine: "80mg",
      sugar: "0g",
      fat: "0g"
    }
  };

  const relatedProducts = [
    { id: 2, name: "Cappuccino", price: "30K", img: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=150&h=150&fit=crop" },
    { id: 3, name: "Latte", price: "28K", img: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=150&h=150&fit=crop" },
    { id: 4, name: "Mocha", price: "32K", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=150&h=150&fit=crop" }
  ];

  const selectedSizeObj = product.sizes.find(size => size.id === selectedSize);
  const totalPrice = (selectedSizeObj.price * quantity);

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 flex justify-between items-center p-4 border-b">
        <button onClick={() => onNavigate("home")} className="p-2">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">Product Detail</h1>
        <button onClick={() => onNavigate("cart")} className="p-2 relative">
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            3
          </span>
        </button>
      </div>

      {/* Product Image */}
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=400&fit=crop"
          alt="Espresso"
          className="w-full h-80 object-cover"
        />
        <button 
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md"
        >
          <Heart className={`w-6 h-6 ${isLiked ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">{product.name}</h2>
            <div className="flex items-center mt-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} 
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 ml-2">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
          </div>
          <span className="text-2xl font-bold text-amber-600">{totalPrice}{product.currency}</span>
        </div>

        <p className="text-gray-600 mt-4">{product.description}</p>

        {/* Size Selection */}
        <div className="mt-6">
          <h3 className="font-semibold text-lg">Size</h3>
          <div className="flex space-x-3 mt-2">
            {product.sizes.map(size => (
              <button
                key={size.id}
                onClick={() => setSelectedSize(size.id)}
                className={`px-4 py-2 rounded-lg border ${
                  selectedSize === size.id 
                    ? "border-amber-500 bg-amber-50 text-amber-700" 
                    : "border-gray-300 text-gray-700"
                }`}
              >
                {size.name} (+{size.price}{product.currency})
              </button>
            ))}
          </div>
        </div>

        {/* Customizations */}
        <div className="mt-6">
          <h3 className="font-semibold text-lg">Add-ons (Optional)</h3>
          <div className="space-y-2 mt-2">
            {product.customizations.map(item => (
              <label key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <input type="checkbox" className="w-4 h-4 text-amber-600 rounded" />
                  <span className="ml-3">{item.name}</span>
                </div>
                <span className="text-amber-600">+{item.price}{product.currency}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Nutrition Info */}
        <div className="mt-6">
          <h3 className="font-semibold text-lg">Nutrition Information</h3>
          <div className="grid grid-cols-3 gap-4 mt-2 text-center">
            <div className="bg-amber-50 p-3 rounded-lg">
              <p className="text-sm text-gray-600">Caffeine</p>
              <p className="font-semibold">{product.nutrition.caffeine}</p>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg">
              <p className="text-sm text-gray-600">Sugar</p>
              <p className="font-semibold">{product.nutrition.sugar}</p>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg">
              <p className="text-sm text-gray-600">Fat</p>
              <p className="font-semibold">{product.nutrition.fat}</p>
            </div>
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="flex justify-between items-center mt-8 mb-6">
          <div className="flex items-center border rounded-lg">
            <button onClick={decrementQuantity} className="p-3">
              <Minus className="w-5 h-5" />
            </button>
            <span className="px-4 py-2">{quantity}</span>
            <button onClick={incrementQuantity} className="p-3">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          
          <button
            onClick={() => onNavigate("cart")}
            className="flex-1 ml-4 bg-amber-500 text-white py-3 rounded-lg font-semibold flex items-center justify-center"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Add to Cart • {totalPrice}{product.currency}
          </button>
        </div>
      </div>

      {/* Related Products */}
      <div className="px-4 pb-8">
        <h3 className="font-semibold text-lg mb-4">You might also like</h3>
        <div className="grid grid-cols-3 gap-3">
          {relatedProducts.map(product => (
            <div 
              key={product.id} 
              className="bg-gray-50 rounded-lg overflow-hidden cursor-pointer"
              onClick={() => onNavigate("detail")}
            >
              <img src={product.img} alt={product.name} className="w-full h-20 object-cover" />
              <div className="p-2">
                <p className="text-sm font-medium truncate">{product.name}</p>
                <p className="text-amber-600 font-bold text-xs">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
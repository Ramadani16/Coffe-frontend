import { ShoppingCart, Star, Clock, ChevronRight, Award, Flame, Search, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPromoIndex, setCurrentPromoIndex] = useState(0);
  
  const categories = [
    { id: "all", name: "All Coffees" },
    { id: "hot", name: "Hot Coffee" },
    { id: "cold", name: "Cold Coffee" },
    { id: "pastry", name: "Pastries" }
  ];

  // Promo Slider Data
  const promos = [
    {
      id: 1,
      title: "Buy 1 Get 1 Free",
      description: "Every Friday from 2PM - 5PM",
      image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=200&fit=crop",
      bgColor: "bg-gradient-to-r from-[#8b5a2b] to-[#a86a3d]"
    },
    {
      id: 2,
      title: "Happy Hour",
      description: "50% off all beverages from 3PM - 5PM",
      image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=400&h=200&fit=crop",
      bgColor: "bg-gradient-to-r from-[#7d6e5d] to-[#9c8c7c]"
    },
    {
      id: 3,
      title: "Weekend Special",
      description: "Free pastry with any large coffee purchase",
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=200&fit=crop",
      bgColor: "bg-gradient-to-r from-[#3c2a1e] to-[#5a483a]"
    }
  ];

  // Best Selling Products Data
  const bestSellingProducts = [
    { 
      id: 101, 
      name: "Caramel Macchiato", 
      price: "35K", 
      category: "hot",
      rating: 4.9,
      prepTime: "5-7 min",
      sold: 128,
      isBestSeller: true,
      img: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=200&h=200&fit=crop" 
    },
    { 
      id: 102, 
      name: "Iced Vanilla Latte", 
      price: "32K", 
      category: "cold",
      rating: 4.8,
      prepTime: "3-5 min",
      sold: 115,
      isBestSeller: true,
      img: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=200&h=200&fit=crop" 
    },
    { 
      id: 103, 
      name: "Double Chocolate Muffin", 
      price: "22K", 
      category: "pastry",
      rating: 4.7,
      prepTime: "1 min",
      sold: 98,
      isTrending: true,
      img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=200&h=200&fit=crop" 
    },
    { 
      id: 104, 
      name: "Signature Cold Brew", 
      price: "38K", 
      category: "cold",
      rating: 4.9,
      prepTime: "2-4 min",
      sold: 87,
      isTrending: true,
      img: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=200&h=200&fit=crop" 
    }
  ];

  const products = [
    { 
      id: 1, 
      name: "Espresso", 
      price: "25K", 
      category: "hot",
      rating: 4.8,
      prepTime: "3-5 min",
      img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&h=200&fit=crop" 
    },
    { 
      id: 2, 
      name: "Cappuccino", 
      price: "30K", 
      category: "hot",
      rating: 4.7,
      prepTime: "4-6 min",
      img: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=200&h=200&fit=crop" 
    },
    { 
      id: 3, 
      name: "Iced Americano", 
      price: "28K", 
      category: "cold",
      rating: 4.5,
      prepTime: "2-4 min",
      img: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=200&h=200&fit=crop" 
    },
    { 
      id: 4, 
      name: "Vanilla Latte", 
      price: "32K", 
      category: "hot",
      rating: 4.7,
      prepTime: "4-6 min",
      img: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=200&h=200&fit=crop" 
    },
    { 
      id: 5, 
      name: "Mocha Frappé", 
      price: "38K", 
      category: "cold",
      rating: 4.6,
      prepTime: "6-8 min",
      img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&h=200&fit=crop" 
    },
    { 
      id: 6, 
      name: "Croissant", 
      price: "20K", 
      category: "pastry",
      rating: 4.4,
      prepTime: "1-2 min",
      img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=200&h=200&fit=crop" 
    },
    { 
      id: 7, 
      name: "Blueberry Muffin", 
      price: "18K", 
      category: "pastry",
      rating: 4.3,
      prepTime: "1 min",
      img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop" 
    }
  ];

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  // Auto-rotate promos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromoIndex((prevIndex) => 
        prevIndex === promos.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [promos.length]);

  const nextPromo = () => {
    setCurrentPromoIndex((prevIndex) => 
      prevIndex === promos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevPromo = () => {
    setCurrentPromoIndex((prevIndex) => 
      prevIndex === 0 ? promos.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] p-4">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#3c2a1e]">SubCoffee</h1>
          <p className="text-[#7d6e5d]">Discover your perfect brew</p>
        </div>
        <button 
          onClick={() => onNavigate("cart")}
          className="relative p-2 bg-[#e6ded0] rounded-full transition-colors hover:bg-[#d9d0c1]"
        >
          <ShoppingCart className="w-6 h-6 text-[#8b5a2b]" />
          <span className="absolute -top-1 -right-1 bg-[#8b5a2b] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            3
          </span>
        </button>
      </header>

      {/* Location Bar */}
      <div className="bg-[#e6ded0] p-3 rounded-xl mb-6 flex items-center">
        <MapPin className="w-5 h-5 text-[#8b5a2b] mr-2" />
        <div>
          <p className="text-sm font-medium text-[#3c2a1e]">Delivery to</p>
          <p className="text-xs text-[#7d6e5d]">123 Coffee Street, Jakarta</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="w-5 h-5 text-[#7d6e5d] absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search coffee or pastry..."
            className="w-full p-3 pl-10 bg-white rounded-xl border border-[#d9d0c1] focus:outline-none focus:ring-2 focus:ring-[#8b5a2b] focus:border-transparent text-[#3c2a1e]"
          />
        </div>
      </div>

      {/* Promo Slider */}
      <div className="mb-6 relative rounded-xl overflow-hidden shadow-md">
        <div className="relative h-40">
          {promos.map((promo, index) => (
            <div
              key={promo.id}
              className={`absolute inset-0 transition-opacity duration-700 flex ${promo.bgColor} ${
                index === currentPromoIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="flex-1 p-4 flex flex-col justify-center text-white">
                <h3 className="font-bold text-lg mb-1">{promo.title}</h3>
                <p className="text-sm mb-3">{promo.description}</p>
                <button className="bg-white text-[#8b5a2b] text-xs font-semibold px-3 py-1 rounded-full w-fit">
                  Claim Now
                </button>
              </div>
              <div className="w-2/5">
                <img 
                  src={promo.image} 
                  alt={promo.title}
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
          ))}
        </div>
        
        {/* Navigation Dots */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center space-x-2">
          {promos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPromoIndex(index)}
              className={`w-2 h-2 rounded-full ${
                index === currentPromoIndex ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Best Selling Products Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Award className="w-6 h-6 text-[#8b5a2b] mr-2" />
            <h2 className="text-xl font-bold text-[#3c2a1e]">Best Sellers</h2>
          </div>
          <button className="text-[#8b5a2b] text-sm font-medium flex items-center hover:text-[#3c2a1e] transition-colors">
            View All
            <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {bestSellingProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative border border-[#e6ded0] cursor-pointer"
              onClick={() => onNavigate("detail")}
            >
              {/* Badge */}
              {product.isBestSeller && (
                <div className="absolute top-2 left-2 bg-[#8b5a2b] text-white text-xs px-2 py-1 rounded-full flex items-center z-10">
                  <Award className="w-3 h-3 mr-1" />
                  Best Seller
                </div>
              )}
              {product.isTrending && (
                <div className="absolute top-2 left-2 bg-[#a86a3d] text-white text-xs px-2 py-1 rounded-full flex items-center z-10">
                  <Flame className="w-3 h-3 mr-1" />
                  Trending
                </div>
              )}

              {/* Sold Count */}
              <div className="absolute top-2 right-2 bg-[#f8f5f0] text-[#8b5a2b] text-xs px-2 py-1 rounded-full">
                {product.sold}+ sold
              </div>

              <img 
                src={product.img} 
                alt={product.name} 
                className="w-full h-32 object-cover" 
              />
              
              <div className="p-3">
                <h3 className="font-semibold text-[#3c2a1e] text-sm mb-1 truncate">{product.name}</h3>
                
                <div className="flex items-center mb-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-[#8b5a2b] text-[#8b5a2b]" : "text-[#d9d0c1]"}`} 
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#7d6e5d] ml-1">{product.rating}</span>
                </div>
                
                <div className="flex items-center text-[#7d6e5d] text-xs mb-2">
                  <Clock className="w-3 h-3 mr-1" />
                  {product.prepTime}
                </div>
                
                <div className="flex justify-between items-center">
                  <p className="text-[#8b5a2b] font-bold">{product.price}</p>
                  <button className="text-[#8b5a2b] bg-[#f8f5f0] p-1 rounded-lg hover:bg-[#e6ded0] transition-colors">
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto space-x-3 mb-6 pb-2 hide-scrollbar">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              selectedCategory === category.id 
                ? 'bg-[#8b5a2b] text-white shadow-md' 
                : 'bg-white text-[#7d6e5d] border border-[#e6ded0] hover:bg-[#f8f5f0]'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* All Products Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-[#e6ded0] cursor-pointer"
            onClick={() => onNavigate("detail")}
          >
            <div className="relative">
              <img 
                src={product.img} 
                alt={product.name} 
                className="w-full h-40 object-cover" 
              />
              <div className="absolute top-2 right-2 bg-[#f8f5f0] text-[#8b5a2b] text-xs px-2 py-1 rounded-full flex items-center">
                <Star className="w-3 h-3 fill-[#8b5a2b] text-[#8b5a2b] mr-1" />
                {product.rating}
              </div>
            </div>
            
            <div className="p-3">
              <h2 className="font-semibold text-[#3c2a1e] mb-1">{product.name}</h2>
              
              <div className="flex items-center text-[#7d6e5d] text-xs mb-2">
                <Clock className="w-3 h-3 mr-1" />
                {product.prepTime}
              </div>
              
              <div className="flex justify-between items-center">
                <p className="text-[#8b5a2b] font-bold">{product.price}</p>
                <button className="text-[#8b5a2b] bg-[#f8f5f0] p-1 rounded-lg hover:bg-[#e6ded0] transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
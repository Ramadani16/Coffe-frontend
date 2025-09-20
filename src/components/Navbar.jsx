import { Home, MessageCircle, Coffee, ShoppingCart, User } from "lucide-react";
import { useState, useEffect } from "react";

function Navbar({ setPage, currentPage }) {
  const [activeTab, setActiveTab] = useState(currentPage);

  useEffect(() => {
    setActiveTab(currentPage);
  }, [currentPage]);

  const navItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "chat", icon: MessageCircle, label: "Chat" },
    { id: "product", icon: Coffee, label: "Products" },
    { id: "cart", icon: ShoppingCart, label: "Orders" },
    { id: "profile", icon: User, label: "Profile" }
  ];

  const handleNavigation = (page) => {
    setPage(page);
    setActiveTab(page);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg flex justify-around items-center py-3 border-t border-gray-100 z-50">
      {navItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => handleNavigation(item.id)}
            className={`flex flex-col items-center justify-center w-16 transition-all duration-300 ${
              isActive ? "text-amber-600" : "text-gray-400"
            }`}
          >
            <div className={`relative p-2 rounded-full transition-all duration-300 ${
              isActive ? "bg-amber-100" : ""
            }`}>
              <IconComponent 
                className={`w-5 h-5 ${isActive ? "scale-110" : ""}`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              {isActive && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-500 rounded-full"></div>
              )}
            </div>
            <span className={`text-xs mt-1 transition-all duration-300 ${
              isActive ? "font-semibold scale-105" : "font-medium"
            }`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default Navbar;
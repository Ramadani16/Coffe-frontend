import { ArrowLeft, Settings, Heart, Clock, MapPin, CreditCard, HelpCircle, LogOut, Edit3 } from "lucide-react";
import { useState } from "react";

function Profile({ setPage }) {
  const [activeTab, setActiveTab] = useState("orders");

  const user = {
    name: "Ramadani",
    email: "danigaje@gmail.com",
    phone: "+62 812-3456-7890",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    joinedDate: "January 2023",
    favoriteDrink: "Cappuccino"
  };

  const orders = [
    {
      id: 1,
      items: ["Espresso", "Croissant"],
      total: 45,
      status: "Completed",
      date: "Today, 10:30 AM"
    },
    {
      id: 2,
      items: ["Vanilla Latte", "Blueberry Muffin"],
      total: 50,
      status: "Completed",
      date: "Yesterday, 3:15 PM"
    },
    {
      id: 3,
      items: ["Caramel Macchiato", "Chocolate Cookie"],
      total: 42,
      status: "Cancelled",
      date: "Oct 12, 2023"
    }
  ];

  const addresses = [
    {
      id: 1,
      name: "Home",
      address: "123 Coffee Street, Jakarta 12345",
      isDefault: true
    },
    {
      id: 2,
      name: "Office",
      address: "456 Business Avenue, Jakarta 67890",
      isDefault: false
    }
  ];

  const menuItems = [
    { icon: Clock, label: "Order History", tab: "orders" },
    { icon: MapPin, label: "Addresses", tab: "addresses" },
    { icon: CreditCard, label: "Payment Methods", tab: "payments" },
    { icon: Heart, label: "Favorites", tab: "favorites" },
    { icon: HelpCircle, label: "Help & Support", tab: "help" },
    { icon: Settings, label: "Settings", tab: "settings" }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white p-4">
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => setPage("home")} className="p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">My Profile</h1>
          <button className="p-2">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* User Info */}
        <div className="flex items-center">
          <div className="relative">
            <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
            <button className="absolute bottom-0 right-0 bg-amber-500 text-white p-1 rounded-full">
              <Edit3 className="w-3 h-3" />
            </button>
          </div>
          <div className="ml-4">
            <h2 className="font-bold text-lg">{user.name}</h2>
            <p className="text-gray-600 text-sm">{user.email}</p>
            <p className="text-gray-600 text-sm">Member since {user.joinedDate}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 p-4 bg-white mt-2">
        <div className="text-center p-3">
          <p className="font-bold text-lg">12</p>
          <p className="text-gray-600 text-sm">Orders</p>
        </div>
        <div className="text-center p-3">
          <p className="font-bold text-lg">5</p>
          <p className="text-gray-600 text-sm">Favorites</p>
        </div>
        <div className="text-center p-3">
          <p className="font-bold text-lg">2</p>
          <p className="text-gray-600 text-sm">Addresses</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="bg-white mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`w-full flex items-center p-4 border-b ${
                activeTab === item.tab ? "bg-amber-50" : ""
              }`}
            >
              <Icon className="w-5 h-5 text-gray-600 mr-3" />
              <span className="flex-1 text-left">{item.label}</span>
              <ArrowLeft className="w-4 h-4 text-gray-400 transform rotate-180" />
            </button>
          );
        })}
      </div>

      {/* Content based on active tab */}
      <div className="p-4">
        {activeTab === "orders" && (
          <div className="space-y-3">
            <h3 className="font-semibold text-lg mb-3">Recent Orders</h3>
            {orders.map(order => (
              <div key={order.id} className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">Order #{order.id}</p>
                    <p className="text-gray-600 text-sm">{order.items.join(", ")}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    order.status === "Completed" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-3">
                  <p className="text-gray-600 text-sm">{order.date}</p>
                  <p className="font-bold text-amber-600">{order.total}K</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "addresses" && (
          <div className="space-y-3">
            <h3 className="font-semibold text-lg mb-3">Saved Addresses</h3>
            {addresses.map(address => (
              <div key={address.id} className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-semibold">{address.name}</p>
                  {address.isDefault && (
                    <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-3">{address.address}</p>
                <div className="flex space-x-3">
                  <button className="text-amber-600 text-sm font-medium">Edit</button>
                  {!address.isDefault && (
                    <button className="text-red-600 text-sm font-medium">Delete</button>
                  )}
                </div>
              </div>
            ))}
            <button className="w-full bg-amber-500 text-white py-3 rounded-xl font-semibold mt-4">
              Add New Address
            </button>
          </div>
        )}
{activeTab === "settings" && (
  <div className="space-y-3">
    <h3 className="font-semibold text-lg mb-3">Settings</h3>

    {/* Ganti Password */}
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h4 className="font-semibold mb-2">Change Password</h4>
      <button className="w-full bg-amber-500 text-white py-2 rounded-lg text-sm">
        Update Password
      </button>
    </div>

    {/* Notifications */}
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h4 className="font-semibold mb-2">Notifications</h4>
      <label className="flex items-center space-x-2">
        <input type="checkbox" defaultChecked className="w-4 h-4" />
        <span>Email Notifications</span>
      </label>
      <label className="flex items-center space-x-2 mt-2">
        <input type="checkbox" defaultChecked className="w-4 h-4" />
        <span>Push Notifications</span>
      </label>
    </div>

    {/* Dark Mode */}
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h4 className="font-semibold mb-2">Appearance</h4>
      <button className="w-full bg-gray-100 py-2 rounded-lg text-sm">
        Toggle Dark Mode
      </button>
    </div>
  </div>
)}

        {/* Add other tab contents here */}
      </div>

      {/* Logout Button */}
      <div className="p-4">
        <button className="w-full flex items-center justify-center p-4 bg-white rounded-xl shadow-sm text-red-600 font-semibold">
          <LogOut className="w-5 h-5 mr-2" />
          Log Out
        </button>
      </div>
    </div>
  );
}

export default Profile;
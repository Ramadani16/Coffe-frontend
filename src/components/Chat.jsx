import { ArrowLeft, Search, Send, MoreVertical } from "lucide-react";
import { useState } from "react";

function Chat({ setPage }) {
  const [activeChat, setActiveChat] = useState(null);
  const [message, setMessage] = useState("");
  
  const chats = [
    {
      id: 1,
      name: "Coffee Support",
      lastMessage: "How can I help with your order?",
      time: "10:30 AM",
      unread: 0,
      avatar: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=50&h=50&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Order Team",
      lastMessage: "Your order is on the way!",
      time: "Yesterday",
      unread: 2,
      avatar: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=50&h=50&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Promo Updates",
      lastMessage: "New buy 1 get 1 free promo!",
      time: "2 days ago",
      unread: 0,
      avatar: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=50&h=50&fit=crop&crop=face"
    }
  ];

  const messages = {
    1: [
      { id: 1, text: "Hello! How can I help you today?", sender: "them", time: "10:25 AM" },
      { id: 2, text: "I'd like to ask about my espresso order", sender: "me", time: "10:26 AM" },
      { id: 3, text: "Sure! What would you like to know?", sender: "them", time: "10:28 AM" },
      { id: 4, text: "When will it be delivered?", sender: "me", time: "10:29 AM" },
      { id: 5, text: "Your order will arrive in 15-20 minutes", sender: "them", time: "10:30 AM" }
    ],
    2: [
      { id: 1, text: "Your order #1234 has been confirmed", sender: "them", time: "09:15 AM" },
      { id: 2, text: "The barista is preparing your drinks now", sender: "them", time: "09:20 AM" },
      { id: 3, text: "Your order is on the way!", sender: "them", time: "09:25 AM" },
      { id: 4, text: "Great! Thanks for the update", sender: "me", time: "09:26 AM" }
    ],
    3: [
      { id: 1, text: "Special promotion this weekend!", sender: "them", time: "Yesterday" },
      { id: 2, text: "Buy 1 get 1 free on all espresso drinks", sender: "them", time: "Yesterday" },
      { id: 3, text: "From 2PM to 5PM only", sender: "them", time: "Yesterday" }
    ]
  };

  const sendMessage = () => {
    if (message.trim() === "") return;
    
    // In a real app, you would send the message to a server
    setMessage("");
  };

  if (activeChat) {
    const chat = chats.find(c => c.id === activeChat);
    const chatMessages = messages[activeChat];

    return (
      <div className="bg-white min-h-screen flex flex-col">
        {/* Chat Header */}
        <div className="sticky top-0 bg-white z-10 flex items-center p-4 border-b">
          <button onClick={() => setActiveChat(null)} className="p-2 mr-3">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full" />
          <div className="ml-3 flex-1">
            <h2 className="font-semibold">{chat.name}</h2>
            <p className="text-xs text-gray-500">Online</p>
          </div>
          <button className="p-2">
            <MoreVertical className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {chatMessages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  msg.sender === "me"
                    ? "bg-amber-500 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none shadow-sm"
                }`}
              >
                <p>{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.sender === "me" ? "text-amber-100" : "text-gray-500"}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="sticky bottom-0 bg-white border-t p-3">
          <div className="flex items-center">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 border border-gray-300 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              onClick={sendMessage}
              disabled={message.trim() === ""}
              className="ml-2 bg-amber-500 text-white p-2 rounded-full disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 p-4 border-b">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Messages</h1>
          <button onClick={() => setPage("home")} className="p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="divide-y">
        {chats.map(chat => (
          <div
            key={chat.id}
            onClick={() => setActiveChat(chat.id)}
            className="p-4 flex items-center cursor-pointer hover:bg-gray-50"
          >
            <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full" />
            <div className="ml-3 flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">{chat.name}</h3>
                <span className="text-xs text-gray-500">{chat.time}</span>
              </div>
              <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
            </div>
            {chat.unread > 0 && (
              <span className="bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {chat.unread}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chat;
import { useState } from "react";
import Splash from "./components/Splash";
import Login from "./components/Login";
import Home from "./components/Home";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import ConfirmOrder from "./components/ConfirmOrder";
import Chat from "./components/Chat";       // ⬅️ baru
import Profile from "./components/Profile"; // ⬅️ baru
import Navbar from "./components/Navbar";

function App() {
  const [page, setPage] = useState("splash");

  const renderPage = () => {
    switch (page) {
      case "splash":
        return <Splash onNext={() => setPage("login")} />;
      case "login":
        return <Login onNext={() => setPage("home")} />;
      case "home":
        return <Home onNavigate={setPage} />;
      case "detail":
        return <ProductDetail onNavigate={setPage} />;
      case "cart":
        return <Cart onNavigate={setPage} />;
      case "confirm":
        return <ConfirmOrder onNavigate={setPage} />;
      case "chat":
        return <Chat onNavigate={setPage} />;        // ⬅️ baru
      case "profile":
        return <Profile onNavigate={setPage} />;    // ⬅️ baru
      default:
        return <Splash onNext={() => setPage("login")} />;
    }
  };

  const hideNavbar = page === "splash" || page === "login";

  return (
    <div className="min-h-screen pb-16">
      {renderPage()}
      {!hideNavbar && <Navbar setPage={setPage} />}
    </div>
  );
}

export default App;

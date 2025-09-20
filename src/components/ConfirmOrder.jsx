export default function ConfirmOrder({ onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 p-4">
      <h2 className="text-2xl font-bold mb-4">Order Confirmed 🎉</h2>
      <p className="text-gray-600 mb-6">Thank you for your purchase!</p>
      <button
        onClick={() => onNavigate("home")}
        className="px-6 py-2 bg-amber-500 text-white rounded-lg"
      >
        Back to Home
      </button>
    </div>
  );
}

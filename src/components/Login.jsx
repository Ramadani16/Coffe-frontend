import { Coffee, Eye, EyeOff, Mail, Lock, Facebook, Github } from "lucide-react";
import { useState } from "react";

export default function Login({ onNext }) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-md">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-[#8b5a2b] to-[#a86a3d] p-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-3 rounded-full">
              <Coffee className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-white/90">Sign in to your SubCoffee account</p>
        </div>

        {/* Form Section */}
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="mb-4">
              <label className="block text-[#3c2a1e] text-sm font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-[#7d6e5d] absolute left-3 top-3" />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-[#e6ded0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5a2b] focus:border-transparent text-[#3c2a1e]"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-6">
              <label className="block text-[#3c2a1e] text-sm font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-[#7d6e5d] absolute left-3 top-3" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-12 py-3 border border-[#e6ded0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5a2b] focus:border-transparent text-[#3c2a1e]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-[#7d6e5d] hover:text-[#8b5a2b]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex justify-between items-center mb-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-[#8b5a2b] border-[#e6ded0] rounded focus:ring-[#8b5a2b]"
                />
                <span className="ml-2 text-sm text-[#7d6e5d]">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[#8b5a2b] hover:text-[#3c2a1e] transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#8b5a2b] to-[#a86a3d] text-white py-3 rounded-lg font-semibold hover:from-[#7a4a1b] hover:to-[#975a2d] transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-[#e6ded0]"></div>
            <span className="px-3 text-sm text-[#7d6e5d]">Or continue with</span>
            <div className="flex-1 border-t border-[#e6ded0]"></div>
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="flex items-center justify-center px-4 py-2 border border-[#e6ded0] rounded-lg hover:bg-[#f8f5f0] transition-colors">
              <Facebook className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-sm text-[#3c2a1e]">Facebook</span>
            </button>
           <button className="flex items-center justify-center px-4 py-2 border border-[#e6ded0] rounded-lg hover:bg-[#f8f5f0] transition-colors">
  <img 
    src="https://www.svgrepo.com/show/355037/google.svg" 
    alt="Google" 
    className="w-5 h-5 mr-2"
  />
  <span className="text-sm text-[#3c2a1e]">Google</span>
</button>
 
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-sm text-[#7d6e5d]">
              Don't have an account?{" "}
              <a href="#" className="text-[#8b5a2b] font-semibold hover:text-[#3c2a1e] transition-colors">
                Sign up
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f8f5f0] p-4 text-center">
          <p className="text-xs text-[#7d6e5d]">
            © 2024 SubCoffee. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
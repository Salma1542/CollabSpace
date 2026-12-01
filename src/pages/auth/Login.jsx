import { useState } from "react";
import AuthCard from "../../components/auth/AuthCard";
import AuthDivider from "../../components/auth/AuthDivider";
import AuthInput from "../../components/auth/AuthInput";
import AuthLayout from "../../components/auth/AuthLayout";
import GoogleButton from "../../components/auth/GoogleButton";
import "../../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../services/authService";
import { saveToken, saveUser } from "../../services/tokenService";
export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const navigate=useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const response = await login(formData);
      console.log("Login Response:", response.data);
      console.log("Admin User:", response.data.data.user);
      saveToken(response.data.data.token)
      saveUser(response.data.data.user)
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <AuthLayout>
        <AuthCard title="Sign In">
          <p>Welcome back, you’ve been missed!</p>
          <GoogleButton />
          <AuthDivider />
          <form onSubmit={handleSubmit}>
            <AuthInput
              label="Email"
              name="email"
              type="email"
              placehoder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <AuthInput
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <div className="login-options">
              <label>
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                Remember Me
              </label>
<Link to="/forgot-password">Forgot Password?</Link>
            </div>
            {error && <p className="error-message">{error}</p>}
            <button type="submit" disabled={loading}>
                  {loading ? "Logging in..." : "Log In"}
   
            </button>
          </form>
          <p>
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>
        </AuthCard>
      </AuthLayout>
    </>
  );
}

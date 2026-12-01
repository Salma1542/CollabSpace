import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import GoogleButton from "../../components/auth/GoogleButton";
import AuthDivider from "../../components/auth/AuthDivider";
import AuthInput from "../../components/auth/AuthInput";
import "../../styles/auth.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { register } from "../../services/authService";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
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
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const response = await register(formData);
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
    <AuthLayout>
      <AuthCard title="Create Account">
        <p>Connect with every application!</p>
        <GoogleButton />
        <AuthDivider />
        <form onSubmit={handleSubmit}>
          <AuthInput
            label="Full Name"
            type="text"
            placehoder="Full Name"
            name="name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <AuthInput
            label="Email"
            type="email"
            placehoder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <AuthInput
            label="Password"
            type="password"
            placehoder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <AuthInput
            label="Confirm Password"
            name="password_confirmation"
            type="password"
            placeholder="Confirm Password"
            value={formData.password_confirmation}
            onChange={handleChange}
            required
          />
          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>
          </div>
{error && <p className="error-message">{error}</p>}

<button type="submit" disabled={loading}>
  {loading ? "Creating Account..." : "Sign Up"}
</button>        </form>

        <p>
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}

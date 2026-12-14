
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Pill } from "lucide-react";
import api from "../services/api";

const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]{2,50}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^.{8,}$/;

const initialFormData = {
  first_name: "",
  last_name: "",
  email: "",
  address: "",
  password: "",
  confirmPassword: ""
};

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setError("");
  };

  const validate = () => {
    const newErrors = {};
    const firstName = formData.first_name.trim();
    const lastName = formData.last_name.trim();
    const email = formData.email.trim();
    const password = formData.password;

    if (!firstName) {
      newErrors.first_name = "First name is required";
    } else if (!nameRegex.test(firstName)) {
      newErrors.first_name = "Please enter a valid first name";
    }

    if (!lastName) {
      newErrors.last_name = "Last name is required";
    } else if (!nameRegex.test(lastName)) {
      newErrors.last_name = "Please enter a valid last name";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validate()) return;

    try {
      setLoading(true);

      await api.post("/customers/register", {
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        email: formData.email.trim().toLowerCase(),
        address: formData.address.trim(),
        password: formData.password
      });

      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full p-3 rounded-lg border outline-none text-slate-700 transition ${errors[field]
      ? "border-red-400"
      : "border-slate-200 focus:border-teal-500"
    }`;

  return (
    <div className="min-h-screen  flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-teal-100 shadow-lg p-8 sm:p-10 rounded-2xl w-full max-w-md"
      >

        <h1 className="text-3xl font-bold text-slate-800 text-center mb-2">
          Create Account
        </h1>

        <div className="flex gap-3 mb-5">
          <div className="w-1/2">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              First name
            </label>

            <input
              type="text"
              name="first_name"
              placeholder="First name"
              value={formData.first_name}
              onChange={handleChange}
              className={inputClass("first_name")}
            />

            {errors.first_name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.first_name}
              </p>
            )}
          </div>

          <div className="w-1/2">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Last name
            </label>

            <input
              type="text"
              name="last_name"
              placeholder="Last name"
              value={formData.last_name}
              onChange={handleChange}
              className={inputClass("last_name")}
            />

            {errors.last_name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.last_name}
              </p>
            )}
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Email address
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass("email")}
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Address
          </label>

          <input
            type="text"
            name="address"
            placeholder="Enter your address"
            value={formData.address}
            onChange={handleChange}
            className={inputClass("address")}
          />

          {errors.address && (
            <p className="text-red-500 text-sm mt-1">
              {errors.address}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Password
          </label>

          <div
            className={`flex items-center border rounded-lg ${errors.password
                ? "border-red-400"
                : "border-slate-200 focus-within:border-teal-500"
              }`}
          >
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 outline-none rounded-lg text-slate-700"
            />
          </div>

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Confirm password
          </label>

          <div
            className={`flex items-center border rounded-lg ${errors.confirmPassword
                ? "border-red-400"
                : "border-slate-200 focus-within:border-teal-500"
              }`}
          >
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full p-3 outline-none rounded-lg text-slate-700"
            />
          </div>

          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold p-3 rounded-lg transition disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="text-slate-500 text-center mt-6 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-teal-600 font-semibold hover:text-teal-700"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;

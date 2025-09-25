import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token); // save token
      localStorage.setItem("role", res.data.user.role);   // 👈 correct
      localStorage.setItem("username", res.data.user.username);

  
      navigate("/dashboard"); // redirect after login
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="d-flex items-center align-center justify-content-center  align-items-center min-h-screen bg-gray-85 vh-100">
        
      <form
        onSubmit={handleSubmit}
        className="bg-gray shadow-lg rounded-lg p-6 w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center ">Login</h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}
  <div class="mb-3">
     <label for="username" class="form-label"></label>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3 "
          required
          id="username"
        />
       </div>
       <div class="mb-3">
     <label for="username" class="form-label"></label>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-3"
          required
        />
</div>
        <button
          type="submit"
          className="btn btn-sm btn-primary w-full  text-white py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>

        <p className="text-sm mt-3 text-center">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-500">
            Signup
          </a>
        </p>
      </form>
    </div>
    
  );
};

export default LoginPage;

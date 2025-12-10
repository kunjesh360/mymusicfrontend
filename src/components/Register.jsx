// Register.js
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

// Zod validation schema
// const schema = z.object({
//   name: z.string().min(1, "Name is required"),
//   email: z.string().email("Invalid email address"),
//   password: z.string().min(7).
//       regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/,
//           "password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
//       ),
//   role: z.enum(["user", "admin"]).default("user"),
// });


 const schema = z.object({
    name:z.string().min(2),
    email: z.string().email(),
    role:z.enum(['user','creator']).default('user'),
    password:z.string().min(7).
    regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/,
        "password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
    )
    
});

export default function Register() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      role: "user",
    },
  });

  const onSubmit = async (data) => {
    setMessage("");
     setLoading(true); 
    try {
      const res = await axios.post("http://localhost:3000/api/user/create", data);
      setMessage(res.data.message);
    } catch (error) {
      setMessage(error?.response?.data?.message || "Something went wrong");
    }finally {
      setLoading(false); 
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="bg-[#121212] p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-3xl font-bold text-green-500 mb-6 text-center">
          Create Account
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              {...register("name")}
              placeholder="Name"
              className="w-full p-3 rounded bg-gray-800 text-white placeholder-gray-400"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("email")}
              placeholder="Email"
              type="email"
              className="w-full p-3 rounded bg-gray-800 text-white placeholder-gray-400"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("password")}
              placeholder="Password"
              type="password"
              className="w-full p-3 rounded bg-gray-800 text-white placeholder-gray-400"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

           <button
            type="submit"
            disabled={loading}
            className={`w-full font-semibold py-2 rounded ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600 text-black"
            }`}
          >
            {loading ? "Registering..." : "Register"}
          </button>

          {message && (
            <p className="text-center mt-3 text-sm text-gray-300">{message}</p>
          )}
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Page() {
  // ✅ kasih default value string kosong
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSignIn = async (e) => {
    e.preventDefault();

    if (email != "" && password != "") {
      setLoading(true);

      try {
        const res = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        console.log(res);
        

        if (res?.error) {
          alert("Email dan Password Salah!!!");
        } else {
          router.push("/admin");
        }
      } catch (error) {
        alert("Terjadi error");
        console.log(error);
      } finally {
        setLoading(false);
      }
    } else {
      setError("Harap Isi Semua Bagian");
    }
  };

  return (
    <section className="bg-slate-300 w-full h-screen">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen">

        <h1 className="mb-6 text-2xl font-semibold text-gray-900">
          Welcome To Login Page
        </h1>

        <div className="w-full bg-white rounded-lg shadow sm:max-w-md p-8">
          <h2 className="text-center mb-8 text-xl font-bold text-gray-900">
            Form Login
          </h2>

          <form className="space-y-5" onSubmit={handleSignIn}>

            {/* EMAIL */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Email
              </label>
              <input
                type="email"
                className="w-full p-2.5 border rounded-lg"
                placeholder="name@company.com"
                value={email} // ✅ penting
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                className="w-full p-2.5 border rounded-lg"
                placeholder="••••••••"
                value={password} // ✅ penting
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* SHOW PASSWORD */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                value={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
              />
              <label className="text-sm text-gray-600">
                Show Password
              </label>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700"
            >
              {loading ? "Loading..." : "Sign in"}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}
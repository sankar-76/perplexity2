import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { login } from "../service/auth.api";
import { useAuth } from "../hook/useAuth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ message: "", isError: false });

  const navigate = useNavigate();
  const { handelLogin } = useAuth();
  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus({ message: "", isError: false });

    try {
      const payload = { email, password };

      const response = await login(payload);

      // Update authentication state
      handelLogin(response.data);

      setStatus({
        message: response.message,
        isError: false,
      });

      navigate("/");
    } catch (error) {
      setStatus({
        message:
          error.response?.data?.message || "Login failed. Please try again.",
        isError: true,
      });
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-4 py-8 text-slate-100">
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-[30rem] w-[30rem] rounded-full bg-sky-300/30 blur-3xl" />
      </div>

      <section className="relative w-full max-w-sm rounded-2xl border border-blue-500/40 bg-slate-950/95 p-6 shadow-2xl shadow-blue-900/30 backdrop-blur-xl sm:p-8">
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Welcome back
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Sign in to your account
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Enter your details to continue.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-sm font-medium text-slate-200"
            >
              Email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-sm font-medium text-slate-200"
            >
              Password
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-sky-400 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:from-blue-500 hover:to-sky-300 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            Sign in
          </button>
          <p
            className={`min-h-5 text-center text-sm ${status.isError ? "text-red-400" : "text-sky-300"}`}
            aria-live="polite"
          >
            {status.message}
          </p>
        </form>

        <nav
          aria-label="Account navigation"
          className="mt-4 text-center text-sm text-slate-400"
        >
          <span>Don&apos;t have an account? </span>
          <Link
            to="/register"
            className="font-semibold text-sky-300 transition hover:text-sky-200"
          >
            Create one
          </Link>
        </nav>
      </section>
    </main>
  );
};

export default Login;

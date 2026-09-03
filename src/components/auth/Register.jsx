import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowUpRight,
  ArrowLeft,
  LoaderCircle,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppProvider";
import { toast } from "sonner";

const Register = () => {
  const { register } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await register(formdata);
      console.log(res);
      const email = res.data.user.email;
      localStorage.setItem('email',email)
      toast.success(res.data.message);
      setFormdata({ name: "", email: "", password: "" });
      navigate('/verify-email')
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gray-50 px-4 py-10 text-black dark:bg-black dark:text-white">
      <Link
        to="/"
        className="group absolute left-5 top-12 z-20 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black dark:text-gray-400 dark:hover:text-white sm:left-7 sm:top-7"
      >
        <ArrowLeft
          size={15}
          className="transition-transform group-hover:-translate-x-1"
        />
        Back to Home
      </Link>

      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-200/40 blur-3xl dark:bg-gray-800/20" />
      </div>

      <div className="relative z-10 w-full max-w-[410px] rounded-[28px] border border-gray-200 bg-white p-5 shadow-[0_20px_70px_rgba(0,0,0,0.08)] dark:border-gray-800 dark:bg-gray-950 sm:p-7">
        <div className="text-center">
          <h4 className="container-heading text-black dark:text-white">
            Create your account
          </h4>

          <p className="small-text mx-auto mt-2 max-w-[310px]">
            Create your Vocabfy account and start building your vocabulary.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          {/* NAME */}
          <div className="relative">
            <User
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={formdata.name}
              onChange={(e) =>
                setFormdata({ ...formdata, name: e.target.value })
              }
              placeholder="Name"
              required
              autoComplete="name"
              className="input pl-10"
            />
          </div>

          {/* EMAIL */}
          <div className="relative mt-2">
            <Mail
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="email"
              placeholder="Email"
              value={formdata.email}
              onChange={(e) =>
                setFormdata({ ...formdata, email: e.target.value })
              }
              required
              autoComplete="email"
              className="input pl-10"
            />
          </div>

          {/* PASSWORD */}
          <div className="relative mt-2">
            <Lock
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              value={formdata.password}
              onChange={(e) =>
                setFormdata({ ...formdata, password: e.target.value })
              }
              autoComplete="new-password"
              className="input pl-10 pr-11"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-black dark:hover:text-white"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-5 h-11 w-full rounded-lg"
          >
            {loading ? (
              <>
                {" "}
                <LoaderCircle className="h-5 w-5 animate-spin" /> Creating
                account...
              </>
            ) : (
              "Create Account"
            )}
            <ArrowUpRight size={15} />
          </button>

          {/* LOGIN LINK */}
          <p className="small-text mt-6 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-black transition hover:underline dark:text-white"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Register;

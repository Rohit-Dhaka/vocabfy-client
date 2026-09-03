import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  LoaderCircle,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useApp } from "../../context/AppProvider";

const ResetPassword = () => {
  const [formdata, setFormdata] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  // Separate states for both passwords
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { resetPassword } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const savedEmail = localStorage.getItem("email");

    if (!savedEmail) {
      navigate("/forgot-password");
      return;
    }

    setFormdata((prev) => ({
      ...prev,
      email: savedEmail,
    }));
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formdata.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (formdata.newPassword !== formdata.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await resetPassword(formdata);

      toast.success(
        res.data.message || "Password reset successfully"
      );

      localStorage.removeItem("email");

      navigate("/login");
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Failed to reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gray-50 px-4 py-10 text-black dark:bg-black dark:text-white">

      {/* Back */}
      <Link
        to="/login"
        className="group absolute left-5 top-12 z-20 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black dark:text-gray-400 dark:hover:text-white sm:left-7 sm:top-7"
      >
        <ArrowLeft
          size={15}
          className="transition-transform group-hover:-translate-x-1"
        />
        Back to Login
      </Link>

      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-200/40 blur-3xl dark:bg-gray-800/20" />
      </div>

      <div className="relative z-10 w-full max-w-[410px] rounded-[28px] border border-gray-200 bg-white p-5 shadow-[0_20px_70px_rgba(0,0,0,0.08)] dark:border-gray-800 dark:bg-gray-950 sm:p-7">

        {/* Heading */}
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-900">
            <Lock className="h-6 w-6" />
          </div>

          <h4 className="container-heading text-black dark:text-white">
            Reset Password
          </h4>

          <p className="small-text mx-auto mt-2 max-w-[320px]">
            Enter your new password below to reset your account password.
          </p>

          {formdata.email && (
            <p className="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300">
              {formdata.email}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6">

          {/* New Password */}
          <div className="relative">
            <Lock
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              name="newPassword"
              placeholder="New Password"
              value={formdata.newPassword}
              onChange={handleChange}
              required
              autoComplete="new-password"
              className="input w-full pl-10 pr-10"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-black dark:hover:text-white"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative mt-4">
            <Lock
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formdata.confirmPassword}
              onChange={handleChange}
              required
              autoComplete="new-password"
              className="input w-full pl-10 pr-10"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword((prev) => !prev)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-black dark:hover:text-white"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg"
          >
            {loading ? (
              <>
                <LoaderCircle className="h-5 w-5 animate-spin" />
                Resetting...
              </>
            ) : (
              <>
                Reset Password
                <ArrowUpRight size={15} />
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
};

export default ResetPassword;
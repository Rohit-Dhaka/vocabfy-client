import { useEffect, useState } from "react";
import { ArrowLeft, LoaderCircle, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useApp } from "../../context/AppProvider";

const VerifyEmail = () => {
  const [formdata, setFormdata] = useState({
    email: "",
    otp: "",
  });

  const [loading, setLoading] = useState(false);

  const { emailVerify } = useApp();
  const navigate = useNavigate();

  // Get email from localStorage
  useEffect(() => {
    const email = localStorage.getItem("email");

    if (email) {
      setFormdata((prev) => ({
        ...prev,
        email: email,
      }));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formdata.otp.length !== 6) {
      toast.error("Please enter the 6-digit OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await emailVerify(formdata);

      toast.success(res.data.message);
      localStorage.removeItem('email')
      navigate("/login");
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Invalid OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-white px-4">

      <Link
        to="/register"
        className="absolute left-5 top-12 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
      >
        <ArrowLeft size={18} />
        Back to Register
      </Link>

      <div className="w-full max-w-md">

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
          <Mail className="h-6 w-6 text-black" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Verify your email
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          We’ve sent a 6-digit verification code to your email address.
          Enter the code below to verify your account.
        </p>

        <form onSubmit={handleSubmit} className="mt-8">

          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={formdata.otp}
            onChange={(e) =>
              setFormdata({
                ...formdata,
                otp: e.target.value,
              })
            }
            placeholder="Enter 6-digit OTP"
            className="h-14 w-full rounded-xl border border-gray-300 bg-white px-4 text-center text-xl font-semibold tracking-[0.4em] outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-4 py-3.5 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle className="h-5 w-5 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify Email"
            )}
          </button>

        </form>
      </div>
    </div>
  );
};

export default VerifyEmail;
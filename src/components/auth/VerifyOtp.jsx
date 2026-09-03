import { useEffect, useState } from "react";
import { ArrowLeft, LoaderCircle, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useApp } from "../../context/AppProvider";

const VerifyOtp = () => {
  const [formdata, setFormdata] = useState({
    email: "",
    otp: "",
  });

  const [loading, setLoading] = useState(false);

  const { verifyOtp } = useApp();
  const navigate = useNavigate();

  // Get email from localStorage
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formdata.otp.length !== 6) {
      toast.error("Please enter a 6-digit OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await verifyOtp(formdata);

      toast.success(res.data.message);

      navigate("/reset-password");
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
    <main className="relative flex min-h-screen w-full items-center justify-center bg-gray-50 px-4 py-10 text-black dark:bg-black dark:text-white">

      {/* Back */}
      <Link
        to="/forgot-password"
        className="group absolute left-5 top-12 z-20 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black dark:text-gray-400 dark:hover:text-white sm:left-7 sm:top-7"
      >
        <ArrowLeft
          size={15}
          className="transition-transform group-hover:-translate-x-1"
        />
        Back
      </Link>

      <div className="relative z-10 w-full max-w-[410px] rounded-[28px] border border-gray-200 bg-white p-5 shadow-[0_20px_70px_rgba(0,0,0,0.08)] dark:border-gray-800 dark:bg-gray-950 sm:p-7">

        {/* Icon */}
        <div className="mb-5 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-900">
            <Mail className="h-6 w-6" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center">
          <h4 className="container-heading text-black dark:text-white">
            Verify OTP
          </h4>

          <p className="small-text mx-auto mt-2 max-w-[320px]">
            Enter the 6-digit OTP sent to your email address.
          </p>

          {formdata.email && (
            <p className="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300">
              {formdata.email}
            </p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6">

          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Enter 6-digit OTP"
            value={formdata.otp}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");

              setFormdata((prev) => ({
                ...prev,
                otp: value,
              }));
            }}
            required
            className="input h-14 w-full text-center text-xl font-semibold tracking-[0.5em]"
          />

          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg"
          >
            {loading ? (
              <>
                <LoaderCircle className="h-5 w-5 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify OTP"
            )}
          </button>

        </form>
      </div>
    </main>
  );
};

export default VerifyOtp;
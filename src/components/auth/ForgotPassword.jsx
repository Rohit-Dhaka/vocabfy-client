import { Mail, ArrowUpRight, ArrowLeft,  LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppProvider";
import { useState } from "react";
import { toast } from "sonner";

const ForgotPassword = () => {

  const [email , setEmail] =  useState("")
  const [loading , setLoading] = useState(false)
  const {forgotPassword} = useApp()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    

    try{
      localStorage.setItem("email",email)
      setLoading(true)
      const res = await forgotPassword({email})
      toast.success(res.data.message)
      setEmail("")
      navigate('/verify-otp')

    }
    catch(error){
      console.log(error)
      toast.error(error.response?.data?.message)
    }
    finally{
      setLoading(false)
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gray-50 px-4 py-10 text-black dark:bg-black dark:text-white">
      <Link to="/" className="group absolute left-5 top-12 z-20 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black dark:text-gray-400 dark:hover:text-white sm:left-7 sm:top-7">
        <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
        Back to Home
      </Link>

      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-200/40 blur-3xl dark:bg-gray-800/20" />
      </div>

      <div className="relative z-10 w-full max-w-[410px] rounded-[28px] border border-gray-200 bg-white p-5 shadow-[0_20px_70px_rgba(0,0,0,0.08)] dark:border-gray-800 dark:bg-gray-950 sm:p-7">
        <div className="text-center">
          <h4 className="container-heading text-black dark:text-white">
            Forgot your password?
          </h4>

          <p className="small-text mx-auto mt-2 max-w-[310px]">
            Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
              autoComplete="email"
              className="input pl-10"
            />
          </div>

          <button type="submit"  disabled={loading} className="btn-primary mt-5 h-11 w-full rounded-lg">
            Send Reset Link
            {loading  ?   (<> <LoaderCircle className="w-5 h-5 animate-spin" />   </>):( "Send Reset Link" )  }
            <ArrowUpRight size={15} />
          </button>

          <p className="small-text mt-6 text-center">
            Remember your password?{" "}
            <Link to="/login" className="font-semibold text-black transition hover:underline dark:text-white">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default ForgotPassword;
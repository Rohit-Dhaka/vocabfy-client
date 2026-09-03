import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowUpRight, ArrowLeft , LoaderCircle} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useApp } from "../../context/AppProvider";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formdata , setFormdata] = useState({email:"",password:""})
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
  const {login} = useApp()

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try{
        setLoading(true);
      const res = await login(formdata)
      toast.success(res.data.message)
      setFormdata({email:"",password:""})
      navigate('/profile')
    }
    catch(error){
      console.log(error)
      toast.error(error.response?.data?.message)
    }
     finally {
      setLoading(false);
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
          <h4 className="container-heading text-black dark:text-white">Sign in with email</h4>
          <p className="small-text mx-auto mt-2 max-w-[310px]">Welcome back to Vocabfy. Sign in to continue learning and building your vocabulary.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="email" value={formdata.email} onChange={(e)=>setFormdata({...formdata,email:e.target.value})} placeholder="Email" required autoComplete="email" className="input pl-10" />
          </div>

          <div className="relative mt-2">
            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type={showPassword ? "text" : "password"} value={formdata.password} onChange={(e)=>setFormdata({...formdata,password:e.target.value})} placeholder="Password" required autoComplete="current-password" className="input pl-10 pr-11" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-black dark:hover:text-white">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div className="mt-2 flex justify-end">
            <Link to="/forgot-password" className="small-text font-medium transition hover:text-black hover:underline dark:hover:text-white">
              Forgot password?
            </Link>
          </div>

          <button type="submit"  disabled={loading} className="btn-primary mt-5 h-11 w-full rounded-lg">
            {/* Get Started */}
            {loading ?  (<>   <LoaderCircle  className="h-5 w-5 animate-spin" />Login...  </>)  :  ("Get Started") }
            <ArrowUpRight size={15} />
          </button>

          <p className="small-text mt-6 text-center">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-black transition hover:underline dark:text-white">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Login;
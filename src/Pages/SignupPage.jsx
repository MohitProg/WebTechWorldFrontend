import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Signupuser } from "../Redux/Api/userApi";
import toast from "react-hot-toast";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Label } from "@/components/ui/label";
import { ClipLoader } from "react-spinners";
import { profileData } from "@/data/portfolioData";

const SignupPage = () => {
  const { signupstatus } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [user, setuser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(Signupuser(user))
      .unwrap()
      .then((res) => {
        if (res?.success) {
          toast.success(res.message);
          navigate("/verifyotp");
          setuser({ name: "", email: "", password: "" });
        } else {
          toast.error(res?.message || "Sign up failed");
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    document.title = `Sign up — ${profileData.siteName}`;
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-md space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to {profileData.brandName}.</span>
        </Link>

        <div className="rounded-2xl border border-border bg-card p-8">
          <div className="space-y-1.5 text-center">
            <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground">
              Create an account
            </h1>
            <p className="text-sm text-muted-foreground">
              Join {profileData.siteName} to write, bookmark, and comment on
              articles.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-sm font-medium text-foreground">
                Username
              </Label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={user.name}
                onChange={(e) => setuser({ ...user, name: e.target.value })}
                required
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Email
              </Label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                value={user.email}
                onChange={(e) => setuser({ ...user, email: e.target.value })}
                required
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </Label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  maxLength={15}
                  placeholder="Create a password"
                  value={user.password}
                  onChange={(e) =>
                    setuser({ ...user, password: e.target.value })
                  }
                  required
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={signupstatus === "pending"}
              className="cmn-btn w-full"
            >
              {signupstatus === "pending" ? (
                <ClipLoader color="#fafaf9" size={18} />
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-foreground hover:text-brand underline underline-offset-4"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;

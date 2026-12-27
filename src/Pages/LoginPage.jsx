import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { LoginUser } from "../Redux/Api/userApi";
import toast from "react-hot-toast";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { ClipLoader } from "react-spinners";
import { Label } from "@/components/ui/label";
import { profileData } from "@/data/portfolioData";

const LoginPage = () => {
  const { loginstatus } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [user, setuser] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(LoginUser(user))
      .unwrap()
      .then((res) => {
        if (res?.success) {
          toast.success(res.message);
          localStorage.setItem("token", res?.data?.refreshToken);
          navigate("/");
          setuser({ email: "", password: "" });
        } else {
          toast.error(res?.message || "Login failed");
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    document.title = `Log in — ${profileData.siteName}`;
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
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
              Log in to manage your articles, bookmarks, and comments.
            </p>
          </div>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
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
                  value={user.password}
                  placeholder="Enter your password"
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
              disabled={loginstatus === "pending"}
              className="cmn-btn w-full"
            >
              {loginstatus === "pending" ? (
                <ClipLoader color="#fafaf9" size={18} />
              ) : (
                "Log in"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-foreground hover:text-brand underline underline-offset-4"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

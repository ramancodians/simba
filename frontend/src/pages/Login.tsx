import { useState } from "react";
import { useLogin } from "../hooks";
import { setAuthToken, setUserData } from "../utils/auth";

interface LoginProps {
  onLoginSuccess: () => void;
}

function Login({ onLoginSuccess }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const loginMutation = useLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    loginMutation.mutate(
      { username, password },
      {
        onSuccess: (response) => {
          // Store token in encrypted cookie
          setAuthToken(response.token, rememberMe);

          // Store user data in encrypted cookie
          setUserData(response.user);

          // Notify parent component of successful login
          onLoginSuccess();
        },
        onError: (err: any) => {
          setError(err.message || "Login failed. Please try again.");
        },
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding */}
          <div className="hidden lg:block space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold text-primary uppercase leading-tight">
                Your Data,
                <br />
                Secure &<br />
                Actionable
              </h1>
              <p className="text-lg text-gray-700 max-w-lg">
                Upload Daily Or Weekly Sales Data From Shops And Instantly See
                Clean Dashboards, Sales Trends, And Closing Stock all in one
                place.
              </p>
            </div>

            <div className="bg-base-200 rounded-2xl p-8 border-2 border-base-300">
              <div className="flex items-start gap-4">
                <div className="text-4xl">📊</div>
                <div>
                  <h3 className="text-xl font-bold text-primary uppercase mb-2">
                    Generate Quick Reports
                  </h3>
                  <p className="text-gray-700">
                    Easily create quick reports by uploading your daily or
                    weekly sales data from your stores. Get instant access to
                    clear dashboards and insightful sales trends!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-12 border-t-4 border-primary">
              {/* Logo */}
              <div className="text-center mb-8">
                <div className="inline-block">
                  <h2 className="text-4xl font-bold text-primary uppercase mb-2">
                    Dashboard
                  </h2>
                  <div className="h-1 bg-secondary"></div>
                </div>
                <p className="text-gray-600 mt-4">Sign in to your account</p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Error Message */}
                {error && (
                  <div className="alert alert-error">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="stroke-current shrink-0 h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-sm">{error}</span>
                  </div>
                )}

                {/* Username Field */}
                <div className="form-control">
                  <label htmlFor="username" className="label">
                    <span className="label-text font-medium text-gray-700">
                      Username
                    </span>
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input input-bordered w-full focus:input-primary"
                    placeholder="admin, manager, or user"
                    required
                  />
                </div>

                {/* Password Field */}
                <div className="form-control">
                  <label htmlFor="password" className="label">
                    <span className="label-text font-medium text-gray-700">
                      Password
                    </span>
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input input-bordered w-full focus:input-primary"
                    placeholder="••••••••"
                    required
                  />
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="checkbox checkbox-sm checkbox-primary"
                    />
                    <span className="text-sm text-gray-600">Remember me</span>
                  </label>
                  <a
                    href="/reset-password"
                    className="text-sm text-primary hover:text-primary/80 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loginMutation.isPending}
                  className="btn btn-primary w-full text-lg h-14"
                >
                  {loginMutation.isPending ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>

                {/* Demo Users Info */}
                <div className="bg-info/10 rounded-lg p-4 border border-info/20">
                  <h4 className="font-semibold text-info mb-2">Demo Users:</h4>
                  <div className="space-y-1 text-sm text-info/80">
                    <p>
                      <strong>admin</strong> / password (Admin role)
                    </p>
                    <p>
                      <strong>manager</strong> / password (Manager role)
                    </p>
                    <p>
                      <strong>user</strong> / password (User role)
                    </p>
                  </div>
                </div>

                {/* Support Link */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Need help?{" "}
                    <a
                      href="mailto:support@example.com"
                      className="text-primary hover:text-primary/80 hover:underline font-medium"
                    >
                      Contact support
                    </a>
                  </p>
                </div>
              </form>
            </div>

            {/* Mobile Branding */}
            <div className="lg:hidden mt-8 text-center">
              <p className="text-gray-600">Your Data, Secure & Actionable</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

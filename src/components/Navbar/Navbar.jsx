import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { logoutUser } from "../../authService";
import { useAuth } from "../../useAuth";

const Navbar = () => {
  const { user, setUser } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await logoutUser();
      setUser(null);
      await Swal.fire({
        title: "Logged out",
        text: "You have been signed out successfully.",
        icon: "success",
        confirmButtonColor: "#287446",
        confirmButtonText: "Continue",
      });
      navigate("/");
    } catch (logoutError) {
      await Swal.fire({
        title: "Logout failed",
        text: logoutError.message || "Please try again.",
        icon: "error",
        confirmButtonColor: "#287446",
      });
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="h-16 w-full shrink-0 border-b border-slate-200/80 bg-white">
      <div className="flex h-full min-w-0 items-center justify-between gap-3 px-4 sm:px-6">
        <div>
          <p className="text-lg font-semibold tracking-tight">
            Welcome back,{" "}
            {user ? user.name || user.username || user.email : "Guest"}!
          </p>
          <p className="text-xs text-slate-500">
            Here's your financial overview for the current month.
          </p>
        </div>

        {user ? (
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-[#dfe6e0] px-3 py-1.5 text-xs font-semibold text-[#287446] transition hover:border-[#287446] hover:bg-[#f5f7f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a9a64] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
            >
              {isLoggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#287446] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20643b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a9a64]"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;

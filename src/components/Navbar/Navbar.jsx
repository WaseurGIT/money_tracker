import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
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
    <div className="w-full h-16 shrink-0 bg-white shadow">
      <div className="flex h-full items-center justify-between px-6">
        <p>Dashboard</p>

        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <FaUserCircle aria-hidden="true" />
              <span>
                {user.name || user.username || user.email || "Account"}
              </span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="inline-flex items-center justify-center rounded-xl border border-[#dfe6e0] px-4 py-2 text-sm font-semibold text-[#287446] transition hover:border-[#287446] hover:bg-[#f5f7f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a9a64] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded-xl bg-[#287446] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_14px_rgba(40,116,70,0.2)] transition hover:-translate-y-px hover:bg-[#20643b] hover:shadow-[0_9px_18px_rgba(40,116,70,0.24)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a9a64]"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;

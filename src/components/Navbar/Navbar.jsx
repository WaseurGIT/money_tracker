import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-full h-16 shrink-0 bg-white shadow">
      <div className="flex h-full items-center justify-between px-6">
        <p>Dashboard</p>

        <div>
          <Link
            to="/login"
            className="px-4 py-2 bg-blue-500 text-white rounded-md mr-2"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 bg-green-500 text-white rounded-md"
          >
            Register
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <FaUserCircle />
          <h1>Tasmia Rahman</h1>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

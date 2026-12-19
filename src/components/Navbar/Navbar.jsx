import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="w-full h-16 shrink-0 bg-white shadow">
      <div className="flex h-full items-center justify-between px-6">
        <p>Dashboard</p>

        <div className="flex items-center gap-2">
          <FaUserCircle />
          <h1>Tasmia Rahman</h1>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

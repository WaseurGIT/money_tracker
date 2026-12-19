import { Link } from "react-router-dom";
import { MdOutlineDashboard } from "react-icons/md";
import { FaExchangeAlt, FaUserCircle } from "react-icons/fa";
import { IoStatsChartSharp } from "react-icons/io5";
import { IoWallet } from "react-icons/io5";

const LeftSideBar = () => {
  const sideBarItems = [
    {
      id: 1,
      name: "Dashboard",
      path: "/dashboard",
      icons: <MdOutlineDashboard />,
    },
    {
      id: 2,
      name: "Transactions",
      path: "/transactions",
      icons: <FaExchangeAlt />,
    },
    {
      id: 3,
      name: "Reports",
      path: "/reports",
      icons: <IoStatsChartSharp />,
    },
    {
      id: 4,
      name: "Profile",
      path: "/profile",
      icons: <FaUserCircle />,
    },
  ];

  return (
    <div>
      <div className="w-64 h-screen border-r border-gray-300 py-4 bg-white">
        <div className="flex items-center justify-center gap-2 text-purple-800">
          <IoWallet className="text-2xl" />
          <h1 className="text-xl font-bold text-center ">MoneyTracker</h1>
        </div>
        <div className="mt-16">
          {sideBarItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center px-4 py-2 hover:bg-blue-100"
            >
              <p>{item.icons}</p>
              <Link
                key={item.id}
                to={item.path}
                className="block py-2 px-4 text-gray-700 text-sm font-medium "
              >
                {item.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeftSideBar;

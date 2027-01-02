import { Link } from "react-router-dom";
import { MdOutlineDashboard } from "react-icons/md";
// import { FaExchangeAlt, FaUserCircle } from "react-icons/fa";
import { IoStatsChartSharp } from "react-icons/io5";
import { IoWallet } from "react-icons/io5";

const LeftSideBar = () => {
  const sideBarItems = [
    {
      id: 1,
      name: "Dashboard",
      path: "/",
      icons: <MdOutlineDashboard />,
    },
    // {
    //   id: 2,
    //   name: "Transactions",
    //   path: "/transactions",
    //   icons: <FaExchangeAlt />,
    // },
    {
      id: 2,
      name: "Reports",
      path: "/reports",
      icons: <IoStatsChartSharp />,
    },
    // {
    //   id: 3,
    //   name: "Profile",
    //   path: "/profile",
    //   icons: <FaUserCircle />,
    // },
  ];

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-gray-300 bg-white py-4">
      <div className="flex items-center justify-center gap-2 text-purple-800">
        <IoWallet className="text-2xl" />
        <h1 className="text-center text-xl font-bold">MoneyTracker</h1>
      </div>
      <div className="mt-16 flex-1">
        {sideBarItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center px-4 py-2 hover:bg-blue-100"
          >
            <p>{item.icons}</p>
            <Link
              to={item.path}
              className="block px-4 py-2 text-sm font-medium text-gray-700"
            >
              {item.name}
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-auto w-full bg-gray-100 p-4 text-sm text-gray-700">
        <p>Current Currency: BDT (৳)</p>
      </div>
    </aside>
  );
};

export default LeftSideBar;

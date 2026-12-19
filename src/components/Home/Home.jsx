import { Link } from "react-router-dom";
import CurrentBalanceCard from "../Cards/CurrentBalanceCard";
import TotalBorrow from "../Cards/TotalBorrow";
import TotalExpense from "../Cards/TotalExpense";
import TotalIncome from "../Cards/TotalIncome";
import TotalLending from "../Cards/TotalLending";
import LeftSideBar from "../LeftSideBar/LeftSideBar";
import Navbar from "../Navbar/Navbar";
import { FiPlus } from "react-icons/fi";
import { useAuth } from "../../useAuth";


const Home = () => {

  const { user, setUser } = useAuth();
  return (
    <div className="flex h-screen w-full items-start">
      <LeftSideBar />

      <div className="flex flex-1 flex-col min-w-0 self-start">
        <Navbar />

        {/* card section */}
        <div className="w-full">
          <div className="w-full flex gap-4 px-6 pt-2">
            <CurrentBalanceCard />
            <TotalIncome />
            <TotalExpense />
            <TotalLending />
            <TotalBorrow />
          </div>
        </div>

        <div className="flex items-center justify-between px-6 pt-2">
          <div>
            <p className="text-xl font-semibold">
              Welcome back, {user ? user.name || user.username || user.email : "Guest"}!
            </p>
            <p className="text-gray-600 text-xs">
              Here's your financial overview for the current month.
            </p>
          </div>
          <div>
            <Link
              to={"/addTransaction"}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <FiPlus />
              <p>Add Transaction</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

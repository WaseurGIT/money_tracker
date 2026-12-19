import CurrentBalanceCard from "../Cards/CurrentBalanceCard";
import TotalBorrow from "../Cards/TotalBorrow";
import TotalExpense from "../Cards/TotalExpense";
import TotalIncome from "../Cards/TotalIncome";
import TotalLending from "../Cards/TotalLending";
import LeftSideBar from "../LeftSideBar/LeftSideBar";
import Navbar from "../Navbar/Navbar";

const Home = () => {
  return (
    <div className="flex h-screen w-full items-start">
      <LeftSideBar />

      <div className="flex flex-1 flex-col min-w-0 self-start">
        <Navbar />

        {/* card section */}
        <div className="w-full">
          <div className="w-full flex gap-4 px-6 py-2">
            <CurrentBalanceCard />
            <TotalIncome />
            <TotalExpense />
            <TotalLending />
            <TotalBorrow />
          </div>
        </div>

        <div className="p-6">
          <p className="text-2xl font-semibold">Welcome back, Tasmia Rahman</p>
          <p className="text-gray-600 text-sm">
            Here's your financial overview for the current month.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;

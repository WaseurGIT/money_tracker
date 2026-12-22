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
import { useEffect, useState } from "react";
import AllTransactions from "../AllTransactions/AllTransactions";
import { API_URL } from "../../services/api";

const Home = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState("");

  const loadSummary = async () => {
    try {
      setSummaryLoading(true);

      const response = await fetch(
        `${API_URL}/transactions/summary`,
        {
          credentials: "include",
        },
      );

      if (!response.ok) {
        throw new Error("Unable to load transaction summary.");
      }

      const data = await response.json();
      setSummary(data);
      setSummaryError("");
    } catch (error) {
      console.error("Failed to load transaction summary:", error);
      setSummaryError(error.message || "Unable to load transaction summary.");
    } finally {
      setSummaryLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  return (
    <div className="flex h-screen w-full items-start">
      <LeftSideBar />

      <div className="flex flex-1 flex-col min-w-0 self-start">
        <Navbar />

        <div className="flex items-center justify-between px-6 pt-2">
          <div>
            <p className="text-xl font-semibold">
              Welcome back,{" "}
              {user ? user.name || user.username || user.email : "Guest"}!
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

        {/* card section */}
        <div className="w-full">
          <div className="w-full flex gap-4 px-6 pt-2">
            <CurrentBalanceCard
              amount={summary?.current_balance}
              loading={summaryLoading}
            />
            <TotalIncome
              amount={summary?.total_income}
              loading={summaryLoading}
            />
            <TotalExpense
              amount={summary?.total_expense}
              loading={summaryLoading}
            />
            <TotalLending
              amount={summary?.total_lending}
              loading={summaryLoading}
            />
            <TotalBorrow
              amount={summary?.total_borrow}
              loading={summaryLoading}
            />
          </div>
          {summaryError && (
            <p className="px-6 pt-2 text-sm text-red-700" role="alert">
              {summaryError}
            </p>
          )}
        </div>

        <div className="w-full px-6 pt-2">
          <p className="text-lg font-semibold py-1">All Transactions</p>
          <AllTransactions onTransactionChange={loadSummary} />
        </div>
      </div>
    </div>
  );
};

export default Home;

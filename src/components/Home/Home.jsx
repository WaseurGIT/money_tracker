import { Link } from "react-router-dom";
import CurrentBalanceCard from "../Cards/CurrentBalanceCard";
import TotalBorrow from "../Cards/TotalBorrow";
import TotalExpense from "../Cards/TotalExpense";
import TotalIncome from "../Cards/TotalIncome";
import TotalLending from "../Cards/TotalLending";
import LeftSideBar from "../LeftSideBar/LeftSideBar";
import Navbar from "../Navbar/Navbar";
import { FiPlus } from "react-icons/fi";
import { useEffect, useState } from "react";
import AllTransactions from "../AllTransactions/AllTransactions";
import API_URL from "../../services/api";

const Home = () => {
  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState("");

  const loadSummary = async () => {
    try {
      setSummaryLoading(true);

      const response = await fetch(`${API_URL}/transactions/summary`, {
        credentials: "include",
      });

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
    <div className="flex h-screen min-h-0 w-full overflow-hidden bg-slate-50 text-slate-900">
      <LeftSideBar />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <Navbar />

        <div className="shrink-0 border-b border-slate-200/80 bg-white/70">
          <div className="grid grid-cols-2 gap-3 px-5 py-2 sm:px-7 lg:grid-cols-3 xl:grid-cols-5">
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
            <p className="px-5 pb-3 text-sm text-red-700 sm:px-7" role="alert">
              {summaryError}
            </p>
          )}
        </div>

        <section className="mx-5 mt-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:mx-7 sm:mb-2">
          <div className="flex shrink-0 border-b border-slate-100 px-5 py-2">
            <div className="flex w-full min-w-0 items-center justify-between gap-4">
              <h2 className="whitespace-nowrap text-base font-semibold tracking-tight">
                All transactions
              </h2>
              <Link
                to={"/addTransaction"}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#287446] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20643b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a9a64]"
              >
                <FiPlus aria-hidden="true" />
                <span>Add Transaction</span>
              </Link>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            <AllTransactions onTransactionChange={loadSummary} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

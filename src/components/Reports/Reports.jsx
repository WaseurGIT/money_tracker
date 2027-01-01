import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import LeftSideBar from "../LeftSideBar/LeftSideBar";
import Navbar from "../Navbar/Navbar";
import API_URL from "../../services/api";

const formatCurrency = (value) =>
  `৳${new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 2,
  }).format(value)}`;

const formatAxisTick = (value) =>
  value >= 1000 ? `${Number((value / 1000).toFixed(1))}k` : value;

const getMonthKey = (value) => {
  const match = /^(\d{4})-(\d{2})/.exec(String(value ?? ""));
  if (!match) return null;

  const month = Number(match[2]);
  return month >= 1 && month <= 12 ? `${match[1]}-${match[2]}` : null;
};

const Reports = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadTransactions = async () => {
      try {
        const response = await fetch(`${API_URL}/transactions/`, {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error(
            response.status === 401
              ? "Please log in to view your reports."
              : `Unable to load report data (HTTP ${response.status}).`,
          );
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("The transactions response has an unexpected format.");
        }

        if (active) setTransactions(data);
      } catch (loadError) {
        console.error("Failed to load report data:", loadError);
        if (active) {
          setError(loadError.message || "Unable to load report data.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadTransactions();
    return () => {
      active = false;
    };
  }, []);

  const currentDate = new Date();
  const monthlyData = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 11 + index,
      1,
    );

    return {
      key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      month: new Intl.DateTimeFormat("en-US", {
        month: "short",
        year: "2-digit",
      }).format(date),
      income: 0,
      expense: 0,
      lending: 0,
      borrow: 0,
    };
  });
  const monthlyDataByKey = new Map(
    monthlyData.map((month) => [month.key, month]),
  );

  transactions.forEach((transaction) => {
    const month = monthlyDataByKey.get(getMonthKey(transaction.date));
    const type = String(
      transaction.transaction_type ??
        transaction.transactionType ??
        transaction.type ??
        "",
    ).toLowerCase();
    const amount = Math.abs(Number(transaction.amount));

    if (!month || !Number.isFinite(amount)) return;
    if (type === "income") month.income += amount;
    if (type === "expense") month.expense += amount;
    if (type === "lending" || type === "lend") month.lending += amount;
    if (type === "borrow") month.borrow += amount;
  });

  return (
    <div className="flex min-h-screen w-full bg-slate-50">
      <LeftSideBar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />
        <main className="w-full flex-1 px-5 py-7 sm:px-8 sm:py-9">
          <div className="mx-auto w-full max-w-7xl">
            <header className="mb-6">
              <p className="text-sm font-medium text-emerald-700">Analytics</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                Reports
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Review your income, expenses, lending, and borrowing over time.
              </p>
            </header>

            <section
              aria-label="Monthly income, expense, lending, and borrowing chart"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="mb-3">
                <h2 className="text-lg font-semibold text-slate-900">
                  12-month transaction overview
                </h2>
                <p className="text-sm text-slate-500">
                  Monthly totals for the last 12 months (BDT)
                </p>
              </div>

              {loading ? (
                <p className="py-16 text-center text-sm text-slate-500">
                  Loading report data...
                </p>
              ) : error ? (
                <p
                  className="py-16 text-center text-sm text-red-700"
                  role="alert"
                >
                  {error}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <div className="h-[360px] min-w-[820px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        accessibilityLayer
                        data={monthlyData}
                        margin={{ top: 8, right: 12, left: 4, bottom: 0 }}
                        barGap={3}
                        barCategoryGap={16}
                      >
                        <CartesianGrid
                          stroke="#e2e8f0"
                          strokeDasharray="3 3"
                          vertical={false}
                        />
                        <XAxis
                          axisLine={{ stroke: "#cbd5e1" }}
                          dataKey="month"
                          tick={{ fill: "#64748b", fontSize: 12 }}
                          tickLine={false}
                        />
                        <YAxis
                          axisLine={false}
                          tick={{ fill: "#64748b", fontSize: 12 }}
                          tickFormatter={formatAxisTick}
                          tickLine={false}
                          width={52}
                        />
                        <Tooltip
                          formatter={(value, name) => [
                            formatCurrency(Number(value)),
                            name,
                          ]}
                          contentStyle={{
                            borderRadius: "0.75rem",
                            borderColor: "#e2e8f0",
                          }}
                        />
                        <Legend
                          align="right"
                          iconType="circle"
                          wrapperStyle={{
                            fontSize: "12px",
                            paddingBottom: "8px",
                          }}
                        />
                        <Bar
                          dataKey="income"
                          name="Income"
                          fill="#15803d"
                          radius={[4, 4, 0, 0]}
                        />
                        <Bar
                          dataKey="expense"
                          name="Expense"
                          fill="#be123c"
                          radius={[4, 4, 0, 0]}
                        />
                        <Bar
                          dataKey="lending"
                          name="Lend"
                          fill="#7c3aed"
                          radius={[4, 4, 0, 0]}
                        />
                        <Bar
                          dataKey="borrow"
                          name="Borrow"
                          fill="#d97706"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Reports;

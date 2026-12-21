import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const transactionStyles = {
  income: {
    badge: "bg-green-100 text-green-700",
    amount: "text-green-700",
    sign: "+",
  },
  expense: {
    badge: "bg-red-100 text-red-700",
    amount: "text-red-600",
    sign: "−",
  },
  lending: {
    badge: "bg-purple-100 text-purple-700",
    amount: "text-purple-700",
    sign: "−",
  },
  borrow: {
    badge: "bg-amber-100 text-amber-700",
    amount: "text-amber-700",
    sign: "+",
  },
};

const getTransactionType = (transaction) =>
  transaction.transaction_type ??
  transaction.transactionType ??
  transaction.type ??
  "Other";

const getTransactionStyle = (type) =>
  transactionStyles[String(type).toLowerCase()] ?? {
    badge: "bg-slate-100 text-slate-700",
    amount: "text-slate-700",
    sign: "",
  };

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
};

const formatAmount = (value) => {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";

  return new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 2,
  }).format(Math.abs(amount));
};

const AllTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadTransactions = async () => {
      try {
        const response = await fetch("http://localhost:8000/transactions/", {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error(
            response.status === 401
              ? "Please log in to view your transactions."
              : `Unable to load transactions (HTTP ${response.status}).`,
          );
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error(
            "The transactions response has an unexpected format.",
          );
        }

        if (active) setTransactions(data);
      } catch (loadError) {
        console.error("Failed to load transactions:", loadError);
        if (active)
          setError(loadError.message || "Unable to load transactions.");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadTransactions();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <p className="p-6 text-sm text-slate-500">Loading transactions...</p>
    );
  }

  if (error) {
    return (
      <p className="p-6 text-sm text-red-700" role="alert">
        {error}
      </p>
    );
  }

  if (transactions.length === 0) {
    return <p className="p-6 text-sm text-slate-500">No transactions yet.</p>;
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[760px] table-auto text-left text-sm">
          <thead className="bg-slate-50 text-xs font-medium text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 text-right font-medium">Amount</th>
              <th className="px-4 py-3 text-center font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((transaction, index) => {
              const type = getTransactionType(transaction);
              const style = getTransactionStyle(type);
              const transactionId =
                transaction.id ?? transaction.transaction_id;
              const amount = Number(transaction.amount);

              return (
                <tr
                  className="transition-colors hover:bg-slate-50"
                  key={transactionId ?? `${transaction.date}-${index}`}
                >
                  <td className="max-w-xs px-4 py-4 font-medium text-slate-800">

                    <span className="block truncate">
                      {transaction.transaction_title || "Untitled transaction"}
                    </span>
                    <span className="mt-1 block truncate text-xs font-normal text-slate-500">
                      {transaction.description || "No description"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                      {transaction.category || "—"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${style.badge}`}
                    >
                      {type}
                    </span>
                  </td>
                  <td
                    className={`whitespace-nowrap px-4 py-4 text-right font-medium ${style.amount}`}
                  >
                    {formatAmount(transaction.amount)}
                  </td>
                  <td className="px-4 py-4">
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center gap-3 text-slate-500"
                    >
                      <span>
                        <FiEdit2 />
                      </span>
                      <span>
                        <FiTrash2 aria-hidden="true" />
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AllTransactions;

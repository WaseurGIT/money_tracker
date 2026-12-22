import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { API_URL } from "../../services/api";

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

const AllTransactions = ({ onTransactionChange }) => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleDelete = async (transactionId) => {
    const confirmation = await Swal.fire({
      title: "Delete this transaction?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!confirmation.isConfirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/transactions/${encodeURIComponent(transactionId)}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Please log in to delete this transaction."
            : `Unable to delete transaction (HTTP ${response.status}).`,
        );
      }

      setTransactions((currentTransactions) =>
        currentTransactions.filter(
          (transaction) =>
            String(transaction.id ?? transaction.transaction_id) !==
            String(transactionId),
        ),
      );
      await onTransactionChange();
      await Swal.fire({
        title: "Transaction deleted",
        icon: "success",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 2500,
      });
    } catch (deleteError) {
      console.error("Failed to delete transaction:", deleteError);
      await Swal.fire({
        title: "Unable to delete transaction",
        text: deleteError.message || "Please try again.",
        icon: "error",
      });
    }
  };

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
              // const amount = Number(transaction.amount);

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
                    <div className="flex items-center justify-center gap-2 text-slate-500">
                      <button
                        aria-label={`Edit ${transaction.transaction_title || "transaction"}`}
                        className="rounded-md p-2 transition hover:bg-indigo-50 hover:text-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                        disabled={!transactionId}
                        onClick={() =>
                          navigate(
                            `/transactions/${encodeURIComponent(transactionId)}/edit`,
                          )
                        }
                        type="button"
                      >
                        <FiEdit2 aria-hidden="true" />
                      </button>
                      <button
                        aria-label={`Delete ${transaction.transaction_title || "transaction"}`}
                        className="rounded-md p-2 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                        disabled={!transactionId}
                        onClick={() => handleDelete(transactionId)}
                        type="button"
                      >
                        <FiTrash2 aria-hidden="true" />
                      </button>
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

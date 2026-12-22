import { useEffect, useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { API_URL } from "../../services/api";

const categories = [
  "Food",
  "Salary",
  "Education",
  "Shopping",
  "Grocery",
  "Transport",
  "Bills",
  "Health",
  "Entertainment",
  "Other",
];

const transactionTypes = ["Income", "Expense", "Lending", "Borrow"];

const getErrorMessage = async (response, action) => {
  let message = `Unable to ${action} transaction (HTTP ${response.status}).`;

  try {
    const errorData = await response.json();
    if (typeof errorData.detail === "string") {
      message = errorData.detail;
    } else if (errorData.detail) {
      message = JSON.stringify(errorData.detail);
    }
  } catch (error) {
    console.error("Unable to read transaction error response:", error);
  }

  return message;
};

const UpdateTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    const loadTransaction = async () => {
      try {
        const response = await fetch(
          `${API_URL}/transactions/${encodeURIComponent(id)}`,
          { credentials: "include" },
        );

        if (!response.ok) {
          throw new Error(await getErrorMessage(response, "load"));
        }

        const data = await response.json();
        if (active) setTransaction(data);
      } catch (loadError) {
        console.error("Failed to load transaction:", loadError);
        if (active) {
          setError(loadError.message || "Unable to load transaction.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadTransaction();
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const transactionData = {
      transaction_type: formData.get("transactionType"),
      transaction_title: formData.get("title"),
      amount: Number(formData.get("amount")),
      date: formData.get("date"),
      category: formData.get("category"),
      description: formData.get("description"),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `${API_URL}/transactions/${encodeURIComponent(id)}`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(transactionData),
        },
      );

      if (!response.ok) {
        throw new Error(await getErrorMessage(response, "update"));
      }

      await Swal.fire({
        title: "Transaction updated successfully",
        icon: "success",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 2500,
      });
      navigate("/");
    } catch (updateError) {
      console.error("Failed to update transaction:", updateError);
      await Swal.fire({
        title: "Unable to update transaction",
        text: updateError.message || "Please try again.",
        icon: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <p className="p-6 text-sm text-slate-500">Loading transaction...</p>;
  }

  if (error || !transaction) {
    return (
      <main className="min-h-screen bg-slate-50 p-6 text-slate-900">
        <Link
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          to="/"
        >
          <FiArrowLeft aria-hidden="true" />
          Back to Transactions
        </Link>
        <p className="mt-6 text-sm text-red-700" role="alert">
          {error || "Transaction not found."}
        </p>
      </main>
    );
  }

  const typeValue = String(
    transaction.transaction_type ??
      transaction.transactionType ??
      transaction.type ??
      "Income",
  );
  const selectedType =
    transactionTypes.find(
      (type) => type.toLowerCase() === typeValue.toLowerCase(),
    ) || typeValue;
  const categoryValue = transaction.category || "Other";
  const dateValue = transaction.date
    ? String(transaction.date).slice(0, 10)
    : "";

  return (
    <main className="min-h-screen w-full bg-slate-50 px-5 py-8 text-slate-900 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
      <div className="mx-auto w-full">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
        >
          <FiArrowLeft aria-hidden="true" className="text-sm" />
          Back to Transactions
        </Link>

        <header className="mb-7">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Update transaction
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Edit the transaction details below.
          </p>
        </header>

        <section
          aria-label="Update transaction details"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10"
        >
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-8 xl:gap-y-6">
              <fieldset className="md:col-span-2 xl:col-span-3">
                <label className="grid gap-2 text-sm font-medium text-slate-700">
                  Transaction Type
                  <select
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-normal text-slate-800 outline-none transition hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                    name="transactionType"
                    defaultValue={selectedType}
                  >
                    {!transactionTypes.includes(selectedType) && (
                      <option value={selectedType}>{selectedType}</option>
                    )}
                    {transactionTypes.map((type) => (
                      <option key={type} value={type}>
                        {type === "Lending" ? "Lend" : type}
                      </option>
                    ))}
                  </select>
                </label>
              </fieldset>

              <label className="grid gap-2 text-sm font-medium text-slate-700 md:col-span-2 xl:col-span-3">
                Transaction title
                <input
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-normal text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  name="title"
                  placeholder="e.g., Weekly grocery shopping"
                  type="text"
                  defaultValue={transaction.transaction_title || ""}
                  required
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Amount (BDT)
                <span className="flex h-12 items-center overflow-hidden rounded-lg border border-slate-200 bg-white transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
                  <span aria-hidden="true" className="pl-4 text-base text-slate-500">
                    ৳
                  </span>
                  <input
                    className="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-sm font-normal text-slate-800 outline-none placeholder:text-slate-400"
                    name="amount"
                    min="0.01"
                    placeholder="0"
                    step="0.01"
                    type="number"
                    defaultValue={transaction.amount ?? ""}
                    required
                  />
                </span>
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Transaction date
                <input
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-normal text-slate-700 outline-none transition hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  name="date"
                  type="date"
                  defaultValue={dateValue}
                  required
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Category
                <select
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-normal text-slate-800 outline-none transition hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  name="category"
                  defaultValue={categoryValue}
                >
                  {!categories.includes(categoryValue) && (
                    <option value={categoryValue}>{categoryValue}</option>
                  )}
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700 md:col-span-2 xl:col-span-3">
                Description{" "}
                <span className="font-normal text-slate-400">(optional)</span>
                <textarea
                  className="min-h-28 w-full resize-y rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  name="description"
                  placeholder="Add any helpful notes or receipt details..."
                  rows="3"
                  defaultValue={transaction.description || ""}
                />
              </label>
            </div>

            <div className="mt-7 flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                className="h-11 rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                onClick={() => navigate("/")}
                type="button"
              >
                Cancel
              </button>
              <button
                className="h-11 rounded-lg border border-indigo-600 bg-indigo-600 px-5 text-sm font-medium text-white shadow-sm transition hover:border-indigo-700 hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Updating..." : "Update Transaction"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};

export default UpdateTransaction;

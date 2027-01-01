import { FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useState } from "react";
import API_URL from "../../services/api";

const AddTransaction = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(e.currentTarget);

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
      const response = await fetch(`${API_URL}/transactions`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transactionData),
      });

      if (!response.ok) {
        let errorMessage = `Unable to add transaction (HTTP ${response.status}).`;
        try {
          const errorData = await response.json();
          if (typeof errorData.detail === "string") {
            errorMessage = errorData.detail;
          } else if (errorData.detail) {
            errorMessage = JSON.stringify(errorData.detail);
          }
        } catch (error) {
          console.error("Unable to read transaction error response:", error);
        }
        throw new Error(errorMessage);
      }

      await Swal.fire({
        title: "Transaction added successfully!",
        text: "Your transaction details have been recorded.",
        icon: "success",
        toast: true,
        position: "top-end",
        draggable: true,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      navigate("/");
    } catch (error) {
      console.error("Failed to add transaction:", error);
      await Swal.fire({
        title: "Unable to add transaction",
        text: error.message || "Please try again.",
        icon: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#f5f7f5] px-4 py-7 text-slate-900 sm:px-7 sm:py-10">
      <div className="mx-auto w-full max-w-5xl">
        <Link
          to={"/"}
          className="mb-6 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-slate-600 transition hover:text-[#287446] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a9a64]"
          type="button"
        >
          <FiArrowLeft aria-hidden="true" />
          Back to Transactions
        </Link>

        <header className="mb-7">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#287446]">
            Transactions
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Record a new transaction
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
            Add income, expenses, lending, or borrowing to keep your records up
            to date.
          </p>
        </header>

        <section
          aria-label="New transaction details"
          className="overflow-hidden rounded-3xl border border-[#e5ebe6] bg-white shadow-[0_20px_60px_rgba(27,52,36,0.07)]"
        >
          <div className="border-b border-slate-100 bg-slate-50/70 px-5 py-5 sm:px-8">
            <h2 className="text-base font-semibold text-slate-900">
              Transaction details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Fill in the information for this transaction.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-7 p-5 sm:p-8">
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
              <fieldset className="md:col-span-2">
                <label className="grid gap-2 text-sm font-semibold text-slate-700">
                  Transaction Type
                  <select
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm font-normal text-slate-800 outline-none transition hover:border-slate-300 hover:bg-white focus:border-[#4a9a64] focus:bg-white focus:ring-4 focus:ring-emerald-50"
                    defaultValue="Income"
                    name="transactionType"
                  >
                    <option value="Income">Income</option>
                    <option value="Expense">Expense</option>
                    <option value="Lending">Lend</option>
                    <option value="Borrow">Borrow</option>
                  </select>
                </label>
              </fieldset>

              <label className="grid gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
                Transaction title
                <input
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm font-normal text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-[#4a9a64] focus:bg-white focus:ring-4 focus:ring-emerald-50"
                  name="title"
                  placeholder="e.g., Weekly grocery shopping"
                  type="text"
                  required
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Amount (BDT)
                <span className="flex h-12 items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50 transition focus-within:border-[#4a9a64] focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-50">
                  <span
                    aria-hidden="true"
                    className="pl-4 text-base font-medium text-slate-500"
                  >
                    ৳
                  </span>
                  <input
                    className="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-sm font-normal text-slate-800 outline-none placeholder:text-slate-400"
                    name="amount"
                    min="0.01"
                    placeholder="0"
                    required
                    step="0.01"
                    type="number"
                  />
                </span>
              </label>

              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Transaction date
                <input
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm font-normal text-slate-700 outline-none transition hover:border-slate-300 hover:bg-white focus:border-[#4a9a64] focus:bg-white focus:ring-4 focus:ring-emerald-50"
                  name="date"
                  required
                  type="date"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Category
                <select
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm font-normal text-slate-800 outline-none transition hover:border-slate-300 hover:bg-white focus:border-[#4a9a64] focus:bg-white focus:ring-4 focus:ring-emerald-50"
                  defaultValue="Food"
                  name="category"
                >
                  <option value="Food">Food</option>
                  <option value="Salary">Salary</option>
                  <option value="Tuition">Tuition</option>
                  <option value="Business">Business</option>
                  <option value="Education">Education</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Grocery">Grocery</option>
                  <option value="Transport">Transport</option>
                  <option value="Bills">Bills</option>
                  <option value="Health">Health</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              <label className="grid gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
                <span>
                  Description{" "}
                  <span className="font-normal text-slate-400">
                    (optional)
                  </span>
                </span>
                <textarea
                  className="min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm font-normal text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-[#4a9a64] focus:bg-white focus:ring-4 focus:ring-emerald-50"
                  name="description"
                  placeholder="Add any helpful notes or receipt details..."
                  rows="3"
                />
              </label>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
              <button
                className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a9a64]"
                type="button"
              >
                Cancel
              </button>
              <button
                className="h-11 rounded-xl bg-[#287446] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20643b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a9a64] disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Saving..." : "Save Transaction"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};

export default AddTransaction;

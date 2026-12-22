import { FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useState } from "react";
import { API_URL } from "../../services/api";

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
    <main className="min-h-screen w-full bg-slate-50 px-5 py-8 text-slate-900 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
      <div className="mx-auto w-full">
        <Link
          to={"/"}
          className="mb-4 inline-flex items-center gap-2 border-0 bg-transparent p-0 text-sm font-medium text-slate-600 transition hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
          type="button"
        >
          <FiArrowLeft aria-hidden="true" className="text-sm" />
          Back to Transactions
        </Link>

        <header className="mb-7">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Record a new transaction
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Enter your income or expense details below to keep your balance up
            to date.
          </p>
        </header>

        <section
          aria-label="New transaction details"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10"
        >
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-8 xl:gap-y-6">
              <fieldset className="md:col-span-2 xl:col-span-3">
                <label className="grid gap-2 text-sm font-medium text-slate-700">
                  Transaction Type
                  <select
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-normal text-slate-800 outline-none transition hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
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

              <label className="grid gap-2 text-sm font-medium text-slate-700 md:col-span-2 xl:col-span-3">
                Transaction title
                <input
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-normal text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  name="title"
                  placeholder="e.g., Weekly grocery shopping"
                  type="text"
                  required
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Amount (BDT)
                <span className="flex h-12 items-center overflow-hidden rounded-lg border border-slate-200 bg-white transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
                  <span
                    aria-hidden="true"
                    className="pl-4 text-base text-slate-500"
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

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Transaction date
                <input
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-normal text-slate-700 outline-none transition hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  name="date"
                  required
                  type="date"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Category
                <select
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm font-normal text-slate-800 outline-none transition hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  defaultValue="Food"
                  name="category"
                >
                  <option value="Food">Food</option>
                  <option value="Salary">Salary</option>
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

              <label className="grid gap-2 text-sm font-medium text-slate-700 md:col-span-2 xl:col-span-3">
                Description{" "}
                <span className="font-normal text-slate-400">(optional)</span>
                <textarea
                  className="min-h-28 w-full resize-y rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  name="description"
                  placeholder="Add any helpful notes or receipt details..."
                  rows="3"
                />
              </label>
            </div>

            <div className="mt-7 flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                className="h-11 rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                type="button"
              >
                Cancel
              </button>
              <button
                className="h-11 rounded-lg border border-indigo-600 bg-indigo-600 px-5 text-sm font-medium text-white shadow-sm transition hover:border-indigo-700 hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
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

import { FaArrowTrendUp } from "react-icons/fa6";
import { TbCurrencyTaka } from "react-icons/tb";
import formatCurrency from "./formatCurrency";

const TotalIncome = ({ amount, loading }) => {
  return (
    <div className="min-w-0">
      <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 truncate text-xs font-medium text-slate-500 sm:text-sm">
            Total Income
          </p>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
            <FaArrowTrendUp aria-hidden="true" className="h-4 w-4" />
          </span>
        </div>
        <div className="flex min-w-0 items-center gap-1.5 text-slate-900">
          <TbCurrencyTaka
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-emerald-700"
          />
          <p
            className="min-w-0 truncate text-base font-bold leading-tight tracking-tight tabular-nums sm:text-lg"
            title={loading ? "Loading" : formatCurrency(amount)}
          >
            {loading ? "..." : formatCurrency(amount)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TotalIncome;

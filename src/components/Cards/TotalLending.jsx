import { TbMoneybagMinus } from "react-icons/tb";
import { TbCurrencyTaka } from "react-icons/tb";
import formatCurrency from "./formatCurrency";

const TotalLending = ({ amount, loading }) => {
  return (
    <div className="flex-1 min-w-0">
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex justify-between items-center gap-2 text-sm">
          <p>Total Lending Money</p>
          <TbMoneybagMinus className="bg-purple-200 text-purple-700 p-2 rounded-full text-3xl" />
        </div>
        <div className="flex items-center gap-2 mt-4 text-2xl">
          <TbCurrencyTaka />
          <p className=" font-bold">{loading ? "..." : formatCurrency(amount)}</p>
        </div>
      </div>
    </div>
  );
};

export default TotalLending;

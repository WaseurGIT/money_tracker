import { TbMoneybagPlus } from "react-icons/tb";
import { TbCurrencyTaka } from "react-icons/tb";
import formatCurrency from "./formatCurrency";

const TotalBorrow = ({ amount, loading }) => {
  return (
    <div className="flex-1 min-w-0">
      <div className=" bg-white p-4 rounded-lg shadow-md">
        <div className="flex justify-between items-center text-sm gap-2">
          <p>Total Borrow</p>
          <TbMoneybagPlus className="bg-yellow-200 text-yellow-800 p-2 rounded-full text-3xl" />
        </div>
        <div className="flex items-center gap-2 text-2xl mt-4">
          <TbCurrencyTaka />
          <p className=" font-bold">{loading ? "..." : formatCurrency(amount)}</p>
        </div>
      </div>
    </div>
  );
};

export default TotalBorrow;

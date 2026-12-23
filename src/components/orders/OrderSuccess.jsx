import { HiOutlineCheckCircle } from "react-icons/hi2";
import { useNavigate, useParams } from "react-router-dom";

const OrderSuccess = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">

      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">

        <HiOutlineCheckCircle className="mx-auto text-7xl text-green-500" />

        <h1 className="mt-5 text-3xl font-bold text-gray-900">
          Order Placed Successfully!
        </h1>

        <p className="mt-3 text-gray-500">
          Thank you for your order. Your order has been confirmed.
        </p>

        <div className="mt-6 rounded-xl bg-gray-50 p-4">
          <p className="text-sm text-gray-500">
            Order ID
          </p>

          <p className="mt-1 break-all font-semibold text-gray-900">
            {id}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">

          <button
            onClick={() => navigate("/my-orders")}
            className="flex-1 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            View My Orders
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex-1 rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Continue Shopping
          </button>

        </div>

      </div>

    </div>
  );
};

export default OrderSuccess;
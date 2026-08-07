import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { deleteEmployee, setAllData } from "../Redux/createformSlice";
import { API_URL } from "../config/api";
import toast from "react-hot-toast";

const Cart = () => {
  const AllData = useSelector((state) => state.createform.storedata);
  const dispatch = useDispatch();
  const [deletingId, setDeletingId] = useState(null);

  const fetchEmployees = useCallback(
    async (signal) => {
      const res = await fetch(`${API_URL}/api/v1/getallemp`, { signal });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch employees");
      }

      dispatch(setAllData(Array.isArray(data.data) ? data.data : []));
    },
    [dispatch]
  );

  useEffect(() => {
    const controller = new AbortController();

    fetchEmployees(controller.signal).catch((error) => {
      if (error.name !== "AbortError") {
        console.log(error);
      }
    });

    return () => controller.abort();
  }, [fetchEmployees]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");

    if (!confirmDelete) return;

    setDeletingId(id);

    try {
      const res = await fetch(`${API_URL}/api/v1/deleteemp/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || "Delete failed");
        return;
      }

      dispatch(deleteEmployee(data.data?._id || id));
      toast.success(data.message || "Employee deleted successfully");
      fetchEmployees().catch((error) => console.log(error));
    } catch (error) {
      console.log(error);
      toast.error("Cannot connect to the server");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 place-items-center">
      {Array.isArray(AllData) &&
        AllData.filter((emp) => emp && emp._id).map((emp) => (
          <div
            key={emp._id}
            className="w-full max-w-md rounded-3xl p-5 sm:p-6
        bg-gradient-to-b from-white/80 to-cyan-200/40
        backdrop-blur-xl shadow-xl border border-white/40
        transition-transform duration-300 hover:scale-105"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full
              bg-cyan-300 flex items-center justify-center
              text-white text-lg sm:text-xl font-bold shadow-md"
                >
                  {emp?.firstName?.charAt(0) || "?"}
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
                    {emp?.firstName || "N/A"} {emp?.lastName || ""}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {emp?.position || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6 text-center">
              <div className="flex-1">
                <h1 className="font-semibold text-gray-800 text-sm sm:text-base">
                  Email
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 break-words">
                  {emp?.email || "N/A"}
                </p>
              </div>

              <div className="flex-1">
                <h1 className="font-semibold text-gray-800 text-sm sm:text-base">
                  Salary
                </h1>
                <p className="text-sm text-gray-500">Rs. {emp?.salary || 0}</p>
              </div>

              <div className="flex-1">
                <h1 className="font-semibold text-gray-800 text-sm sm:text-base">
                  Phone
                </h1>
                <p className="text-sm text-gray-500">{emp?.phone || "N/A"}</p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6">
              <Link
                to={`/UpdateEmp/${emp._id}`}
                className="p-3 rounded-full bg-white shadow-md hover:bg-cyan-100 transition-transform duration-300 hover:rotate-12 active:rotate-180"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(emp._id)}
                disabled={deletingId === emp._id}
                className="p-3 rounded-full bg-white shadow-md hover:bg-red-100 transition cursor-pointer"
              >
                {deletingId === emp._id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
    </div>
  );
};

export default Cart;

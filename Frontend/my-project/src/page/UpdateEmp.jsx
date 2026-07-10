import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateEmployee } from "../Redux/createformSlice";
import toast from "react-hot-toast";
import { API_URL } from "../config/api";

const UpdateEmp = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const employee = useSelector((state) =>
    state.createform.storedata.find((emp) => emp._id === id)
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: employee,
  });

  useEffect(() => {
    if (employee) {
      reset(employee);
      return;
    }

    const controller = new AbortController();

    const fetchEmployee = async () => {
      try {
        const res = await fetch(`${API_URL}/api/v1/getallempbyid/${id}`, {
          signal: controller.signal,
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          toast.error(data.message || "Employee not found");
          return;
        }

        reset(data.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          toast.error("Cannot load employee data");
        }
      }
    };

    fetchEmployee();

    return () => controller.abort();
  }, [employee, id, reset]);

  const onSubmit = async (formData) => {
    try {
      const res = await fetch(`${API_URL}/api/v1/updateemp/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || "Update failed");
        return;
      }

      toast.success("Updated Successfully");
      dispatch(updateEmployee(data.data));
      navigate("/");
    } catch (error) {
      toast.error("Cannot connect to the server");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Update Employee
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <input
              {...register("firstName", { required: "Required" })}
              placeholder="First Name"
              className="input"
            />
            <p className="error">{errors.firstName?.message}</p>
          </div>

          <div>
            <input
              {...register("lastName", { required: "Required" })}
              placeholder="Last Name"
              className="input"
            />
            <p className="error">{errors.lastName?.message}</p>
          </div>

          <div>
            <input
              {...register("position", { required: "Required" })}
              placeholder="Position"
              className="input"
            />
            <p className="error">{errors.position?.message}</p>
          </div>

          <div>
            <input
              {...register("salary", { required: "Required" })}
              placeholder="Salary"
              type="number"
              className="input"
            />
            <p className="error">{errors.salary?.message}</p>
          </div>

          <div className="md:col-span-2">
            <input
              {...register("address", { required: "Required" })}
              placeholder="Address"
              className="input"
            />
            <p className="error">{errors.address?.message}</p>
          </div>

          <div>
            <input
              {...register("email", { required: "Required" })}
              placeholder="Email"
              type="email"
              className="input"
            />
            <p className="error">{errors.email?.message}</p>
          </div>

          <div>
            <input
              {...register("phone", { required: "Required" })}
              placeholder="Phone"
              className="input"
            />
            <p className="error">{errors.phone?.message}</p>
          </div>
        </div>

        <button className="w-full mt-6 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold">
          Submit
        </button>
      </form>

      <style jsx>{`
        .input {
          width: 100%;
          border: 1px solid #ddd;
          padding: 12px;
          border-radius: 10px;
          outline: none;
        }
        .input:focus {
          border-color: #2563eb;
        }
        .error {
          color: red;
          font-size: 12px;
        }
      `}</style>
    </div>
  );
};

export default UpdateEmp;

import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { type OwnerFormRequest } from "../types";
import { sendJson} from "../api";
import { useState } from "react";


export default function OwnerCreateFrom() {

    const navigate = useNavigate();

  const [error, setError] = useState(); 

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OwnerFormRequest>({
    defaultValues: { name: "",  email: "", address: "",  phoneNumber: "", isActive: true },
  });



  const onSubmit: SubmitHandler<OwnerFormRequest> = async (data) => {
    try {
      await sendJson("/Owner", "POST", data);
      navigate("/owners");
    }
    catch (e: any) {
      setError(e.message || "Failed to request data");
    }
  };

  

  if (error) return <div>Failed to request data</div>;


  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">

        <div>
          <label htmlFor="name"> Name</label>
          <input
            id="name"
            className="mt-1 w-full rounded border border-border p-2 bg-white"
            aria-invalid={errors.name ? "true" : "false"}
            {...register("name", { 
              required: "Name is required",
              maxLength: { value: 100, message: "Max 100 characters"} },
            )}
          />
          {errors.name && <p role="alert" className="text-red-700 text-sm">{errors.name.message}</p>}

        </div>

        <div>
          <label htmlFor="email">Email</label>
              <input
              id="email"
              type="email"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.email ? "true" : "false"}
              {...register("email", { 
                required: "Email is required",
                maxLength: { value: 100, message: "Max 100 characters"} },
              )}
            />
            {errors.email && <p role="alert" className="text-red-700 text-sm">{errors.email.message}</p>}
        </div>


        <div>
          <label htmlFor="address">Address</label>
              <input
              id="address"
              type="text"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.address ? "true" : "false"}
              {...register("address", { 
                required: "address is required",
                maxLength: { value: 100, message: "Max 100 characters"} },
              )}
            />
            {errors.address && <p role="alert" className="text-red-700 text-sm">{errors.address.message}</p>}
        </div>


        <div>
          <label htmlFor="phoneNumber">PhoneNumber</label>
              <input
              id="phoneNumber"
              type="tel"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.phoneNumber ? "true" : "false"}
              {...register("phoneNumber", { 
                required: "PhoneNumber is required",
                maxLength: { value: 20, message: "Max 20 characters"} },
              )}
            />
            {errors.phoneNumber && <p role="alert" className="text-red-700 text-sm">{errors.phoneNumber.message}</p>}
        </div>



        <div>
          <label htmlFor="isActive">Active</label>
              <input
              id="isActive"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.isActive ? "true" : "false"}
              {...register("isActive")}
            />
            {errors.isActive && <p role="alert" className="text-red-700 text-sm">{errors.isActive.message}</p>}
        </div>


          <button type="submit" disabled={isSubmitting} className="bg-brand hover:bg-brand-hover text-white text-center font-bold py-3 px-6 rounded cursor-pointer">
            {isSubmitting ? "Saving..." : "Create Owner"}
          </button>
      </form>
    </div>
  )

}

import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { type VetFormCreateRequest } from "../types";
import { sendJson} from "../api";
import { useState } from "react";


export default function VetCreateFrom() {

   const navigate = useNavigate();

  const [error, setError] = useState(); 

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VetFormCreateRequest>({
    defaultValues: { name: "", specialisation: "",  email: "", phonenumber: "" },
  });



  const onSubmit: SubmitHandler<VetFormCreateRequest> = async (data) => {
    try {
      await sendJson("/Vet", "POST", data);
      navigate("/vets");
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
            <label htmlFor="specialisation">Specialisation</label>
              <input
              id="specialisation"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.specialisation ? "true" : "false"}
              {...register("specialisation", { 
                required: "Specialisation is required",
                maxLength: { value: 100, message: "Max 100 characters"} },
              )}
            />
            {errors.specialisation && <p role="alert" className="text-red-700 text-sm">{errors.specialisation.message}</p>}
        </div>

        <div>
          <label htmlFor="email">Email</label>
              <input
              id="email"
              type="tel"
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
          <label htmlFor="phoneNumber">PhoneNumber</label>
              <input
              id="phoneNumber"
              type="number"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.phonenumber ? "true" : "false"}
              {...register("phonenumber", { 
                required: "PhoneNumber is required",
                maxLength: { value: 20, message: "Max 20 characters"} },
              )}
            />
            {errors.phonenumber && <p role="alert" className="text-red-700 text-sm">{errors.phonenumber.message}</p>}
        </div>


          <button type="submit" disabled={isSubmitting} className="bg-brand hover:bg-brand-hover text-white text-center font-bold py-3 px-6 rounded cursor-pointer">
            {isSubmitting ? "Saving..." : "Create Vet"}
          </button>
      </form>
    </div>
  )

}

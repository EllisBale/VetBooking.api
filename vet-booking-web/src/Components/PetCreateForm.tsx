import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { type PetFormRequest } from "../types";
import { sendJson} from "../api";
import { useState } from "react";


export default function PetCreateFrom() {

    const navigate = useNavigate();

  const [error, setError] = useState(); 

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PetFormRequest>({
    defaultValues: { name: "", species: "", breed: "", dateOfBirth: "", isDeceased: false, deceasedDate: null,  
        weightKg: null, gender: "", isNeutered: false, colourAndMarkings: "", microchipNumber: null, allergies: "",
        handlingNotes: "", medicalNotes: "", insuranceProvider: "", policyNumber: "", ownerId: null
    },
  });



  const onSubmit: SubmitHandler<PetFormRequest> = async (data) => {
    try {
        
      await sendJson("/Pet", "POST", data);
      navigate("/pets");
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
          <label htmlFor="species">Species</label>
              <input
              id="species"
              type="text"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.species ? "true" : "false"}
              {...register("species", { 
                required: "species is required",
                maxLength: { value: 100, message: "Max 100 characters"} },
              )}
            />
            {errors.species && <p role="alert" className="text-red-700 text-sm">{errors.species.message}</p>}
        </div>


        <div>
          <label htmlFor="breed">Breed</label>
              <input
              id="breed"
              type="text"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.breed ? "true" : "false"}
              {...register("breed", { 
                maxLength: { value: 200, message: "Max 200 characters"} },
              )}
            />
            {errors.breed && <p role="alert" className="text-red-700 text-sm">{errors.breed.message}</p>}
        </div>


        <div>
          <label htmlFor="dateOfBirth">DateOfBirth</label>
              <input
              id="dateOfBirth"
              type="date"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.dateOfBirth ? "true" : "false"}
              {...register("dateOfBirth", { 
                required: "date Of Birth is required",
                 },
              )}
            />
            {errors.dateOfBirth && <p role="alert" className="text-red-700 text-sm">{errors.dateOfBirth.message}</p>}
        </div>



        <div>
          <label htmlFor="isDeceased">Is Deceased</label>
              <input
              id="isDeceased"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.isDeceased ? "true" : "false"}
              {...register("isDeceased")}
            />
            {errors.isDeceased && <p role="alert" className="text-red-700 text-sm">{errors.isDeceased.message}</p>}
        </div>


        <div>
          <label htmlFor="deceasedDate">Deceased Date</label>
              <input
              id="deceasedDate"
              type="date"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.deceasedDate ? "true" : "false"}
              {...register("deceasedDate")}
            />
            {errors.deceasedDate && <p role="alert" className="text-red-700 text-sm">{errors.deceasedDate.message}</p>}
        </div>


        <div>
          <label htmlFor="weightKg">Weight(Kg)</label>
              <input
              id="weightKg"
              type="number"
              step={0.01}
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.weightKg ? "true" : "false"}
              {...register("weightKg")}
            />
            {errors.weightKg && <p role="alert" className="text-red-700 text-sm">{errors.weightKg.message}</p>}
        </div>

        <div>
          <label htmlFor="gender">Gender</label>
              <input
              id="gender"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.gender ? "true" : "false"}
              {...register("gender", {
                required: "Gender is required",
                maxLength: { value: 200, message: "Max 200 characters"}
              })}
            />
            {errors.gender && <p role="alert" className="text-red-700 text-sm">{errors.gender.message}</p>}
        </div>


        <div>
          <label htmlFor="isNeutered">Neutered</label>
              <input
              id="isNeutered"
              type="checkbox"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.isNeutered ? "true" : "false"}
              {...register("isNeutered", {
              })}
            />
            {errors.isNeutered && <p role="alert" className="text-red-700 text-sm">{errors.isNeutered.message}</p>}
        </div>


        
        <div>
          <label htmlFor="colourAndMarkings">Colour and Markings</label>
              <input
              id="colourAndMarkings"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.colourAndMarkings ? "true" : "false"}
              {...register("colourAndMarkings", {
                maxLength: { value: 100, message: "Max 100 characters"}
              })}
            />
            {errors.colourAndMarkings && <p role="alert" className="text-red-700 text-sm">{errors.colourAndMarkings.message}</p>}
        </div>


        <div>
          <label htmlFor="microchipNumber">MicroChip Number</label>
              <input
              id="microchipNumber"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.microchipNumber ? "true" : "false"}
              {...register("microchipNumber", {
                maxLength: { value: 15, message: "Max 15 characters"}
              })}
            />
            {errors.microchipNumber && <p role="alert" className="text-red-700 text-sm">{errors.microchipNumber.message}</p>}
        </div>


        <div>
          <label htmlFor="allergies">Allergies</label>
              <input
              id="allergies"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.allergies ? "true" : "false"}
              {...register("allergies", {
                maxLength: { value: 100, message: "Max 100 characters"}
              })}
            />
            {errors.allergies && <p role="alert" className="text-red-700 text-sm">{errors.allergies.message}</p>}
        </div>



        <div>
          <label htmlFor="handlingNotes">Handling Notes</label>
              <input
              id="handlingNotes"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.handlingNotes ? "true" : "false"}
              {...register("handlingNotes", {
                maxLength: { value: 1000, message: "Max 1000 characters"}
              })}
            />
            {errors.handlingNotes && <p role="alert" className="text-red-700 text-sm">{errors.handlingNotes.message}</p>}
        </div>
        

        <div>
          <label htmlFor="medicalNotes">Medical Notes</label>
              <input
              id="medicalNotes"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.medicalNotes ? "true" : "false"}
              {...register("medicalNotes", {
              })}
            />
            {errors.medicalNotes && <p role="alert" className="text-red-700 text-sm">{errors.medicalNotes.message}</p>}
        </div>


        <div>
          <label htmlFor="insuranceProvider">Insurance Provider</label>
              <input
              id="insuranceProvider"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.insuranceProvider ? "true" : "false"}
              {...register("insuranceProvider", {
                maxLength: { value: 100, message: "Max 100 characters"}
              })}
            />
            {errors.insuranceProvider && <p role="alert" className="text-red-700 text-sm">{errors.insuranceProvider.message}</p>}
        </div>


        <div>
          <label htmlFor="policyNumber">Policy Number</label>
              <input
              id="policyNumber"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.policyNumber ? "true" : "false"}
              {...register("policyNumber", {
              })}
            />
            {errors.policyNumber && <p role="alert" className="text-red-700 text-sm">{errors.policyNumber.message}</p>}
        </div>


        <div>
          <label htmlFor="ownerId">Owner</label>
              <input
              id="ownerId"
              type="number"
              className="mt-1 w-full rounded border border-border p-2 bg-white"
              aria-invalid={errors.ownerId ? "true" : "false"}
              {...register("ownerId", {
              })}
            />
            {errors.ownerId && <p role="alert" className="text-red-700 text-sm">{errors.ownerId.message}</p>}
        </div>


          <button type="submit" disabled={isSubmitting} className="bg-brand hover:bg-brand-hover text-white text-center font-bold py-3 px-6 rounded cursor-pointer">
            {isSubmitting ? "Saving..." : "Create Owner"}
          </button>
      </form>
    </div>
  )

}

import type { PetDetailsResponse } from "../types";
import { useEffect, useState } from "react";
import { getJson } from "../api";
import { Link, useNavigate, useParams } from "react-router-dom";

const PetDetails = () => {

    const params = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [pet, setPet] = useState<PetDetailsResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchDetails() {
            try {
                const data = await getJson<PetDetailsResponse>(`/pet/${params.id}`);
                setPet(data);
            }
            catch (e: any) {
                setError(e.message || "Failed to load pet.")
            }
        }

        if (params.id) {
            fetchDetails();
        }
    
    }, [params.id]);


    if (error) return <div>{error}</div>
    if (!pet) return <div>Loading pet details...</div>



    return (
        <div>
            {/* Navigation */}
            <div className="flex justify-between items-center border-b pb-4 border-border">
                <button
                    onClick={() => navigate(-1)}
                    className="px-4 py-2 bg-slate-200 text-white dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg font-semibold transition cursor-pointer"
                >
                ← Back
                </button>
                <h1 className="text-2xl font-bold">{pet.name}</h1>
            </div>

            
            {/* Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            
                {/* Identification & Details */}
                <div className="bg-white rounded-xl border border-border shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Identification & Details</h3>
                    <p>Name: {pet.name}</p>
                    <p>Status: {pet.isDeceased ? "Deceased" : "Alive"}</p>
                    {pet.deceasedDate ? pet.deceasedDate : null}
                    <p>Gender: {pet.gender}</p>
                    <p>Neutered: {pet.isNeutered ? "Yes" : "No"}</p>
                    <p>DOB: {pet.dateOfBirth}</p>
                    <p>Weight: {pet?.weightKg}</p>
                    <p>Colour and Markings: {pet?.colourAndMarkings}</p>
                    <p>Species: {pet.species}</p>
                    <p>Breed: {pet.breed}</p>
                    <p>Microchip Number: {pet?.microchipNumber}</p>
                    <p>Insurance Provider: {pet?.insuranceProvider}</p>
                    <p>Policy Number: {pet?.policyNumber}</p>
                    
                    <hr className="mt-2 border-border" />
                    <h4 className="mt-2 text-lg">Owner Details</h4>
                        {pet.owner ? (
                            <div>
                                <p>Name: {pet.owner?.name}</p>
                                <p>Email: {pet.owner?.email}</p>
                                <p>Phone: {pet.owner?.phoneNumber}</p>
                                <p>Address: {pet.owner?.address}</p>
                            </div>
                        ) : (
                            <div>
                                No Owner
                            </div>
                        )}
                </div>


                {/* Clinical & Safety Flags */}
                <div className="bg-white rounded-xl border border-border shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Clinical & Safety Flags</h3>
                        <h4>Allergies:</h4>
                        <div className="border border-border rounded-lg p-2 min-h-20 max-h-40 scroll-smooth scrollbar-thin overflow-auto">
                            <p>
                                {pet.allergies}
                            </p>
                        </div>
                        <h4 className="mt-2">Handling Notes:</h4>
                        <div className="border border-border rounded-lg p-2 min-h-20 max-h-40 scroll-smooth scrollbar-thin overflow-auto">
                            <p>
                               {pet.handlingNotes}
                            </p>
                        </div>

                        <h4 className="mt-2">Medical Notes:</h4>
                        <div className="border border-border rounded-lg p-2 min-h-20 max-h-40 scroll-smooth scrollbar-thin overflow-auto">
                            <p>
                               {pet.medicalNotes}
                            </p>
                        </div>  
                </div>


                {/* Appointment History */}
                <div className="col-span-full bg-white rounded-xl border border-border shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Appointment History</h3>
                    {pet.appointments.length > 0 ? (
                        pet.appointments.map((app) => (
                            <div key={app.id}>
                                <Link to={`/appointments/${app.id}`}
                                    className="text-slate-100 dark:text-slate-900 hover:text-[#7850e6] hover:underline hover:decoration-[#7850e6]">
                                    {app.startUtc} - {app.vetName} {app.status}  {`(${app.appointmentTypeName})`} 
                                </Link>
                            </div>
                        ))
                    ) : (
                        <p>No appointment history for this owner. </p>
                    )}
    
                </div> 

            </div>
        </div>
    )
}
export default PetDetails;
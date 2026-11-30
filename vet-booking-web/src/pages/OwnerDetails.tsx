import type { OwnerDetailReponse } from "../types";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getJson } from "../api";


const OwnerDetails = () => {


    const params = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [owner, setOwner] = useState<OwnerDetailReponse | null >(null);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        async function fetchDetails() {
            try {
                const data = await getJson<OwnerDetailReponse>(`/owner/${params.id}`);
                setOwner(data);
            }
            catch (e: any) {
                setError(e.message || "Failed to fetch owner");
            }
        }

        if (params.id) {
            fetchDetails();
        }

    }, [params.id]);



    if (error) return <div className="text-center text-4xl">Error: {error}</div>
    if (!owner) return <div className="p-6">Owner not found.</div>;

    return (
        <div>
            {/* Navigation */}
            <div className="flex justify-between items-center border-b pb-4 dark:border-slate-800">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 bg-slate-200 text-white dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg font-semibold transition cursor-pointer"
                    >
                        ← Back
                    </button>
                    <h1 className="text-2xl font-bold">{owner.name}</h1>
                </div>

            {/* Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            
                {/* Contact Information */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Contact Information</h3>
                    <p>Phone: {owner.phoneNumber}</p>
                    <p>Email: {owner.email}</p>
                    <p>Address: {owner.address}</p>
                </div>

                {/* Registered Pets */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Registered Pets</h3>
                    {owner.pets.length > 0 ? (
                        owner.pets?.map((pet) => (
                            <div key={pet.id}>

                                <Link to={`/pets/${pet.id}`} 
                                    className="text-slate-100 dark:text-slate-900 hover:text-[#7850e6] hover:underline hover:decoration-[#7850e6]">
                                    - {pet.name} {` (${pet.breed})`}
                                </Link>
                            </div>
                        ))
                    ) : (
                        <p>No pets registered for this owner.</p>
                    )}
                    
                </div>

                {/* Appointment History */}
                <div className="col-span-full bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Appointment History</h3>
                    {owner.appointments.length > 0 ? (
                        owner.appointments?.map((app) => (
                            <div key={app.id}>
                                <Link to={`/appointments/${app.id}`}
                                    className="text-slate-100 dark:text-slate-900 hover:text-[#7850e6] hover:underline hover:decoration-[#7850e6]">
                                    {app.startUtc} - {app.petName} {`(${app.appointmentTypeName})`} 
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
export default OwnerDetails;
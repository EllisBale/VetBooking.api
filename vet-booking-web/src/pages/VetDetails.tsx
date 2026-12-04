import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { VetDetailsReponse } from "../types";
import { getJson } from "../api";

const VetDetails = () => {

    const params = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [vet, setVet] = useState<VetDetailsReponse | null>(null);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        async function fetchDetails() {
            try {
                const data = await getJson<VetDetailsReponse>(`/Vet/${params.id}`);
                setVet(data);
            }
            catch (e: any) {
                setError(e.message || "Failed to load vet.")
            }
        }

        if (params.id) {
            fetchDetails();
        }

    }, [params.id])



    if (error) return <div>{error}</div>
    if (!vet) return <div>Loading vet details...</div>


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
                <h1 className="text-2xl font-bold">{vet.name}</h1>
            </div>


        {/* Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            
                {/* Vet Details */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Vet Details</h3>
                    <p>Name: {vet.name}</p>
                    <p>Specialisation: {vet.specialisation}</p>
                    <p>Email: {vet.email}</p>
                    <p>PhoneNumber: {vet.phoneNumber}</p>
                </div>


                {/* Working Hours */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Working Hours</h3>
                       
                </div>


                {/* Appointment History */}
                <div className="col-span-full bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Appointment History</h3>
                        {vet.appointments.length > 0 ? (
                            vet.appointments.map((app) => (
                              <div key={app.id}>
                                <Link to={`/appointments/${app.id}`}
                                    className="text-slate-100 dark:text-slate-900 hover:text-[#7850e6] hover:underline hover:decoration-[#7850e6]">

                                        {app.startUtc} - Vet: {app.vetName} | Status: {app.status} | {`(${app.appointmentTypeName})`} | Pet: {app.petName} | Owner: {app.ownerName} | Room: {app.examRoom}

                                </Link>
                              </div>  
                            ))   
                        ) : (
                            <div>No appointment history for this vet.</div>
                        )}

                </div> 

            </div>

    </div>
)



};
export default VetDetails;
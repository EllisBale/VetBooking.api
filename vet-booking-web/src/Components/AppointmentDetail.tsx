import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { getJson } from "../api";
import type { AppointmentDetailsResponse } from "../types";
import Spinner from "./Spinner";



export default function AppointmentDetail() {

    const params = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [appointment, setAppointment] = useState<AppointmentDetailsResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);



    useEffect(() => {
        async function fetchDetails() {
            try {
                const data = await getJson<AppointmentDetailsResponse>(`/appointment/${params.id}`);
                setAppointment(data);
                console.log(data);

            }
            catch (e: any){
                setError(e.message || "Failed to fetch appointment.");
            }

            finally {
                setIsLoading(false);
            }
        }
        if (params.id) {
            fetchDetails();
        }
    }, [params.id]);


    if (error) return <div className="text-center text-4xl">Error: {error}</div>
     if (isLoading) {
        return <Spinner />
    }
    if (!appointment) return <div className="p-6">Appointment not found.</div>;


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
                    <h1 className="text-2xl font-bold">Appointment #{appointment.id}</h1>
                    <span className="px-3 py-1 bg-accent-secondary text-white rounded-full text-sm font-semibold capitalize">
                        {appointment.status}
                    </span>
                </div>
            
            {/* Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            
                {/* Appointment Info */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Appointment Info</h3>
                    <p>Status: {appointment.status} </p>
                    <p>Start: {appointment.startUtc.slice(0, 10) + " - " + appointment.startUtc.slice(11, 16) }</p>
                    <p>End: {appointment.endUtc.slice(0, 10) + " - " + appointment.endUtc.slice(11, 16) } </p>
                    <p>Room: {appointment.examRoom}</p>
                    <p>Notes: {appointment.notes}</p>
                </div>

                {/* Patient & Owner */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Patient & Owner</h3>
                    <p>  Owner: <Link to={`/owners/${appointment.ownerId}`} className="text-slate-100 dark:text-slate-900 hover:text-accent-secondary hover:underline hover:decoration-[#7850e6]">
                            {appointment.ownerName}
                        </Link>
                    </p>
                    <p>Pet: <Link to={`/pets/${appointment.pet.id}`} className="text-slate-100 dark:text-slate-900 hover:text-accent-secondary  hover:underline hover:decoration-[#7850e6]">

                    
                         {appointment.pet.name} 
                        </Link>
                    </p>
                    <p>Species: {appointment.pet.species}</p>
                    <p>Breed: {appointment.pet.breed}</p>
                    <p>DOB: {appointment.pet.dateOfBirth}</p>
                    <p>PhoneNumber: {appointment.ownerPhoneNumber}</p>
                    <p>Email: {appointment.ownerEmail}</p>
                    
                </div>

                {/* Service & Billing */}
                <div className="col-span-full bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Service & Billing</h3>
                    <p>Service Type: {appointment.appointmentType.name}</p>
                    <p>Duration: {appointment.appointmentType.durationInMinutes} minutes</p>
                    <p>Vet: {appointment.vet.name}</p>
                    <p>Price: £{appointment.appointmentType.price} </p>
                </div> 

                {/* Notes */}
                <div className="col-span-full bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                    <h3 className="mb-8 text-2xl">Notes </h3>
                    <p>{appointment.notes}</p>
                </div>
            </div>
        </div>

        
    );
}
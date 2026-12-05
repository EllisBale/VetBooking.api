import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { DashboardResponse } from "../types";
import { getJson } from "../api";



const Home = () => {

    const [dashboard, setdashboard] = useState<DashboardResponse | null>(null);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        async function fetchDetails() {
            try {
                const data = await getJson<DashboardResponse>("/dashboard/");
                setdashboard(data);
            }
            catch (e: any) {
                setError(e.message || "Failed to load.")
            }
        }

        fetchDetails();
    }, []);


    
    if (error) return <div>{error}</div>
    if (!dashboard) return <div>Loading Dashboard details...</div>

    return (
        <div className="bg-background text-slate-800 antialiased">
            <div className="min-h-screen min-w-screen flex flex-col lg:flex-row">

                {/* Mobile Sidebar */}
                <div className="lg:hidden bg-white border-b border-slate-300 px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
    
                        <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-lg">
                                V
                        </div>
                        <span className="font-semibold  text-slate-900 tracking-tight">VetSystem</span>
                    </div>
                    <button className="p-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer">
                        
                        <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>
                </div>


                {/* Left Sidebar Navigation */}
                <aside id="sidebar" className="lg-flex flex-col w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-300 shrink-0 justify-between">
                    <div>
                        <div className="hidden lg:flex items-center gap-3 px-6 h-16 border-b border-slate-200">
                           <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-lg">
                                V
                            </div>
                            <span className="font-semibold  text-slate-900 tracking-tight">VetSystem</span>
                        </div>

                        {/* Navigation Links */}
                        <nav className="p-4  space-y-1.5">
                            <span>Dashboard</span>
                            <div className="mt-5 lg:flex-row space-y-5">
                                <div>
                                    <Link to={"/appointments"}>
                                        Appointments
                                    </Link>
                                </div>
                                <div>
                                    <Link to={"/pets"}>
                                        Pets
                                    </Link>
                                </div>
                                 <div>
                                    <Link to={"/owners"}>
                                        Owners
                                    </Link>
                                </div>
                                <div>
                                     <Link to={"/vets"}>
                                        Vets
                                    </Link>
                                </div>
                            </div>
                        </nav>
                    </div>
                    
                    <div className="relative flex flex-col">
                        <div className="flex-row p-4 border-t border-slate-200 relative top-0">
                            <div className="flex items-center gap-3">
                                UI
                            </div>
                            <div className="min-w-0 flex-1">
                                User
                            </div>
                        </div>
                    </div>
                </aside>

                <div className="flex-1 flex flex-col min-w-0 py-5 px-5 lg:px-20 ">  
                    <h1 className="text-3xl font-semibold">Clinic Operations Dashboard</h1>
                    <div className="grid grid-cols-2 lg:grid-cols-4 grid-rows-2 grid-flow-row gap-4 mt-5 min-w-100">

                            {/* Vet Details */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                                <h3 className="text-slate-600 mb-8 text-xl">Total Appointments</h3>
                                <p className="font-bold text-4xl">{dashboard.kpis.totalAppointmentsToday}</p>
                            
                            </div>

                            {/* Vet Details */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                                <h3 className="text-slate-600 mb-8 text-xl">Remaining Appointments</h3>
                                <p className="font-bold text-4xl">{dashboard.kpis.remainingAppointments}</p>
                            
                            </div>
                            {/* Vet Details */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                                <h3 className="text-slate-600 mb-8 text-xl">Check-in</h3>
                                <p className="font-bold text-4xl">{dashboard.kpis.checkInCount}</p>
                            
                            </div>


                            {/* Vet Details */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 transition-shadow hover:shadow-md">
                                <h3 className="text-slate-600 mb-8 text-xl">Vets on Duty</h3>
                                <p className="font-bold text-4xl">{dashboard.kpis.vetsOnDutyCount}</p>
                                <span className="text-slate-600">{dashboard.kpis.vetsOnDutyCount} consult rooms active</span>
                            
                            </div>
                    
                    </div>
                </div>

            
                

            </div>
        </div>
    )
}
export default Home;
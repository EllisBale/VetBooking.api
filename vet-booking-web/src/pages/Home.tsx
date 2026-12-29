import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import type { DashboardResponse } from "../types";
import { getJson } from "../api";
import { navItems } from "../constants/navItems";
import CalendarDay from "../components/CalendarDay";
import checkMark from "../assets/checkmarksvg.svg";
import Vets from "../assets/vetssvg.svg";
import List from "../assets/calendarcheckmarksvg.svg";
import Paw from "../assets/pawsvg.svg";

const Home = () => {
    const [dashboard, setdashboard] = useState<DashboardResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

    useEffect(() => {
        async function fetchDetails() {
            try {
                const data = await getJson<DashboardResponse>("/dashboard/");
                setdashboard(data);
            } catch (e: any) {
                setError(e.message || "Failed to load.");
            }
        }

        fetchDetails();
    }, []);



    if (error) return <div>{error}</div>;
    if (!dashboard) return <div>Loading Dashboard details...</div>;

    return (
        <div className="bg-background text-slate-800 antialiased">
            <div className="min-h-screen min-w-screen flex flex-col lg:flex-row">

                {/* Mobile Top Bar */}
                <div className="lg:hidden bg-white border-b border-slate-300 px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-lg">
                            V
                        </div>
                        <span className="font-semibold text-slate-900 tracking-tight">VetSystem</span>
                    </div>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        aria-expanded={isDropdownOpen}
                        aria-label="Toggle navigation menu"
                        className="p-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                        <svg
                            xmlns="http://w3.org"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            {isDropdownOpen ? (
                                <>
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </>
                            ) : (
                                <>
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Left Sidebar / Mobile Dropdown */}
                <aside
                    id="sidebar"
                    className={`${
                        isDropdownOpen ? "flex" : "hidden"
                    } lg:flex flex-col w-full lg:w-50 bg-white border-b lg:border-b-0 lg:border-r border-border shrink-0 justify-between`}
                >
                    <div>
                        <div className="hidden lg:flex items-center gap-3 px-6 h-16 border-b border-border">
                            <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-lg">
                                V
                            </div>
                            <span className="font-semibold text-slate-900 tracking-tight">VetSystem</span>
                        </div>

                        {/* Navigation Links */}
                        <nav className="p-4 space-y-1.5">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-2">
                                Dashboard
                            </span>
                            <div className="mt-3 flex flex-col space-y-1">
                                {navItems.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.path === "/"}
                                        onClick={() => setIsDropdownOpen(false)}
                                        className={({ isActive }) =>
                                            `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                                isActive
                                                    ? "bg-[#E6F4EE] text-teal-700"
                                                    : "text-slate-600 hover:text-teal-700 hover:bg-slate-50"
                                            }`
                                        }
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <img src={item.icon} alt="" className="w-4 h-4" />
                                            {item.label}
                                        </div>
                                    </NavLink>
                                ))}
                            </div>
                        </nav>
                    </div>

                    <div className="relative flex flex-col">
                        <div className="flex items-center gap-3 p-4 border-t border-border">
                            <div>UI</div>
                            <div className="min-w-0 flex-1">User</div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 flex flex-col min-w-0 py-5 px-5 lg:px-20">
                    <h1 className="text-3xl font-semibold m-5">Clinic Operations Dashboard</h1>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                        <div className="bg-white rounded-xl border border-border shadow-xs p-5 transition-shadow hover:shadow-md">
                             <div className="flex items-center justify-center row gap-3 mb-4">
                                <img src={List} alt="" className="w-6 h-6  bg-yellow-100" />
                                <h3 className="text-slate-600 text-xl xl:text-2xl">Todays Appointments</h3>
                            </div>
                            <p className="font-bold text-center text-4xl">{dashboard.kpis.totalAppointmentsToday}</p>
                        </div>

                        <div className="bg-white rounded-xl border border-border shadow-xs p-5 transition-shadow hover:shadow-md">
                           <div className="flex items-center justify-center row gap-3 mb-4">
                                <img src={Paw} alt="" className="w-6 h-6 bg-blue-200  rounded-sm" />
                                <h3 className="text-slate-600 text-xl xl:text-2xl">Remaining Appointments</h3>
                            </div>
                            <p className="font-bold text-center text-4xl">{dashboard.kpis.remainingAppointments}</p>
                        </div>

                        <div className="bg-white rounded-xl border border-border shadow-xs p-5 transition-shadow hover:shadow-md">
                            <div className="flex items-center justify-center row gap-3 mb-4">
                                <img src={checkMark} alt="" className="w-6 h-6 bg-emerald-200  rounded-full" />
                                <h3 className="text-slate-600 text-xl xl:text-2xl">Check-in</h3>
                            </div>
                            <p className="font-bold text-center text-4xl">{dashboard.kpis.checkInCount}</p>
                        </div>

                        <div className="bg-white rounded-xl border border-border shadow-xs p-5 transition-shadow hover:shadow-md">
                            <div className="flex items-center justify-center row gap-3 mb-4">
                                <img src={Vets} alt="" className="w-6 h-6 bg-gray-300  rounded-full" />
                                <h3 className="text-slate-600 text-xl xl:text-2xl">Vets on Duty</h3>
                            </div>
                            <p className="font-bold text-center text-4xl">{dashboard.kpis.vetsOnDutyCount}</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col  border bg-white lg:border-b-0 lg:border-r border-border pr-3 pl-5">
                    <div className="pr-2 py-5">
                        
                        <CalendarDay/>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Home;
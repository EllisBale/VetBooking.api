import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="bg-background text-slate-800 antialiased">
            <div className="min-h-screen flex flex-col lg:flex-row">

                {/* Mobile Sidebar */}
                <div className="lg:hidden bg-white border-b border-slate-300 px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
    
                        <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-lg">
                                V
                        </div>
                        <span className="font-semibold  text-slate-900 tracking-tight">VetSystem</span>
                    </div>
                    <button className="p-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer">
                        
                        <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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

            </div>
        </div>
    )
}
export default Home;
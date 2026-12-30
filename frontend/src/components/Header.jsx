import { Link, useLocation } from "react-router-dom";

function Header() {
    const location = useLocation();

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-md bg-white/90">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo / Title */}
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                    </div>
                    <div>
                        <span className="font-extrabold text-xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            CivicGIS
                        </span>
                        <span className="text-[10px] block font-semibold text-gray-400 uppercase tracking-wider leading-none">
                            Smart Council MVP
                        </span>
                    </div>
                </div>

                {/* Navigation Links */}
                <nav className="flex items-center space-x-1">
                    <Link
                        to="/"
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                            location.pathname === "/"
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                        }`}
                    >
                        Submit Complaint
                    </Link>
                    <Link
                        to="/map"
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                            location.pathname === "/map"
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                        }`}
                    >
                        Complaints Map Dashboard
                    </Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;

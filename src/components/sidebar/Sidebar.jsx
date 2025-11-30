import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
    const location = useLocation();
    const isDashboard = location.pathname === '/dashboard';
    const isEdit = location.pathname.startsWith('/edit');

    return (
        <div className="w-[345px] h-screen bg-[#FFFCF0] fixed left-0 top-0 flex flex-col items-center pt-[43px]">
            {/* Logo */}
            <Link
            to="/"
            >
            <div className="mb-[34px]">
                <img
                    src="/logo.png"
                    alt="Uplers Logo"
                    className="h-7 w-auto"
                />
            </div>
            </Link>
            

            {/* Dashboard Button */}
            <Link
                to="/dashboard"
                className={`w-[257px] h-[34px] rounded-[5px] flex items-center justify-center gap-[10px] px-[10px] py-[10px] mb-[10px] ${
                    isDashboard ? 'bg-[#FFEC9B]' : 'bg-transparent'
                }`}
            >
                <span className="text-[#000000] text-[15px] font-medium leading-[1.219]">
                    Dashboard
                </span>
            </Link>

            {/* Edit Button */}
            <Link
                to="/edit"
                className={`w-[257px] h-[34px] rounded-[5px] flex items-center justify-center gap-[10px] px-[10px] py-[10px] ${
                    isEdit ? 'bg-[#FFEC9B]' : 'bg-transparent'
                }`}
            >
                <span className="text-[#000000] text-[15px] font-medium leading-[1.219]">
                    Edit
                </span>
            </Link>
        </div>
    );
}


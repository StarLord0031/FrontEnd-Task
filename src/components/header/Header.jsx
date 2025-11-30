import React from 'react';
import Button from '../Button';

export default function Header() {
    return (
        <header className="w-full bg-[#FFFCF0] overflow-hidden" style={{ maxWidth: '100vw' }}>
            <div className="w-[1000px] max-w-full mx-auto flex items-center justify-between py-[40px] ">
                {/* LEFT — LOGO */}
                <div className="flex items-center">
                    <img
                        src="/logo.png"
                        alt="uplers logo"
                        className="h-7 w-auto"
                    />
                </div>

                {/* CENTER — NAV MENU */}
                <nav className="flex items-center" style={{ gap: '20px' }}>
                    <div className="flex items-center gap-0.5 cursor-pointer">
                        <span className="text-[#231F20] text-xs font-medium">Page</span>
                        <svg width="9" height="5" viewBox="0 0 9 5" fill="none">
                            <path d="M0 0L4.5 5L9 0H0Z" fill="#231F20"/>
                        </svg>
                    </div>
                    <div className="flex items-center gap-0.5 cursor-pointer">
                        <span className="text-[#231F20] text-xs font-medium">For Companies</span>
                        <svg width="9" height="5" viewBox="0 0 9 5" fill="none">
                            <path d="M0 0L4.5 5L9 0H0Z" fill="#231F20"/>
                        </svg>
                    </div>
                    <div className="flex items-center gap-0.5 cursor-pointer">
                        <span className="text-[#231F20] text-xs font-medium">For Talent</span>
                        <svg width="9" height="5" viewBox="0 0 9 5" fill="none">
                            <path d="M0 0L4.5 5L9 0H0Z" fill="#231F20"/>
                        </svg>
                    </div>
                    <a className="text-[#231F20] text-xs font-medium cursor-pointer">AI Recruitment</a>
                    <a className="text-[#231F20] text-xs font-medium cursor-pointer">Blogs</a>
                    <a className="text-[#231F20] text-xs font-medium cursor-pointer">Pricing</a>
                </nav>

                {/* RIGHT — BUTTONS */}
                <div className="flex items-center gap-[10px]">
                <Button
                                bgColor="bg-[#FFDA30]"
                                textColor="text-[black]"
                                padding="px-[10px] py-[10px]"
                                
                                className="my-4 w-fit"

                            >
                                 Hire a Talent
                            </Button>
                            <Button
                                bgColor="bg-[#0F0E0E]"
                                textColor="text-[white]"
                                padding="px-[10px] py-[10px]"
                              
                                className="my-4 w-fit"

                            >
                                Find a Job
                            </Button>
                </div>
            </div>
        </header>
    );
}

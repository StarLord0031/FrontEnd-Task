import React from 'react';

export default function Trust() {
    return (
        <section className="w-full bg-[#FFFFFD] px-[40px] py-[72px] overflow-hidden" style={{ maxWidth: '100vw' }}>
            <div style={{ paddingLeft: '42px', paddingRight: '42px', maxWidth: '100%' }}>
                <div className="max-w-[1080px] mx-auto flex flex-col items-center" style={{ gap: '72px' }}>
                {/* Title and Logos */}
                <div className="flex items-center w-full" style={{ gap: '40px' }}>
                    <h2 className="text-[#0F0E0E] text-base font-semibold leading-[1.219]" style={{ fontFamily: 'Montserrat', flexShrink: 0 }}>
                        Tech leaders trust<br />
                        <span className='text-[#FFDA30]'>uplers</span> to quickly<br />
                        source qualified talent
                    </h2>
                    <div className="flex items-center flex-1 justify-center" style={{ gap: '48px' }}>
                        <img 
                            src="/images/hackerrank.png" 
                            alt="Company logos" 
                            className="h-8 w-auto"
                        />
                    </div>
                    <div className="flex items-center flex-1 justify-center" style={{ gap: '48px' }}>
                        <img 
                            src="/images/airbnb.png" 
                            alt="Company logos" 
                            className="h-8 w-auto"
                        />
                    </div>
                    <div className="flex items-center flex-1 justify-center" style={{ gap: '48px' }}>
                        <img 
                            src="/images/gitlab.png" 
                            alt="Company logos" 
                            className="h-8 w-auto"
                        />
                    </div>
                    <div className="flex items-center flex-1 justify-center" style={{ gap: '48px' }}>
                        <img 
                            src="/images/airbase.png" 
                            alt="Company logos" 
                            className="h-8 w-auto"
                        />
                    </div>
                    <div className="flex items-center flex-1 justify-center" style={{ gap: '48px' }}>
                        <img 
                            src="/images/lead.png" 
                            alt="Company logos" 
                            className="h-8 w-auto"
                        />
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="flex items-center" style={{ gap: '80px' }}>
                    {/* Stat 1 */}
                    <div className="bg-[#0F0E0E] flex flex-col items-center" style={{ padding: '11px 60px', borderRadius: '16px' }}>
                        <h3 className="text-[#FFDA30] text-[xl] ">3 Million+</h3>
                        <p className="text-[white] text-[xs] ">Talent Network</p>
                    </div>

                    {/* Stat 2 */}
                    <div className="bg-[#0F0E0E] flex flex-col items-center" style={{ padding: '11px 60px', borderRadius: '16px' }}>
                        <h3 className="text-[#FFDA30] text-[xl] ">1 Million+</h3>
                        <p className="text-[white] text-[xs] ">Followers Linked in</p>
                    </div>

                    {/* Stat 3 */}
                    <div className="bg-[#0F0E0E] flex flex-col items-center" style={{ padding: '11px 60px', borderRadius: '16px' }}>
                        <h3 className="text-[#FFDA30] text-xl font-semibold leading-[1.219]">Clutch 126+</h3>
                        <div className="flex items-center" style={{ gap: '4px' }}>
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} width="8" height="7" viewBox="0 0 8 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4 0L4.9 2.6L7.6 2.6L5.4 4.2L6.3 6.8L4 5.1L1.7 6.8L2.6 4.2L0.4 2.6L3.1 2.6L4 0Z" fill="#FFDA30" stroke="#FFDA30" strokeWidth="0.2"/>
                                </svg>
                            ))}
                            <p className="text-[white] text-xs font-semibold leading-[1.219] text-center">reviews</p>
                        </div>
                    </div>
                   
                </div>
            </div>
            </div>
        </section>
    );
}

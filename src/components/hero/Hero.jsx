import React from 'react';
import Button from '../Button';

export default function Hero() {
    return (
        <section className="w-full bg-[#FFFCF0] relative overflow-hidden" style={{ minHeight: '600px', maxWidth: '100vw' }}>
            {/* Background Vector */}
            {/* <div className="absolute -left-[65px] -top-[171px] w-[1339px] h-[671px]" style={{ backgroundColor: '#FFFCF0' }}></div> */}

            {/* Circular Image
            <div className="absolute right-[90px] -top-[129px] w-[628px] h-[649px]">
                <img 
                    src="/images/rec-image.png" 
                    alt="Recruitment" 
                    className="w-full h-full object-contain"
                    style={{ borderRadius: '90px' }}
                />
            </div> */}

            <div className="max-w-[1080px] mx-auto px-[78px] pt-[40px] pb-[20px] relative z-10" >
                <div className="flex flex-col gap-10">

                    {/* Tagline */}
                    <div className="flex justify-center pb-[40px]">
                        <div className="bg-white border rounded-[16px] border-[rgba(15,14,14,0.08)] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.14)] px-[10px] pb-[1px]" >
                            <p className="text-[#575757] text-xs font-[small] ">
                                Find, hire & manage your offshore team seamlessly.
                            </p>
                        </div>
                    </div>
                    {/* Text Content */}
                    <div className="flex flex-col gap-6 max-w-[600px]">
                        <h1 className="text-[#0F0E0E] text-[36px] font-semibold leading-[1.219]" style={{ fontFamily: 'Montserrat' }}>
                            Hire Top Talents quickly<br />
                            with AI & Human Intelligence
                        </h1>
                        <p className="text-[#606060] text-xs font-medium leading-[1.219]" style={{ fontFamily: 'Montserrat' }}>
                            Uplers is an end-to-end AI-hiring platform for tech companies<br />
                            to hire top<br />
                            engineering & marketing talents from India.
                        </p>
                    </div>

                    {/* Search Form */}
                    <div className="bg-[#FFFFFF]  shadow-[2px_2px_4px_0px_rgba(0,0,0,0.15)] p-1 flex items-center gap-[15px] w-fit" style={{ borderRadius: '9px' }}>
                        {/* Location Field */}
                        <div className="flex items-center gap-[5px] px-[4px]">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 0C4.24 0 2 2.24 2 5C2 8.5 7 14 7 14C7 14 12 8.5 12 5C12 2.24 9.76 0 7 0ZM7 6.75C6.03 6.75 5.25 5.97 5.25 5C5.25 4.03 6.03 3.25 7 3.25C7.97 3.25 8.75 4.03 8.75 5C8.75 5.97 7.97 6.75 7 6.75Z" fill="#000000" />
                            </svg>
                            <div className="flex items-center gap-[0.5px]">
                                <span className="text-[rgba(87,87,87,0.4)] text-xs font-medium">Location</span>
                                <svg width="9" height="5" viewBox="0 0 9 5" fill="none">
                                    <path d="M0 0L4.5 5L9 0H0Z" fill="#231F20" />
                                </svg>
                            </div>
                        </div>


                        {/* Divider */}
                        <div className="w-px h-[19px] bg-[#0F0E0E] opacity-50"></div>

                        {/* Search Field */}
                        <div className="flex items-center gap-[6px] ">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.41667 11.8333C9.40405 11.8333 11.8333 9.40405 11.8333 6.41667C11.8333 3.42928 9.40405 1 6.41667 1C3.42928 1 1 3.42928 1 6.41667C1 9.40405 3.42928 11.8333 6.41667 11.8333Z" stroke="#000000" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12.9999 13L9.70825 9.70837" stroke="#000000" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <div className="flex-1">
                                <span className="text-[rgba(87,87,87,0.4)] text-xs font-medium">Keywords / Job title or Company</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-[3px] py-[5px] px-[5px]">
        

                            <Button
                                bgColor="bg-[#FFDA30]"
                                textColor="text-[black]"
                                padding="px-[10px] py-[10px]"
                                rounded="rounded-[16px]"
                                className="my-4 w-fit"

                            >
                                 Find a Job
                            </Button>
                            <Button
                                bgColor="bg-[#0F0E0E]"
                                textColor="text-[white]"
                                padding="px-[10px] py-[10px]"
                                rounded="rounded-[16px]"
                                className="my-4 w-fit"

                            >
                                Drop Resume
                            </Button>
                            
                        </div>
                    </div>


                </div>
            </div>
        </section>
    );
}

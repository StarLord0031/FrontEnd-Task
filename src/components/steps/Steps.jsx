import React from "react";

export default function Steps() {
    const steps = [
        {
            number: "01",
            icon: "/images/what-you-need-icon.svg",
            title: "Tell us what you need",
            description:
                "We'll get in touch with you to understand your requirements and preferences.",
            tag: "Define",
        },
        {
            number: "02",
            icon: "/images/meet-talent-icon.svg",
            title: "Meet the top talent",
            description: "Get 3 to 5 suitable, pre-vetted candidates in 48 hours.",
            tag: "Discover",
        },
        {
            number: "03",
            icon: "/images/confidence-hire-icon.svg",
            title: "Meet the top talent",
            description: "Get 3 to 5 suitable, pre-vetted candidates in 48 hours.",
            tag: "Evaluate",
        },
        {
            number: "04",
            icon: "/images/onboard-icon.svg",
            title: "Meet the top talent",
            description: "Get 3 to 5 suitable, pre-vetted candidates in 48 hours.",
            tag: "Onboard",
        },
    ];

    return (
        <section className="w-full bg-[#FFFCF0] overflow-hidden" style={{ maxWidth: '100vw', padding: '46px' }}>
            <div className="max-w-[1080px] mx-auto">
                
                {/* Heading */}
                <h2 className="text-[#0F0E0E] text-2xl font-semibold text-center mb-[48px]">
                    Hire in 4 Easy Steps
                </h2>

                {/* Steps List */}
                <div className="flex flex-col gap-[28px]">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-start gap-[40px] w-full"
                        >
                            {/* Number */}
                            <span className="flex flex-col text-[36px] text-black font-light w-[50px] items-center ">
                                {step.number}
                                {index < steps.length - 1 && ( <div className="w-px bg-[#0F0E0E] h-[90px] " ></div> )}
                            </span>

                            {/* Gap between numbers, line is behind */}
                

                            {/* Icon */}
                            <img
                                src={step.icon}
                                alt={step.title}
                                className="w-16 h-16 flex-shrink-0"
                            />

                            {/* Content */}
                            <div className="flex flex-col gap-[1px] max-w-[480px]">
                                <h3 className="text-[#0F0E0E] text-xl font-semibold">
                                    {step.title}
                                </h3>
                                <p className="text-[#575757] text-base font-medium leading-[1.4]">
                                    {step.description}
                                </p>
                            </div>

                            {/* Tag */}
                            <div className=" border border-black/60 rounded-full px-[20px] py-[8px]">
                                <span className="text-xs font-medium text-[#0F0E0E]">
                                    {step.tag}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

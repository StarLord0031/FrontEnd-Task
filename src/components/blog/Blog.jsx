import React from 'react';

export default function Blog() {
    const blogPosts = [
        {
            image: "/images/blog-1.png",
            author: "Reshma Babnani",
            role: "AD Account Management",
            title: "Navigating the Complex Landscape of Building Tech Teams in India"
        },
        {
            image: "/images/blog-2.png",
            author: "Bhuvan Desai",
            role: "VP of Tech Operations",
            title: "AI in Hiring: How LLMs Enhance Candidate Screening and Quality"
        },
        {
            image: "/images/blog-3.png",
            author: "Mehul Patel",
            role: "Head of Engineering",
            title: "Transforming Talent Acquisition: A Deep Dive into AI-Powered Job-Talent Matchmaking"
        }
    ];

    return (
        <section className="w-full bg-[#FFFFFD] px-[40px] py-[72px] overflow-hidden">
            <div className="max-w-[1080px] mx-auto flex flex-col items-center gap-[48px]">

                {/* Title */}
                <h2 className="text-[#0F0E0E] text-[28px] font-semibold leading-[1.219] text-center">
                    Building Uplers Hiring Platform: <span className="font-normal">The AI Evolution</span>
                </h2>

                {/* Cards + Navigation */}
                <div className="flex items-center w-full gap-[20px] justify-center">

                    {/* Prev Button */}
                    <button className="flex-shrink-0 w-[32px] h-[32px] flex items-center justify-center rounded-full bg-white shadow-md">
                        <img src="/images/prev-btn.svg" className="w-[14px]" />
                    </button>

                    {/* Card Container */}
                    <div className="flex gap-[31px] max-w-[902px] justify-center ">

                        {blogPosts.map((post, index) => (
                            <div
                                key={index}
                                className="relative w-[280px] rounded-[9px] overflow-hidden bg-[#FFF9DE] border border-[#FFDA30]"
                            >
                                {/* Image */}
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-[174px] object-fit rounded-t-[5px]"
                                />

                                {/* Bottom Content */}
                                <div className="p-[16px] pb-[40px] flex flex-col gap-[6px]">

                                    {/* Author + Role */}
                                    <div className="flex flex-col gap-[2px]">
                                        <h4 className="text-[#0F0E0E] text-[12px] font-semibold ">
                                            {post.author}
                                        </h4>

                                        <p className="text-[#575757] text-[10px] font-medium ">
                                            {post.role}
                                        </p>
                                        {/* Title */}
                                        <p className="text-[#0F0E0E] text-[10px] font-medium  ">
                                            {post.title}
                                        </p>
                                    </div>


                                </div>


                                {/* Read More Button — Fixed Position */}
                                <button className="absolute bg-[#FFDA30] border border-black/20 px-[12px] py-[6px] rounded-[4px] bottom-[12px] right-[16px]">
                                    <span className="text-[#0F0E0E] text-[10px] font-semibold">
                                        Read more
                                    </span>
                                </button>
                            </div>

                        ))}
                    </div>

                    {/* Next Button */}
                    <button className="flex-shrink-0 w-[32px] h-[32px] flex items-center justify-center rounded-full bg-white shadow-md">
                        <img src="/images/next-btn.svg" className="w-[14px]" />
                    </button>
                </div>
            </div>
        </section>
    );
}

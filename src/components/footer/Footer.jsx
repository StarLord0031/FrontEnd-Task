import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#FFFCF0] px-[46px] py-[46px] overflow-hidden">
      <div className="max-w-[1080px] mx-auto w-full">

        {/* Top Section */}
        <div className="flex items-center mb-12 flex-wrap gap-[175px] max-w-full">

          {/* Left Side - Links */}
          <div className="flex  flex-wrap gap-[80px] max-w-full">

            {/* Column 1 */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[#0F0F0E] text-xs font-semibold">About</h3>

              <div className="flex flex-col gap-[10px]">
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">How it Works</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Why Uplers</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Pricing</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Contact</a>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[#0F0F0E] text-xs font-semibold">Resources</h3>

              <div className="flex flex-col gap-[10px]">
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Blog</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Success Stories</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">AI in Recruitment</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Knowledge Base</a>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[#0F0F0E] text-xs font-semibold">For Talents</h3>

              <div className="flex flex-col gap-[10px]">
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Find a Job</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Knowledge Base</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">FAQ</a>
              </div>
            </div>

            {/* Column 4 */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[#0F0F0E] text-xs font-semibold">Why Uplers?</h3>

              <div className="flex flex-col gap-[10px]">
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Our Talent Community</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">- Mission Focused</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">Untapped Talent Markets</a>
                <a href="#" className="text-[rgba(87,87,87,0.6)] text-[10px] font-medium no-underline">- Browse Talent</a>
              </div>
            </div>
          </div>

          {/* Right side - Logo */}
          <div className="flex flex-col items-end gap-[22px] w-[208px]">
            <img src="/logo.png" alt="Uplers Logo" className="h-10 w-auto" />
            <div className="flex gap-[25px]">
                <img src="/images/linkdin.png" alt="Uplers Logo" className="h-10 w-auto object-contain" />
                <img src="/images/yt.png" alt="Uplers Logo" className="h-10 w-auto object-contain" />
                <img src="/images/x.png" alt="Uplers Logo" className="h-10 w-auto object-contain" />
                <img src="/images/insta.png" alt="Uplers Logo" className="h-10 w-auto object-contain" />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-[#57575766] my-[50px] mx-[30px]"></div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between flex-wrap gap-[20px] max-w-full">

          {/* Contact Info */}
          <div className="flex flex-col ">
  <p className="text-[#0F0E0E] text-xs font-[700] m-[0]">+1 618 740 6131</p>
  <p className="text-[#0F0E0E] text-xs font-medium m-[0]">hello@uplers.com</p>
</div>

          {/* Social Proof Cards */}
          <div className="flex items-center flex-wrap gap-[47px] max-w-full">

            {/* LinkedIn */}
            <div className="flex items-center border border-[rgba(15,14,14,0.4)] px-[12px] py-[12px] gap-[46px] rounded-[9px]">
              <img src="/images/linkedin-logo.svg" className="h-4 w-auto" />
              <div className="flex items-center gap-[16px]">
                <div className="flex items-end gap-[8px]">
                  <span className="text-[#0F0E0E] text-[20px] font-[700]">1M+</span>
                </div>
                <span className="text-[#0F0E0E] text-xs font-[700]">Followers</span>
              </div>
            </div>

            {/* Clutch */}
            <div className="flex items-center border border-[rgba(15,14,14,0.4)] px-[12px] py-[12px] gap-[28px] rounded-[9px]">
              <img src="/images/clutch-logo.svg" className="h-4 w-auto" />
              <div className="flex items-center gap-[16px]">
                <div className="flex items-end gap-[8px]">
                  <span className="text-[#0F0E0E] text-[20px] font-[700]">4.9</span>
                  <svg width="17" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.5 0L10.4 5.87H16.58L11.58 9.5L13.49 15.37L8.5 11.74L3.5 15.37L5.41 9.5L0.41 5.87H6.59L8.5 0Z" fill="#F48025"/>
                  </svg>
                </div>
                <span className="text-[#0F0E0E] text-xs font-[700]">126 reviews</span>
              </div>
            </div>

            {/* Google */}
            <div className="flex items-center border border-[rgba(15,14,14,0.4)] px-[12px] py-[12px] gap-[36px] rounded-[9px]">
              <img src="/images/google-logo.svg" className="h-4 w-auto" />
              <div className="flex items-center gap-[16px]">
                <div className="flex items-end gap-[8px]">
                  <span className="text-[#0F0E0E] text-[20px] font-[700]">4.1</span>
                  <svg width="17" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.5 0L10.4 5.87H16.58L11.58 9.5L13.49 15.37L8.5 11.74L3.5 15.37L5.41 9.5L0.41 5.87H6.59L8.5 0Z" fill="#F48025"/>
                  </svg>
                </div>
                <span className="text-[#0F0E0E] text-xs font-[700]">396 reviews</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
}

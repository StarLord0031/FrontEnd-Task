import React from 'react';
import Button from '../Button';

export default function Categories() {
    const categories = [
        {
            icon: '/images/software-engineers-icon.svg',
            name: 'Software Engineers',
            highlighted: true,
            padding: '18px 16px'
        },
        {
            icon: '/images/data-engineers-icon.png',
            name: 'Data Engineers',
            padding: '18px 26px'
        },
        {
            icon: '/images/ml-engineers-icon.svg',
            name: 'ML Engineers',
            padding: '18px 32px'
        },
        {
            icon: '/images/devops-icon.png',
            name: 'DevOps',
            padding: '18px 48px'
        },
        {
            icon: '/images/solutions-architect-icon.png',
            name: 'Solutions Architect',
            padding: '18px 14px'
        }
    ];

    return (
        <section className="w-full bg-[#FFFCF0] overflow-hidden" style={{ maxWidth: '100vw', padding: '72px 48px' }}>
            <div className="max-w-[1080px] mx-auto flex flex-col items-center" style={{ gap: '60px' }}>
                <h2 className="text-[#0F0E0E] text-2xl font-semibold leading-[1.219] text-center">
                    Browse by category
                </h2>

                <div className="flex flex-col items-center w-full" style={{ gap: '36px', maxWidth: '100%' }}>
                    {/* Category Cards */}
                    <div className="flex   justify-center" style={{ gap: '60px', maxWidth: '100%' }}>
                        {categories.map((category, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center border"
                                style={{
                                    padding: category.padding,
                                    gap: '20px',
                                    backgroundColor: category.highlighted ? '#FFE67B' : 'transparent',
                                    borderColor: category.highlighted ? 'rgba(15,14,14,0.12)' : 'rgba(15,14,14,0.28)',
                                    borderRadius: '12px'
                                }}
                            >
                                <img 
                                    src={category.icon} 
                                    alt={category.name}
                                    className="w-[52px] h-[52px]"
                                />
                                <p className={`text-xs font-medium  text-center ${
                                    category.highlighted ? 'text-[#0F0E0E]' : 'text-[#575757]'
                                }`}>
                                    {category.name}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Browse More Button */}
                    <Button
                        bgColor="bg-[#FFDA30]"
                        textColor="text-[#0F0E0E]"
                        padding="py-[10px] px-[20px]"
                        rounded="rounded-full"
                        className="border border-[rgba(15,14,14,0.12)] text-base font-[600] "
                    >
                        Browse more
                    </Button>
                </div>
            </div>
        </section>
    );
}

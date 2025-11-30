import React, { useState } from 'react';
import { createSubmission } from '../../services/api';
import Button from '../Button';

export default function Contact() {
    const [data, setData] = useState({
        "fullName": "",
        "phone": "",
        "email": "",
        "additionalInfo": "",
        "roles": "",
        "budget": "",
        "talents": "",
        "persona": ""
    })

    const [success, setSuccess] = useState("");

    // Handle input change
    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    // Handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createSubmission(data);

            setSuccess("Form Submitted Successfully ✔");

            // Reset data
            setData({
                fullName: "",
                phone: "",
                email: "",
                additionalInfo: "",
                roles: "",
                budget: "",
                talents: "",
                persona: "",
            });
        } catch (error) {
            console.error("Error submitting form:", error);
        }
    };

    return (
        <section
            className="w-full bg-[#FFDA30] overflow-hidden"
            style={{ maxWidth: "100vw", padding: "72px 40px" }}
        >
            <div className="max-w-[1080px] mx-auto flex flex-col items-center" style={{ gap: "46px", width: "100%" }}>

                {/* Header */}
                <div className="flex flex-col items-center" style={{ gap: "20px" }}>
                    <h2 className="text-[#0F0E0E] text-2xl font-semibold text-center">
                        Hire Talents from India Without Compromise
                    </h2>
                    <p className="text-[#231F20] text-xs font-medium leading-[1.219] text-center">
                        India isn't just about cost savings anymore. It's where top talents power
                        the world's top tech companies.
                    </p>
                </div>

                {/* SUCCESS MESSAGE */}
                {success && (
                    <p className="text-green-700 font-semibold">{success}</p>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="w-full" style={{ maxWidth: "824px", width: "100%" }}>
                    <div className="flex gap-[10px] mb-[30px] flex-wrap" style={{ width: "100%" }}>

                        {/* Left Column */}
                        <div className="flex flex-col flex-1" style={{ minWidth: "300px", maxWidth: "412px", gap: "12px" }}>
                            <input
                                type="text"
                                name="fullName"
                                value={data.fullName}
                                onChange={handleChange}
                                placeholder="Full name*"
                                className="bg-white border text-xs font-medium"
                                style={{ padding: "12px", borderRadius: "8px" }}
                            />
                            <input
                                type="tel"
                                name="phone"
                                value={data.phone}
                                onChange={handleChange}
                                placeholder="Phone number*"
                                className="bg-white border text-xs font-medium"
                                style={{ padding: "12px", borderRadius: "8px" }}
                            />
                            <input
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={handleChange}
                                placeholder="Work email*"
                                className="bg-white border text-xs font-medium"
                                style={{ padding: "12px", borderRadius: "8px" }}
                            />
                            <input
                                type="text"
                                name="additionalInfo"
                                value={data.additionalInfo}
                                onChange={handleChange}
                                placeholder="Any additional information?"
                                className="bg-white border text-xs font-medium"
                                style={{ padding: "12px", borderRadius: "8px" }}
                            />
                        </div>

                        {/* Right Column */}
                        <div className="flex flex-col flex-1" style={{ minWidth: "300px", maxWidth: "412px", gap: "12px" }}>
                            <input
                                type="text"
                                name="roles"
                                value={data.roles}
                                onChange={handleChange}
                                placeholder="Role(s)*"
                                className="bg-white border text-xs font-medium"
                                style={{ padding: "12px", borderRadius: "8px" }}
                            />
                            <input
                                type="text"
                                name="budget"
                                value={data.budget}
                                onChange={handleChange}
                                placeholder="Budget*"
                                className="bg-white border text-xs font-medium"
                                style={{ padding: "12px", borderRadius: "8px" }}
                            />
                            <input
                                type="text"
                                name="talents"
                                value={data.talents}
                                onChange={handleChange}
                                placeholder="How many talents?*"
                                className="bg-white border text-xs font-medium"
                                style={{ padding: "12px", borderRadius: "8px" }}
                            />
                            <input
                                type="text"
                                name="persona"
                                value={data.persona}
                                onChange={handleChange}
                                placeholder="Persona*"
                                className="bg-white border text-xs font-medium"
                                style={{ padding: "12px", borderRadius: "8px" }}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        bgColor="bg-white"
                        textColor="text-black"
                        padding="py-[15px]"
                        rounded="rounded-[50px]"
                        className="block w-1/2 mx-auto border text-xs font-[600]"
                    >
                        SUBMIT
                    </Button>
                </form>
            </div>
        </section>
    );
}
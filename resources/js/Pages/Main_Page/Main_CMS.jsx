import React from "react";
import SectionRouter from "@/Components/CMS/SectionRouter";
import GuestLayout from "@/Layouts/GuestLayout";

const Main_CMS = () => {
    const sections = [
        { type: 'header', variant: 'b', content: [
            {
                image: "/images/debug.jpg",
                subtitle: "Save up to 30% on early bookings!",
                title: "Explore Exotic Destinations",
                description:
                    "Embark on an adventure to the world's most beautiful and exotic locations...",
                buttonText: "PLAN YOUR TRIP",
                buttonUrl: "#plan",
            },
            {
                image: "/images/bg.png",
                subtitle: "Save up to 30% on early bookings!",
                title: "Explore Exotic Destinations",
                description:
                    "Embark on an adventure to the world's most beautiful and exotic locations...",
                buttonText: "PLAN YOUR TRIP",
                buttonUrl: "#plan",
            },
        ],  },
        // { type: 'feature', variant: 'b', content: { ... } },
        // { type: 'content', variant: 'c', content: { ... } },
      ]


    return (
        <GuestLayout>
            <>
                {sections.map((section, i) => (
                    <SectionRouter
                        key={i}
                        type={section.type}
                        variant={section.variant}
                        content={section.content}
                    />
                ))}
            </>
        </GuestLayout>
    );
};

export default Main_CMS;

import { useState } from "react";

const tabs = ["About Me", "Experiences", "Recommended"];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("About Me");

  return (
    <div className="bg-[#1e2933] rounded-2xl shadow-xl p-6">
      <div className="flex items-center gap-4 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-shadow 
              ${activeTab === tab ? "bg-[#0f1720] shadow-inner" : "bg-[#111827] opacity-80"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-[#17202a] rounded-xl p-5 text-gray-300 leading-relaxed">
        {activeTab === "About Me" && (
          <p>
            Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this
            awesome company for 3 years now. I was born and raised in Albany, NY & have been
            living in Santa Carla for the past 10 years with my wife Tiffany and our twin daughters.
          </p>
        )}

        {activeTab === "Experiences" && (
          <p>
            I have 3 years of experience in sales and customer success, working with enterprise
            clients and helping them scale their operations.
          </p>
        )}

        {activeTab === "Recommended" && (
          <p>
            Recommended reads: Sales strategies for 2024, ways to improve pipeline conversion,
            and best practices for client onboarding.
          </p>
        )}
      </div>
    </div>
  );
}

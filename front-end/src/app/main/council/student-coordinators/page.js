"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { CardLayout } from "@/components/cardLayout";

export default function Page() {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    axios
      .get("/JSON/student.json")
      .then((res) => {
        const data = res.data;

        // ---------- GROUP BY TEAM ----------
        const grouped = {};

        data.forEach(item => {
          if (!grouped[item.team]) {
            grouped[item.team] = {
              team_lead: null,
              coordinators: []
            };
          }

          if (item.role === "TEAM_LEAD") {
            grouped[item.team].team_lead = item;
          } else {
            grouped[item.team].coordinators.push(item);
          }
        });

        setStudent(grouped);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Student Coordinators
        </h1>
        <p className="text-blue-100 mt-2">
          Student Leadership and Engagement Team
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl font-semibold text-blue-900 mb-3">
            Meet Our Student Coordinators
          </h2>
          <p className="text-slate-600">
            The student leadership team of IIC, University of Calcutta
          </p>
        </div>

        {/* Placeholder Card (UNCHANGED) */}
        <div className="grid grid-cols-1">
          <CardLayout
            name="Srijita Mandal"
            role="IIC Student Council"
            description="PST"
            advanced="Convener"
          />
        </div>

        {/* ========= TEAM SECTIONS ========= */}
        {student !== null &&
          Object.entries(student).map(([groupName, groupData]) => (
            <div key={groupName} className="mb-10">
              <h1 className="text-2xl font-bold mb-4 border-2 w-[20rem] pb-2 rounded-2xl pl-4">
                {groupName} Team
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-4 2xl:grid-cols-6 gap-6">
                
                {/* TEAM LEAD */}
                {groupData.team_lead && (
                  <CardLayout
                    img={groupData.team_lead.img}
                    name={groupData.team_lead.name}
                    role={`${groupName} Coordinators`}
                    description={groupData.team_lead.department}
                    advanced="Team Lead"
                  />
                )}

                {/* COORDINATORS */}
                {groupData.coordinators.map((member, index) => (
                  <CardLayout
                    key={index}
                    img={member.img}
                    name={member.name}
                    role={`${groupName} Coordinators`}
                    description={member.department}
                    advanced="Member"
                  />
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { CardLayout } from "@/components/cardLayout";

export default function FacultyPage() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("/JSON/faculty.json")
      .then((res) => {
        setFaculty(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load faculty data");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center">Loading faculty...</div>;
  if (error) return <div className="text-red-600 text-center">{error}</div>;

  return (
    <>
    <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          IIC Faculty Structure
        </h1>
        <p className="text-blue-100 mt-2">
          IIC Faculty Coordinator, University of Calcutta
        </p>
      </div>
      <div className="text-center mb-14 mt-[3rem]">
          <h2 className="text-3xl font-semibold text-blue-900 mb-3">
            Meet Our Faculty Coordinators
          </h2>
          <p className="text-slate-600">
            The Faculty team of IIC, University of Calcutta
          </p>
        </div>
    <div className="grid grid-cols-1 md:grid-cols-4 2xl:grid-cols-6 gap-6">
      {faculty.map((member, index) => (
        <CardLayout key={index} img={member.img} name={member.name} role={member.role} description={member.description} link={member.link} />
      ))}
      
    </div>

   </>
  );
 
}

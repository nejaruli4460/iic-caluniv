import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { CheckCircle, ChevronRight, Contact, FileText, Landmark, Mic, Users } from "lucide-react";

const InnovationConclavePage = () => {
  const tracks = [
    "Intelligent & Advanced Computing Systems",
    "Secure Communication Systems, Low Power Electronic Circuits and Systems",
    "Sustainable Energy & Environmental Solutions",
    "Smart Infrastructure & Transportation",
    "Health, Bioengineering & Life Sciences Technologies",
    "Advanced Materials, Nanotechnology & Photonic Innovations",
  ];

  const selectionProcess = [
    "Abstract Submission",
    "Screening",
    "Selection",
    "Final Showcase",
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 text-center">
        <h1 className="text-5xl font-bold">Innovation Conclave</h1>
        <p className="text-xl mt-4">A showcase of pioneering student projects.</p>
        <p className="text-lg mt-2 font-semibold">June 18–19, 2026</p>
      </section>

      <main className="container mx-auto px-4 py-12">
        {/* About the Event */}
        <section id="about" className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>About the Event</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-gray-700">
                Innovation Conclave is a collaborative event with HIT. Only CU students can apply. It is a project showcase event for final year students.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Eligibility & Team Rules */}
        <section id="eligibility" className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Eligibility & Team Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center">
                <Users className="mr-3 text-blue-500" />
                <span>Team size: Maximum 4 members</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="mr-3 text-blue-500" />
                <span>Participants: Final year B.Tech and M.Tech students</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Tracks Section */}
        <section id="tracks" className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Tracks</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tracks.map((track, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{track}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Submission Guidelines */}
        <section id="submission" className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Submission Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center">
                <FileText className="mr-3 text-blue-500" />
                <span>Extended abstract submission. Length: 2 pages.</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Selection Process */}
        <section id="selection" className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Selection Process</h2>
          <div className="flex justify-center items-center">
            {selectionProcess.map((step, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center">
                  <div className="bg-blue-500 text-white rounded-full h-12 w-12 flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <p className="mt-2 text-center">{step}</p>
                </div>
                {index < selectionProcess.length - 1 && (
                  <ChevronRight className="mx-4 text-gray-400" />
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Showcase Info */}
        <section id="showcase" className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Showcase Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center">
                <Landmark className="mr-3 text-blue-500" />
                <span>20 projects from CU and 20 projects from HIT will be selected.</span>
              </div>
              <div className="flex items-center">
                <Mic className="mr-3 text-blue-500" />
                <span>Selected projects will be showcased publicly.</span>
              </div>
            </CardContent>
          </Card>
        </section>
        
        {/* Registration Info */}
        <section id="registration" className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Registration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg">Registration Fee: <strong>₹500 per team</strong></p>
            </CardContent>
          </Card>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold">IIC-HIT:</h3>
                <p>9883835138</p>
              </div>
              <div>
                <h3 className="font-semibold">IIC-CU:</h3>
                <ul className="list-disc list-inside">
                  <li>84790 09902</li>
                  <li>7602 021 724</li>
                  <li>99032 24284</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Media Section */}
        <section id="media" className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-8">Media</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border-dashed border-2 border-gray-300 rounded-lg h-48 flex items-center justify-center">
                    <p className="text-gray-500">Logos Placeholder</p>
                </div>
                <div className="border-dashed border-2 border-gray-300 rounded-lg h-48 flex items-center justify-center">
                    <p className="text-gray-500">Event flyer Placeholder</p>
                </div>
                <div className="border-dashed border-2 border-gray-300 rounded-lg h-48 flex items-center justify-center">
                    <p className="text-gray-500">Photos Placeholder</p>
                </div>
            </div>
        </section>


        {/* CTA Section */}
        <section id="cta" className="text-center">
          <Button size="lg" className="bg-green-600 hover:bg-green-700">
            Register / Submit Abstract
          </Button>
        </section>
      </main>
    </div>
  );
};

export default InnovationConclavePage;


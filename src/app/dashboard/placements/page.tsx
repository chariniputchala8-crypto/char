
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Briefcase, Building, Clock, MapPin, Search } from "lucide-react";
import { useState } from "react";

const placementsList = [
  {
    company: "Innovate Inc.",
    role: "Software Engineer Intern",
    location: "Tech Park, Bangalore",
    type: "Internship",
    posted: "2 days ago",
  },
  {
    company: "DataDriven Co.",
    role: "Data Analyst",
    location: "Remote",
    type: "Full-time",
    posted: "5 days ago",
  },
  {
    company: "QuantumLeap",
    role: "AI/ML Intern",
    location: "Hitech City, Hyderabad",
    type: "Internship",
    posted: "1 week ago",
  },
  {
    company: "NextGen Solutions",
    role: "Frontend Developer",
    location: "Pune",
    type: "Full-time",
    posted: "1 week ago",
  },
  {
    company: "CloudSphere",
    role: "Cloud Engineer Intern",
    location: "Remote",
    type: "Internship",
    posted: "2 weeks ago",
  },
  {
    company: "MarketMinds",
    role: "Marketing Intern",
    location: "Mumbai",
    type: "Internship",
    posted: "3 weeks ago",
  },
];


export default function PlacementsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlacements = placementsList.filter(job => 
    job.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
       <div className="bg-card p-6 rounded-lg border">
        <h1 className="text-3xl font-bold font-headline">Find Your Next Opportunity</h1>
        <p className="text-muted-foreground mt-2">
            Browse through the latest job and internship openings curated for you.
        </p>
        <div className="relative mt-4 max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                placeholder="Search by company, role, or location..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlacements.map((job, index) => (
          <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{job.role}</CardTitle>
                  <CardDescription className="flex items-center gap-2 pt-1">
                    <Building className="h-4 w-4" /> {job.company}
                  </CardDescription>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                    <Briefcase className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
              <div className="flex items-center text-sm text-muted-foreground gap-2">
                <MapPin className="h-4 w-4"/>
                <span>{job.location}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground gap-2">
                <Clock className="h-4 w-4"/>
                <span>Posted {job.posted}</span>
              </div>
            </CardContent>
            <CardContent>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                View Details <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      {filteredPlacements.length === 0 && (
        <div className="text-center py-10">
          <p className="text-lg font-semibold">No matching opportunities found.</p>
          <p className="text-muted-foreground">Try adjusting your search terms.</p>
        </div>
      )}
    </div>
  );
}

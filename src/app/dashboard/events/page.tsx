
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, MapPin, Ticket } from "lucide-react";
import Image from "next/image";
import { toast } from "@/hooks/use-toast";

const events = [
  {
    title: "Innovate & Create: A 24-Hour Hackathon",
    date: "August 15-16, 2024",
    location: "Auditorium",
    description: "Join us for a thrilling 24-hour hackathon. Build, innovate, and compete for amazing prizes. Food and drinks provided!",
    image: "https://picsum.photos/seed/hackathon/600/400",
    imageHint: "hackathon event"
  },
  {
    title: "Guest Lecture: AI in Modern Business",
    date: "August 22, 2024",
    location: "Seminar Hall 1",
    description: "Learn from industry expert Dr. Evelyn Reed about the transformative power of AI in today's business landscape.",
    image: "https://picsum.photos/seed/lecture/600/400",
    imageHint: "conference lecture"
  },
  {
    title: "Annual Sports Meet",
    date: "September 5, 2024",
    location: "College Sports Complex",
    description: "Participate in various track and field events. A day of fun, competition, and sportsmanship.",
    image: "https://picsum.photos/seed/sports/600/400",
    imageHint: "sports competition"
  },
  {
    title: "Cultural Fest: 'Spectrum 2024'",
    date: "September 20, 2024",
    location: "Main Campus Grounds",
    description: "Experience a vibrant mix of music, dance, and art from diverse cultures. A celebration of creativity and talent.",
    image: "https://picsum.photos/seed/festival/600/400",
    imageHint: "music festival"
  },
];

export default function EventsPage() {

    const handleRegister = (title: string) => {
        toast({
            title: "Registration Successful!",
            description: `You've successfully registered for "${title}".`,
        });
    }

  return (
    <div className="space-y-6">
      <div className="bg-card p-6 rounded-lg border">
        <h1 className="text-3xl font-bold font-headline">Upcoming Events</h1>
        <p className="text-muted-foreground mt-2">
          Discover and register for upcoming events, workshops, and fests happening on campus.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {events.map((event, index) => (
          <Card key={index} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
             <div className="relative h-56 w-full">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover rounded-t-lg"
                    data-ai-hint={event.imageHint}
                />
             </div>
            <CardHeader>
                <CardTitle className="text-xl">{event.title}</CardTitle>
                <CardDescription className="flex items-center gap-4 pt-1">
                    <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {event.date}</span>
                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {event.location}</span>
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{event.description}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => handleRegister(event.title)}>
                <Ticket className="mr-2 h-4 w-4" /> Register Now
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

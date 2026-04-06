"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Calendar, Star, Briefcase, CheckCircle, Clock } from "lucide-react";
import { ImageWithFallback } from "@/components/ImageWithFallback";

export default function MentorsPage() {
  const mentors = [
    { name: "Sarah Chen", title: "Senior Product Designer", company: "Meta", experience: "12+ years", rating: 4.9, reviews: 47, expertise: ["Product Design", "Design Systems", "Mentorship"], sessions: 150, availability: "Available this week", price: "$120/hour", image: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0Nzc5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
    { name: "Michael Rodriguez", title: "Design Director", company: "Google", experience: "15+ years", rating: 5.0, reviews: 63, expertise: ["Leadership", "Strategy", "Team Building"], sessions: 200, availability: "Limited spots", price: "$150/hour", image: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc3NDg2MjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080" },
    { name: "Emily Watson", title: "Lead UX Researcher", company: "Apple", experience: "10+ years", rating: 4.8, reviews: 38, expertise: ["UX Research", "User Testing", "Data Analysis"], sessions: 95, availability: "Available next week", price: "$110/hour", image: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0Nzc5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
    { name: "David Kim", title: "VP of Design", company: "Airbnb", experience: "18+ years", rating: 4.9, reviews: 52, expertise: ["Career Growth", "Portfolio Review", "Interview Prep"], sessions: 175, availability: "Book 2 weeks ahead", price: "$175/hour", image: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc3NDg2MjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080" },
  ];

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Career Mentors</h1>
          <p className="text-muted-foreground">Connect with experienced professionals who can guide your career journey.</p>
        </div>
        <div className="flex flex-wrap gap-3 mb-6">
          <Button variant="outline" className="bg-primary/10 border-primary text-primary hover:bg-primary/20">All Mentors</Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary">Product Design</Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary">UX Research</Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary">Leadership</Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary">Career Transition</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mentors.map((mentor, index) => (
            <Card key={index} className="bg-card border-border p-6">
              <div className="flex gap-4 mb-4">
                <ImageWithFallback src={mentor.image} alt={mentor.name} className="w-20 h-20 rounded-full object-cover" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-1">{mentor.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{mentor.title} at {mentor.company}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{mentor.experience}</span>
                    <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />{mentor.rating} ({mentor.reviews})</span>
                    <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3" />{mentor.sessions} sessions</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {mentor.expertise.map((skill, i) => (
                  <Badge key={i} variant="outline" className="bg-secondary border-border text-muted-foreground">{skill}</Badge>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Clock className="w-4 h-4" />{mentor.availability}
                  </div>
                  <div className="text-lg font-semibold text-foreground">{mentor.price}</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary">
                    <MessageSquare className="w-4 h-4 mr-2" />Message
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Calendar className="w-4 h-4 mr-2" />Book
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

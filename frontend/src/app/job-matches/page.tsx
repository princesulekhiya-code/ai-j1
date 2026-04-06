"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Briefcase, MapPin, DollarSign, Clock, Bookmark, ExternalLink, TrendingUp, Target, CheckCircle } from "lucide-react";

const stats = [
  { label: "Total Matches", value: "47", icon: Target, iconClass: "bg-primary/10 text-primary" },
  { label: "High Match", value: "12", icon: TrendingUp, iconClass: "bg-accent/10 text-accent" },
  { label: "Saved Jobs", value: "8", icon: Bookmark, iconClass: "bg-secondary text-muted-foreground" },
  { label: "Applied", value: "5", icon: CheckCircle, iconClass: "bg-primary/10 text-primary" },
] as const;

export default function JobMatchesPage() {
  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Job Matches</h1>
          <p className="text-muted-foreground">AI-curated job opportunities that match your skills and career goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card border-border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.iconClass}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <Button variant="outline" className="bg-primary/10 border-primary text-primary hover:bg-primary/20">All Matches</Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary">90%+ Match</Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary">Remote Only</Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary">Senior Level</Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary">Recently Posted</Button>
        </div>

        <div className="space-y-4">
          {[{ title: "Senior Product Designer", company: "DesignFlow Systems", location: "San Francisco, CA", salary: "$120k - $160k", posted: "2 days ago", match: 94, remote: true, description: "Leading the design of our next-generation cloud platform.", skills: ["Figma", "Design Systems", "User Research", "Prototyping"] }, { title: "Lead UX Designer", company: "TechCorp", location: "New York, NY", salary: "$130k - $170k", posted: "3 days ago", match: 89, remote: false, description: "Drive UX strategy across multiple product lines.", skills: ["Sketch", "UX Strategy", "A/B Testing", "Mentorship"] }, { title: "Product Design Manager", company: "Innovate Labs", location: "Remote", salary: "$140k - $180k", posted: "5 days ago", match: 86, remote: true, description: "Build and lead a world-class product design team.", skills: ["Leadership", "Product Strategy", "Design Systems", "Figma"] }, { title: "UI/UX Designer", company: "StartupXYZ", location: "Austin, TX", salary: "$100k - $130k", posted: "1 week ago", match: 82, remote: true, description: "Join our fast-growing startup to design beautiful interfaces.", skills: ["Figma", "React", "Animation", "Mobile Design"] }].map((job, index) => (
            <Card key={index} className="bg-card border-border p-6 hover:border-border transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-foreground">{job.title}</h3>
                    <Badge className={job.match >= 90 ? "bg-primary/10 text-primary border-primary/20" : "bg-accent/10 text-accent border-accent/20"}>
                      {job.match}% Match
                    </Badge>
                    {job.remote && <Badge className="bg-secondary text-muted-foreground border-border">Remote</Badge>}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{job.company}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" />{job.salary}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{job.posted}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, i) => (
                      <Badge key={i} variant="outline" className="bg-secondary border-border text-muted-foreground">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  <Button size="sm" className="bg-foreground text-background hover:bg-foreground/90">Apply Now</Button>
                  <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary">
                    <Bookmark className="w-4 h-4 mr-2" />Save
                  </Button>
                  <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary">
                    <ExternalLink className="w-4 h-4" />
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

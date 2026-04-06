"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Briefcase, Edit3, Save } from "lucide-react";

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Profile Settings</h1>
            <p className="text-muted-foreground">Manage your personal information and preferences</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Save className="w-4 h-4 mr-2" />Save Changes
          </Button>
        </div>

        <Card className="bg-card border-border p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Profile Photo</h2>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-foreground text-2xl">MV</div>
            <div>
              <Button variant="outline" className="border-border text-foreground hover:bg-secondary mb-2">
                <Edit3 className="w-4 h-4 mr-2" />Change Photo
              </Button>
              <p className="text-xs text-muted-foreground">JPG, PNG or GIF. Max size 2MB.</p>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="firstName" className="text-foreground mb-2 block">First Name</Label>
              <Input id="firstName" defaultValue="Marcus" className="bg-background border-border text-foreground" />
            </div>
            <div>
              <Label htmlFor="lastName" className="text-foreground mb-2 block">Last Name</Label>
              <Input id="lastName" defaultValue="Vane" className="bg-background border-border text-foreground" />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="email" className="text-foreground mb-2 block">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="email" type="email" defaultValue="marcus.vane@email.com" className="pl-10 bg-background border-border text-foreground" />
              </div>
            </div>
            <div>
              <Label htmlFor="phone" className="text-foreground mb-2 block">Phone</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" className="pl-10 bg-background border-border text-foreground" />
              </div>
            </div>
            <div>
              <Label htmlFor="location" className="text-foreground mb-2 block">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="location" defaultValue="San Francisco, CA" className="pl-10 bg-background border-border text-foreground" />
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">Professional Information</h2>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <Label htmlFor="title" className="text-foreground mb-2 block">Current Title</Label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="title" defaultValue="LEAD PRODUCT DESIGNER" className="pl-10 bg-background border-border text-foreground" />
              </div>
            </div>
            <div>
              <Label htmlFor="company" className="text-foreground mb-2 block">Company</Label>
              <Input id="company" defaultValue="DesignFlow Systems" className="bg-background border-border text-foreground" />
            </div>
            <div>
              <Label htmlFor="experience" className="text-foreground mb-2 block">Years of Experience</Label>
              <Input id="experience" type="number" defaultValue="8" className="bg-background border-border text-foreground" />
            </div>
            <div>
              <Label htmlFor="linkedin" className="text-foreground mb-2 block">LinkedIn Profile</Label>
              <Input id="linkedin" defaultValue="linkedin.com/in/marcusvane" className="bg-background border-border text-foreground" />
            </div>
            <div>
              <Label htmlFor="portfolio" className="text-foreground mb-2 block">Portfolio URL</Label>
              <Input id="portfolio" defaultValue="marcusvane.design" className="bg-background border-border text-foreground" />
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">Career Goals</h2>
          <div className="space-y-6">
            <div>
              <Label htmlFor="targetRole" className="text-foreground mb-2 block">Target Role</Label>
              <Input id="targetRole" defaultValue="Design Director" className="bg-background border-border text-foreground" />
            </div>
            <div>
              <Label htmlFor="targetCompanies" className="text-foreground mb-2 block">Target Companies</Label>
              <Input id="targetCompanies" defaultValue="Apple, Meta, Google, Airbnb" className="bg-background border-border text-foreground" />
            </div>
            <div>
              <Label htmlFor="timeline" className="text-foreground mb-2 block">Timeline</Label>
              <select id="timeline" className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground">
                <option>Within 3 months</option>
                <option>3-6 months</option>
                <option>6-12 months</option>
                <option>1+ years</option>
              </select>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}

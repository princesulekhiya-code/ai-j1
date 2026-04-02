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
        <div className="mb-8 flex items-center justify-between"><div><h1 className="text-3xl font-bold text-white mb-2">Profile Settings</h1><p className="text-zinc-400">Manage your personal information and preferences</p></div><Button className="bg-teal-500 hover:bg-teal-600 text-white"><Save className="w-4 h-4 mr-2" />Save Changes</Button></div>

        <Card className="bg-zinc-900 border-zinc-800 p-6 mb-6"><h2 className="text-lg font-semibold text-white mb-4">Profile Photo</h2><div className="flex items-center gap-6"><div className="w-24 h-24 rounded-full bg-zinc-700 flex items-center justify-center text-white text-2xl">MV</div><div><Button variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800 mb-2"><Edit3 className="w-4 h-4 mr-2" />Change Photo</Button><p className="text-xs text-zinc-500">JPG, PNG or GIF. Max size 2MB.</p></div></div></Card>

        <Card className="bg-zinc-900 border-zinc-800 p-6 mb-6"><h2 className="text-lg font-semibold text-white mb-6">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><Label htmlFor="firstName" className="text-white mb-2 block">First Name</Label><Input id="firstName" defaultValue="Marcus" className="bg-black border-zinc-700 text-white" /></div>
            <div><Label htmlFor="lastName" className="text-white mb-2 block">Last Name</Label><Input id="lastName" defaultValue="Vane" className="bg-black border-zinc-700 text-white" /></div>
            <div className="md:col-span-2"><Label htmlFor="email" className="text-white mb-2 block">Email</Label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" /><Input id="email" type="email" defaultValue="marcus.vane@email.com" className="pl-10 bg-black border-zinc-700 text-white" /></div></div>
            <div><Label htmlFor="phone" className="text-white mb-2 block">Phone</Label><div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" /><Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" className="pl-10 bg-black border-zinc-700 text-white" /></div></div>
            <div><Label htmlFor="location" className="text-white mb-2 block">Location</Label><div className="relative"><MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" /><Input id="location" defaultValue="San Francisco, CA" className="pl-10 bg-black border-zinc-700 text-white" /></div></div>
          </div>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 p-6 mb-6"><h2 className="text-lg font-semibold text-white mb-6">Professional Information</h2>
          <div className="grid grid-cols-1 gap-6">
            <div><Label htmlFor="title" className="text-white mb-2 block">Current Title</Label><div className="relative"><Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" /><Input id="title" defaultValue="LEAD PRODUCT DESIGNER" className="pl-10 bg-black border-zinc-700 text-white" /></div></div>
            <div><Label htmlFor="company" className="text-white mb-2 block">Company</Label><Input id="company" defaultValue="DesignFlow Systems" className="bg-black border-zinc-700 text-white" /></div>
            <div><Label htmlFor="experience" className="text-white mb-2 block">Years of Experience</Label><Input id="experience" type="number" defaultValue="8" className="bg-black border-zinc-700 text-white" /></div>
            <div><Label htmlFor="linkedin" className="text-white mb-2 block">LinkedIn Profile</Label><Input id="linkedin" defaultValue="linkedin.com/in/marcusvane" className="bg-black border-zinc-700 text-white" /></div>
            <div><Label htmlFor="portfolio" className="text-white mb-2 block">Portfolio URL</Label><Input id="portfolio" defaultValue="marcusvane.design" className="bg-black border-zinc-700 text-white" /></div>
          </div>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 p-6"><h2 className="text-lg font-semibold text-white mb-6">Career Goals</h2>
          <div className="space-y-6">
            <div><Label htmlFor="targetRole" className="text-white mb-2 block">Target Role</Label><Input id="targetRole" defaultValue="Design Director" className="bg-black border-zinc-700 text-white" /></div>
            <div><Label htmlFor="targetCompanies" className="text-white mb-2 block">Target Companies</Label><Input id="targetCompanies" defaultValue="Apple, Meta, Google, Airbnb" className="bg-black border-zinc-700 text-white" /></div>
            <div><Label htmlFor="timeline" className="text-white mb-2 block">Timeline</Label><select id="timeline" className="w-full px-3 py-2 bg-black border border-zinc-700 rounded-lg text-white"><option>Within 3 months</option><option>3-6 months</option><option>6-12 months</option><option>1+ years</option></select></div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}

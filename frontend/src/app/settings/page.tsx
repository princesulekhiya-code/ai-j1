"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Bell, Moon, Lock, Download, Trash2 } from "lucide-react";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="mb-8"><h1 className="text-3xl font-bold text-white mb-2">Settings</h1><p className="text-zinc-400">Manage your account settings and preferences</p></div>

        <Card className="bg-zinc-900 border-zinc-800 p-6 mb-6"><div className="flex items-center gap-3 mb-6"><Bell className="w-5 h-5 text-teal-400" /><h2 className="text-lg font-semibold text-white">Notifications</h2></div>
          <div className="space-y-4">
            {[{label:"Email notifications",description:"Receive updates via email"},{label:"Push notifications",description:"Get alerts on your device"},{label:"Job match alerts",description:"Notify when new matches are found"},{label:"Interview reminders",description:"Get reminded about scheduled interviews"},{label:"Weekly summary",description:"Receive a weekly digest of your activity"}].map((item,index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-zinc-800 last:border-0"><div><div className="text-sm font-medium text-white">{item.label}</div><div className="text-xs text-zinc-400">{item.description}</div></div><button className="w-12 h-6 bg-teal-500 rounded-full relative"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></button></div>
            ))}
          </div>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 p-6 mb-6"><div className="flex items-center gap-3 mb-6"><Moon className="w-5 h-5 text-teal-400" /><h2 className="text-lg font-semibold text-white">Appearance</h2></div>
          <div className="space-y-4">
            <div><Label className="text-white mb-3 block">Theme</Label><div className="grid grid-cols-3 gap-4">{["Light","Dark","Auto"].map((theme) => (<button key={theme} className={`p-4 rounded-lg border ${theme === "Dark" ? "bg-zinc-800 border-teal-500" : "bg-black border-zinc-700 hover:border-zinc-600"} transition-colors`}><div className="text-sm font-medium text-white">{theme}</div></button>))}</div></div>
            <div><Label className="text-white mb-3 block">Language</Label><select className="w-full px-3 py-2 bg-black border border-zinc-700 rounded-lg text-white"><option>English (US)</option><option>Spanish</option><option>French</option><option>German</option></select></div>
          </div>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 p-6 mb-6"><div className="flex items-center gap-3 mb-6"><Lock className="w-5 h-5 text-teal-400" /><h2 className="text-lg font-semibold text-white">Privacy & Security</h2></div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-zinc-800"><div><div className="text-sm font-medium text-white">Profile visibility</div><div className="text-xs text-zinc-400">Control who can see your profile</div></div><select className="px-3 py-1 bg-black border border-zinc-700 rounded text-sm text-white"><option>Public</option><option>Private</option><option>Connections only</option></select></div>
            <div className="flex items-center justify-between py-3 border-b border-zinc-800"><div><div className="text-sm font-medium text-white">Two-factor authentication</div><div className="text-xs text-zinc-400">Add an extra layer of security</div></div><Button size="sm" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800">Enable</Button></div>
            <div className="flex items-center justify-between py-3 border-b border-zinc-800"><div><div className="text-sm font-medium text-white">Change password</div><div className="text-xs text-zinc-400">Last changed 3 months ago</div></div><Button size="sm" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800">Update</Button></div>
            <div className="flex items-center justify-between py-3"><div><div className="text-sm font-medium text-white">Active sessions</div><div className="text-xs text-zinc-400">Manage your active login sessions</div></div><Button size="sm" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800">View All</Button></div>
          </div>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 p-6 mb-6"><div className="flex items-center gap-3 mb-6"><Download className="w-5 h-5 text-teal-400" /><h2 className="text-lg font-semibold text-white">Data & Storage</h2></div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-zinc-800"><div><div className="text-sm font-medium text-white">Download your data</div><div className="text-xs text-zinc-400">Get a copy of all your data</div></div><Button size="sm" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800"><Download className="w-4 h-4 mr-2" />Export</Button></div>
            <div className="flex items-center justify-between py-3"><div><div className="text-sm font-medium text-white">Storage used</div><div className="text-xs text-zinc-400">127 MB of 5 GB used</div></div><div className="text-sm text-teal-400">2.5%</div></div>
          </div>
        </Card>

        <Card className="bg-red-950/20 border-red-500/20 p-6"><div className="flex items-center gap-3 mb-6"><Trash2 className="w-5 h-5 text-red-400" /><h2 className="text-lg font-semibold text-white">Danger Zone</h2></div>
          <div className="space-y-4"><div className="flex items-center justify-between py-3 border-b border-red-500/20"><div><div className="text-sm font-medium text-white">Delete account</div><div className="text-xs text-zinc-400">Permanently delete your account and all data</div></div><Button size="sm" variant="outline" className="border-red-500 text-red-400 hover:bg-red-950/50">Delete Account</Button></div></div>
        </Card>
      </div>
    </DashboardLayout>
  );
}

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your account settings and preferences</p>
        </div>

        <Card className="bg-card border-border p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          </div>
          <div className="space-y-4">
            {[{ label: "Email notifications", description: "Receive updates via email" }, { label: "Push notifications", description: "Get alerts on your device" }, { label: "Job match alerts", description: "Notify when new matches are found" }, { label: "Interview reminders", description: "Get reminded about scheduled interviews" }, { label: "Weekly summary", description: "Receive a weekly digest of your activity" }].map((item, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <div className="text-sm font-medium text-foreground">{item.label}</div>
                  <div className="text-xs text-muted-foreground">{item.description}</div>
                </div>
                <button className="w-12 h-6 bg-primary rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-primary-foreground rounded-full" />
                </button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-card border-border p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Moon className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="text-foreground mb-3 block">Theme</Label>
              <div className="grid grid-cols-3 gap-4">
                {["Light", "Dark", "Auto"].map((theme) => (
                  <button
                    key={theme}
                    className={`p-4 rounded-lg border transition-colors ${theme === "Dark" ? "bg-secondary border-primary" : "bg-background border-border hover:border-muted-foreground/40"}`}
                  >
                    <div className="text-sm font-medium text-foreground">{theme}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-foreground mb-3 block">Language</Label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground">
                <option>English (US)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Privacy & Security</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <div className="text-sm font-medium text-foreground">Profile visibility</div>
                <div className="text-xs text-muted-foreground">Control who can see your profile</div>
              </div>
              <select className="px-3 py-1 bg-background border border-border rounded text-sm text-foreground">
                <option>Public</option>
                <option>Private</option>
                <option>Connections only</option>
              </select>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <div className="text-sm font-medium text-foreground">Two-factor authentication</div>
                <div className="text-xs text-muted-foreground">Add an extra layer of security</div>
              </div>
              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary">Enable</Button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <div className="text-sm font-medium text-foreground">Change password</div>
                <div className="text-xs text-muted-foreground">Last changed 3 months ago</div>
              </div>
              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary">Update</Button>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <div className="text-sm font-medium text-foreground">Active sessions</div>
                <div className="text-xs text-muted-foreground">Manage your active login sessions</div>
              </div>
              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary">View All</Button>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Download className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Data & Storage</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <div className="text-sm font-medium text-foreground">Download your data</div>
                <div className="text-xs text-muted-foreground">Get a copy of all your data</div>
              </div>
              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-secondary">
                <Download className="w-4 h-4 mr-2" />Export
              </Button>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <div className="text-sm font-medium text-foreground">Storage used</div>
                <div className="text-xs text-muted-foreground">127 MB of 5 GB used</div>
              </div>
              <div className="text-sm text-primary">2.5%</div>
            </div>
          </div>
        </Card>

        <Card className="bg-destructive/10 border-destructive/20 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Trash2 className="w-5 h-5 text-destructive" />
            <h2 className="text-lg font-semibold text-foreground">Danger Zone</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-destructive/20">
              <div>
                <div className="text-sm font-medium text-foreground">Delete account</div>
                <div className="text-xs text-muted-foreground">Permanently delete your account and all data</div>
              </div>
              <Button size="sm" variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                Delete Account
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}

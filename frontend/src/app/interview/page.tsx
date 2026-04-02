"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageSquare, Video, Mic, Play, Clock, CheckCircle, TrendingUp, Target } from "lucide-react";

export default function InterviewPage() {
  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8"><h1 className="text-3xl font-bold text-white mb-2">AI Interview Practice</h1><p className="text-zinc-400">Practice your interview skills with AI-powered mock interviews and get instant feedback.</p></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-zinc-900 border-zinc-800 p-6 hover:border-teal-500 transition-colors cursor-pointer"><div className="flex flex-col items-center text-center"><div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mb-4"><MessageSquare className="w-8 h-8 text-teal-400" /></div><h3 className="text-lg font-semibold text-white mb-2">Behavioral Questions</h3><p className="text-sm text-zinc-400 mb-4">Practice common behavioral interview questions</p><Button size="sm" className="bg-teal-500 hover:bg-teal-600 text-white"><Play className="w-4 h-4 mr-2" />Start Practice</Button></div></Card>
          <Card className="bg-zinc-900 border-zinc-800 p-6 hover:border-blue-500 transition-colors cursor-pointer"><div className="flex flex-col items-center text-center"><div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4"><Target className="w-8 h-8 text-blue-400" /></div><h3 className="text-lg font-semibold text-white mb-2">Technical Interview</h3><p className="text-sm text-zinc-400 mb-4">Prepare for role-specific technical questions</p><Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white"><Play className="w-4 h-4 mr-2" />Start Practice</Button></div></Card>
          <Card className="bg-zinc-900 border-zinc-800 p-6 hover:border-purple-500 transition-colors cursor-pointer"><div className="flex flex-col items-center text-center"><div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4"><Video className="w-8 h-8 text-purple-400" /></div><h3 className="text-lg font-semibold text-white mb-2">Video Interview</h3><p className="text-sm text-zinc-400 mb-4">Practice with video recording and analysis</p><Button size="sm" className="bg-purple-500 hover:bg-purple-600 text-white"><Play className="w-4 h-4 mr-2" />Start Practice</Button></div></Card>
        </div>

        <div className="mb-8"><h2 className="text-xl font-semibold text-white mb-6">Recent Practice Sessions</h2>
          <div className="space-y-4">
            {[{type:"Behavioral",date:"2 days ago",duration:"25 min",score:87,questions:8},{type:"Technical - Product Design",date:"5 days ago",duration:"35 min",score:92,questions:12},{type:"Video Interview",date:"1 week ago",duration:"20 min",score:79,questions:6}].map((session,index) => (
              <Card key={index} className="bg-zinc-900 border-zinc-800 p-6"><div className="flex items-center justify-between"><div className="flex-1"><h3 className="text-lg font-semibold text-white mb-2">{session.type}</h3><div className="flex items-center gap-4 text-sm text-zinc-400"><span className="flex items-center gap-1"><Clock className="w-4 h-4" />{session.date}</span><span className="flex items-center gap-1"><Mic className="w-4 h-4" />{session.duration}</span><span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" />{session.questions} questions</span></div></div><div className="flex items-center gap-4"><div className="text-right"><div className="text-2xl font-bold text-white">{session.score}%</div><div className="text-xs text-zinc-400">Performance</div></div><Button variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800">View Report</Button></div></div></Card>
            ))}
          </div>
        </div>

        <Card className="bg-teal-500/10 border-teal-500/20 p-6"><div className="flex items-start gap-4"><div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center flex-shrink-0"><TrendingUp className="w-6 h-6 text-teal-400" /></div><div><h3 className="text-lg font-semibold text-white mb-2">Pro Tip</h3><p className="text-sm text-zinc-300">Practice regularly to build confidence. Our AI analyzes your responses for content quality, communication style, and delivery. Focus on the STAR method (Situation, Task, Action, Result) for behavioral questions.</p></div></div></Card>
      </div>
    </DashboardLayout>
  );
}

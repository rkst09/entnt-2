import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, 
  Users, 
  FileText, 
  TrendingUp,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Active Jobs",
    value: "24",
    change: "+3 this week",
    icon: Briefcase,
    color: "text-primary"
  },
  {
    title: "Total Candidates", 
    value: "1,247",
    change: "+18 today",
    icon: Users,
    color: "text-success"
  },
  {
    title: "Pending Reviews",
    value: "32",
    change: "5 urgent",
    icon: Clock,
    color: "text-warning"
  },
  {
    title: "Hired This Month",
    value: "8",
    change: "+2 vs last month",
    icon: CheckCircle,
    color: "text-success"
  }
];

const recentActivity = [
  {
    type: "application",
    message: "New application for Senior Frontend Developer",
    candidate: "Sarah Johnson",
    time: "2 minutes ago"
  },
  {
    type: "interview",
    message: "Interview scheduled with John Smith",
    candidate: "John Smith", 
    time: "1 hour ago"
  },
  {
    type: "hire",
    message: "Candidate hired for Product Manager role",
    candidate: "Emily Chen",
    time: "3 hours ago"
  },
  {
    type: "review",
    message: "Assessment completed by Alex Rivera",
    candidate: "Alex Rivera",
    time: "5 hours ago"
  }
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Hero Section */}
      <div className="bg-gradient-hero rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back to TalentFlow</h1>
            <p className="text-white/80 text-lg">
              Manage your hiring pipeline with precision and ease
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild className="bg-white text-primary hover:bg-white/90">
              <Link to="/jobs/new">
                <Plus className="mr-2 h-4 w-4" />
                Post New Job
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={stat.title} className="card-elevated">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Quick Actions */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/jobs">
                <Briefcase className="mr-2 h-4 w-4" />
                View All Jobs
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/candidates">
                <Users className="mr-2 h-4 w-4" />
                Browse Candidates
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start flex flex-row">
              <Link to="/assessments">
                <FileText className="mr-2 h-4 w-4" />
                <span>Create Assessment</span>
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.candidate} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
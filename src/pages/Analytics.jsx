import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp,
  TrendingDown,
  Users,
  Briefcase,
  Clock,
  CheckCircle,
  Calendar,
  Download,
  Filter,
  BarChart3
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

// Mock analytics data
const analyticsData = {
  overview: {
    totalApplications: { value: 1247, change: 18.2, trend: 'up' },
    activeJobs: { value: 24, change: 12.5, trend: 'up' },
    avgTimeToHire: { value: 21, change: -8.3, trend: 'down' }, // days
    offerAcceptanceRate: { value: 87.5, change: 5.2, trend: 'up' }, // percentage
  },
  funnel: [
    { stage: 'Applied', count: 1247, percentage: 100, color: 'bg-blue-500' },
    { stage: 'Screening', count: 523, percentage: 42, color: 'bg-purple-500' },
    { stage: 'Technical', count: 186, percentage: 15, color: 'bg-orange-500' },
    { stage: 'Interview', count: 94, percentage: 7.5, color: 'bg-yellow-500' },
    { stage: 'Offer', count: 32, percentage: 2.6, color: 'bg-green-500' },
    { stage: 'Hired', count: 28, percentage: 2.2, color: 'bg-success' },
  ],
  topJobs: [
    { title: 'Senior Frontend Developer', applications: 145, hires: 3, timeToHire: 18 },
    { title: 'Product Manager', applications: 98, hires: 2, timeToHire: 24 },
    { title: 'UX Designer', applications: 87, hires: 2, timeToHire: 19 },
    { title: 'Backend Engineer', applications: 76, hires: 3, timeToHire: 22 },
    { title: 'Marketing Manager', applications: 65, hires: 1, timeToHire: 16 },
  ],
  sources: [
    { name: 'Direct Application', count: 456, percentage: 36.6 },
    { name: 'LinkedIn', count: 312, percentage: 25.0 },
    { name: 'Job Boards', count: 298, percentage: 23.9 },
    { name: 'Referral', count: 123, percentage: 9.9 },
    { name: 'Other', count: 58, percentage: 4.6 },
  ]
};

const MetricCard = ({ title, value, unit, change, trend, icon: Icon }) => {
  const isPositive = (trend === 'up' && change > 0) || (trend === 'down' && change < 0);
  
  return (
    <Card className="card-elevated">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {value}
          {unit && <span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>}
        </div>
        <div className="flex items-center text-xs">
          {trend === 'up' ? (
            <TrendingUp className={`mr-1 h-3 w-3 ${isPositive ? 'text-success' : 'text-destructive'}`} />
          ) : (
            <TrendingDown className={`mr-1 h-3 w-3 ${isPositive ? 'text-success' : 'text-destructive'}`} />
          )}
          <span className={isPositive ? 'text-success' : 'text-destructive'}>
            {Math.abs(change)}%
          </span>
          <span className="text-muted-foreground ml-1">vs last month</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default function Analytics() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">
            Track your hiring performance and insights
          </p>
        </div>
        <div className="flex gap-3">
          <Select defaultValue="30days">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="1year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Applications"
          value={analyticsData.overview.totalApplications.value}
          change={analyticsData.overview.totalApplications.change}
          trend={analyticsData.overview.totalApplications.trend}
          icon={Users}
        />
        <MetricCard
          title="Active Jobs"
          value={analyticsData.overview.activeJobs.value}
          change={analyticsData.overview.activeJobs.change}
          trend={analyticsData.overview.activeJobs.trend}
          icon={Briefcase}
        />
        <MetricCard
          title="Avg. Time to Hire"
          value={analyticsData.overview.avgTimeToHire.value}
          unit="days"
          change={analyticsData.overview.avgTimeToHire.change}
          trend={analyticsData.overview.avgTimeToHire.trend}
          icon={Clock}
        />
        <MetricCard
          title="Offer Acceptance Rate"
          value={analyticsData.overview.offerAcceptanceRate.value}
          unit="%"
          change={analyticsData.overview.offerAcceptanceRate.change}
          trend={analyticsData.overview.offerAcceptanceRate.trend}
          icon={CheckCircle}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Hiring Funnel */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Hiring Funnel
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {analyticsData.funnel.map((stage, index) => (
              <div key={stage.stage} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{stage.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{stage.count} candidates</span>
                    <Badge variant="secondary" className="text-xs">
                      {stage.percentage}%
                    </Badge>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`${stage.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${stage.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Performing Jobs */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Top Performing Jobs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analyticsData.topJobs.map((job, index) => (
                <div key={job.title} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{job.title}</h4>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                      <span>{job.applications} applications</span>
                      <span>•</span>
                      <span>{job.hires} hires</span>
                      <span>•</span>
                      <span>{job.timeToHire} days avg.</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    #{index + 1}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Application Sources */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Application Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analyticsData.sources.map((source) => (
                <div key={source.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="font-medium text-sm">{source.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-sm">{source.count}</div>
                    <div className="text-xs text-muted-foreground">{source.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hiring Timeline */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Recent Hiring Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { date: "Today", activity: "3 new applications", detail: "Frontend Developer position" },
                { date: "Yesterday", activity: "Interview scheduled", detail: "Sarah Johnson - Product Manager" },
                { date: "Jan 22", activity: "Offer sent", detail: "Michael Chen - Backend Engineer" },
                { date: "Jan 21", activity: "Candidate hired", detail: "Emily Rodriguez - UX Designer" },
                { date: "Jan 20", activity: "Assessment completed", detail: "5 candidates completed technical test" },
              ].map((item, index) => (
                <div key={index} className="flex gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium">{item.activity}</p>
                        <p className="text-xs text-muted-foreground">{item.detail}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.date}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics Row */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="text-base">Average Assessment Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">8.4/10</div>
            <p className="text-xs text-muted-foreground">+0.3 vs last month</p>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="text-base">Interview Show Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">92%</div>
            <p className="text-xs text-muted-foreground">+2% vs last month</p>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="text-base">Cost per Hire</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">$2,340</div>
            <p className="text-xs text-muted-foreground">-5% vs last month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
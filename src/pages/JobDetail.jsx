import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  MapPin, 
  Calendar,
  Users,
  Edit,
  Archive,
  Eye
} from "lucide-react";

const fetchJob = async (jobId) => {
  const response = await fetch(`/api/jobs/${jobId}`);
  if (!response.ok) throw new Error('Failed to fetch job');
  return response.json();
};

export default function JobDetail() {
  const { jobId } = useParams();
  
  const { data: job, isLoading, error } = useQuery({
    queryKey: ['job', jobId],
    queryFn: () => fetchJob(jobId),
    enabled: !!jobId,
  });

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in-up">
        <div className="h-8 bg-muted rounded w-1/3 animate-pulse"></div>
        <div className="h-64 bg-muted rounded animate-pulse"></div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="space-y-6 animate-fade-in-up">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="sm">
            <Link to="/jobs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Jobs
            </Link>
          </Button>
        </div>
        <Card className="card-elevated">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <h3 className="text-lg font-semibold mb-2">Job not found</h3>
            <p className="text-muted-foreground">The job you're looking for doesn't exist.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="sm">
            <Link to="/jobs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Jobs
            </Link>
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Edit Job
          </Button>
          <Button variant="outline" size="sm">
            <Archive className="mr-2 h-4 w-4" />
            {job.status === "active" ? "Archive" : "Unarchive"}
          </Button>
          <Button asChild size="sm">
            <Link to={`/candidates?jobId=${job.id}`}>
              <Eye className="mr-2 h-4 w-4" />
              View Candidates
            </Link>
          </Button>
        </div>
      </div>

      {/* Job Details */}
      <Card className="card-elevated">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl mb-2">{job.title}</CardTitle>
              <div className="flex items-center gap-4 text-muted-foreground mb-4">
                <span>{job.department}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>
                <span>•</span>
                <span>{job.type}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{job.applicants} applicants</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Posted {new Date(job.postedDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <Badge className={job.status === "active" ? "status-active" : "status-archived"}>
              {job.status === "active" ? "Active" : "Archived"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {job.tags && job.tags.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Skills & Requirements</h3>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {job.description && (
            <div>
              <h3 className="font-semibold mb-3">Job Description</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">
                {job.description}
              </p>
            </div>
          )}

          {job.requirements && (
            <div>
              <h3 className="font-semibold mb-3">Requirements</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">
                {job.requirements}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="card-interactive">
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">View Candidates</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Review {job.applicants} applications
            </p>
            <Button asChild className="w-full">
              <Link to={`/candidates?jobId=${job.id}`}>
                View Applications
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="card-interactive">
          <CardContent className="p-6 text-center">
            <Edit className="h-8 w-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Assessment</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create or edit assessment
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link to="/assessments">
                Manage Assessment
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="card-interactive">
          <CardContent className="p-6 text-center">
            <Calendar className="h-8 w-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Analytics</h3>
            <p className="text-sm text-muted-foreground mb-4">
              View hiring metrics
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link to="/analytics">
                View Analytics
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
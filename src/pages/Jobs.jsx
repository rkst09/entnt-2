import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Search, 
  MapPin, 
  Calendar,
  Users,
  Filter,
  MoreHorizontal,
  Archive,
  Edit,
  GripVertical
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableJobCard } from "@/components/SortableJobCard";
import { useToast } from "@/hooks/use-toast";
import { JobModal } from "@/components/JobModal";

// API functions
const fetchJobs = async ({ search = '', status = 'all' }) => {
  const params = new URLSearchParams({ search, status, page: '1', pageSize: '50', sort: 'order' });
  const response = await fetch(`/api/jobs?${params}`);
  if (!response.ok) throw new Error('Failed to fetch jobs');
  return response.json();
};

const reorderJob = async ({ jobId, fromOrder, toOrder }) => {
  const response = await fetch(`/api/jobs/${jobId}/reorder`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fromOrder, toOrder })
  });
  if (!response.ok) throw new Error('Failed to reorder job');
  return response.json();
};

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ['jobs', { search: searchTerm, status: statusFilter }],
    queryFn: () => fetchJobs({ search: searchTerm, status: statusFilter }),
  });

  const reorderMutation = useMutation({
    mutationFn: reorderJob,
    onError: () => {
      toast({
        title: "Reorder Failed",
        description: "Could not reorder jobs. Please try again.",
        variant: "destructive",
      });
    }
  });

  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id && data?.data) {
      const jobs = data.data;
      const oldIndex = jobs.findIndex(job => job.id === active.id);
      const newIndex = jobs.findIndex(job => job.id === over.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderMutation.mutate({
          jobId: active.id,
          fromOrder: oldIndex + 1,
          toOrder: newIndex + 1
        });
      }
    }
  };

  const jobs = data?.data || [];

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { bg: "bg-green-100", text: "text-green-700", border: "border-green-200" },
      archived: { bg: "bg-muted", text: "text-muted-foreground", border: "border-border" }
    };
    
    const config = statusConfig[status] || statusConfig.active;
    const label = status === "active" ? "Active" : "Archived";
    
    return (
      <Badge className={`${config.bg} ${config.text} ${config.border} border rounded-full px-3 py-1 text-xs font-medium`}>
        {label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Jobs</h1>
          <p className="text-muted-foreground">Manage job postings with drag & drop</p>
        </div>
        <Button onClick={() => setIsJobModalOpen(true)} className="btn-primary">
          <Plus className="mr-2 h-4 w-4" />
          Post New Job
        </Button>
      </div>

      <Card className="card-elevated">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {['all', 'active', 'archived'].map((status) => (
                <Button 
                  key={status}
                  variant={statusFilter === status ? "default" : "outline"}
                  onClick={() => setStatusFilter(status)}
                  size="sm"
                >
                  {status === 'all' ? 'All Jobs' : status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader><div className="h-6 bg-muted rounded w-3/4"></div></CardHeader>
            </Card>
          ))}
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={jobs.map(job => job.id)} strategy={verticalListSortingStrategy}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <SortableJobCard
                  key={job.id}
                  job={job}
                  onEdit={(job) => {
                    setEditingJob(job);
                    setIsJobModalOpen(true);
                  }}
                  getStatusBadge={getStatusBadge}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      <JobModal
        isOpen={isJobModalOpen}
        onClose={() => {
          setIsJobModalOpen(false);
          setEditingJob(null);
        }}
        job={editingJob}
      />
    </div>
  );
}
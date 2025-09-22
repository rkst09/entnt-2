import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  Filter, 
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Star,
  MessageCircle,
  Eye,
  UserPlus
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "react-router-dom";

// Mock data for candidates
const mockCandidates = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    avatar: null,
    position: "Senior Frontend Developer",
    location: "San Francisco, CA",
    stage: "interview",
    rating: 4.5,
    appliedDate: "2024-01-20",
    lastActivity: "2024-01-22",
    experience: "5 years",
    skills: ["React", "TypeScript", "Node.js"],
    notes: 3
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "m.chen@email.com", 
    phone: "+1 (555) 234-5678",
    avatar: null,
    position: "Product Manager",
    location: "New York, NY",
    stage: "offer",
    rating: 4.8,
    appliedDate: "2024-01-18",
    lastActivity: "2024-01-23",
    experience: "7 years",
    skills: ["Strategy", "Analytics", "Leadership"],
    notes: 5
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@email.com",
    phone: "+1 (555) 345-6789",
    avatar: null,
    position: "UX Designer",
    location: "Remote",
    stage: "applied",
    rating: 4.2,
    appliedDate: "2024-01-21",
    lastActivity: "2024-01-21",
    experience: "4 years",
    skills: ["Figma", "User Research", "Prototyping"],
    notes: 1
  },
  {
    id: 4,
    name: "David Kim",
    email: "david.kim@email.com",
    phone: "+1 (555) 456-7890",
    avatar: null,
    position: "Backend Engineer", 
    location: "Austin, TX",
    stage: "technical",
    rating: 4.6,
    appliedDate: "2024-01-19",
    lastActivity: "2024-01-22",
    experience: "6 years",
    skills: ["Python", "AWS", "PostgreSQL"],
    notes: 2
  },
  {
    id: 5,
    name: "Jessica Taylor",
    email: "j.taylor@email.com",
    phone: "+1 (555) 567-8901",
    avatar: null,
    position: "Marketing Manager",
    location: "Los Angeles, CA",
    stage: "hired",
    rating: 4.9,
    appliedDate: "2024-01-15",
    lastActivity: "2024-01-20",
    experience: "5 years",
    skills: ["Digital Marketing", "Analytics", "Content"],
    notes: 4
  },
  {
    id: 6,
    name: "Alex Johnson", 
    email: "alex.j@email.com",
    phone: "+1 (555) 678-9012",
    avatar: null,
    position: "Data Scientist",
    location: "Seattle, WA", 
    stage: "rejected",
    rating: 3.8,
    appliedDate: "2024-01-16",
    lastActivity: "2024-01-18",
    experience: "3 years",
    skills: ["Python", "Machine Learning", "SQL"],
    notes: 2
  }
];

const stageColors = {
  applied: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  screening: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  technical: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
  interview: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
  offer: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
  hired: { bg: "bg-success/10", text: "text-success", border: "border-success/20" },
  rejected: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" }
};

export default function Candidates() {
  const [searchTerm, setSearchTerm] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [viewMode, setViewMode] = useState("list");

  const filteredCandidates = mockCandidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = stageFilter === "all" || candidate.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getStageBadge = (stage) => {
    const stageConfig = stageColors[stage];
    const stageLabels = {
      applied: "Applied",
      screening: "Screening", 
      technical: "Technical",
      interview: "Interview",
      offer: "Offer",
      hired: "Hired",
      rejected: "Rejected"
    };
    
    return (
      <Badge 
        className={`${stageConfig.bg} ${stageConfig.text} ${stageConfig.border} border rounded-full px-3 py-1 text-xs font-medium`}
      >
        {stageLabels[stage]}
      </Badge>
    );
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />);
    }
    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-3 w-3 fill-yellow-400/50 text-yellow-400" />);
    }
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-3 w-3 text-gray-300" />);
    }
    return stars;
  };

  if (viewMode === "kanban") {
    const stages = ["applied", "screening", "technical", "interview", "offer", "hired", "rejected"];
    
    return (
      <div className="space-y-6 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Candidates</h1>
            <p className="text-muted-foreground">Manage candidate pipeline with drag & drop</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant={viewMode === "list" ? "default" : "outline"}
              onClick={() => setViewMode("list")}
              size="sm"
            >
              List View
            </Button>
            <Button 
              variant={viewMode === "kanban" ? "default" : "outline"}
              onClick={() => setViewMode("kanban")}
              size="sm"
            >
              Kanban Board
            </Button>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6">
          {stages.map(stage => {
            const stageCandidates = filteredCandidates.filter(c => c.stage === stage);
            const stageConfig = stageColors[stage];
            
            return (
              <div key={stage} className="flex-shrink-0 w-80">
                <div className={`${stageConfig.bg} ${stageConfig.border} border-2 rounded-lg p-4 min-h-[600px]`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`font-semibold capitalize ${stageConfig.text}`}>
                      {stage.replace(/([A-Z])/g, ' $1').trim()}
                    </h3>
                    <Badge variant="secondary" className="text-xs">
                      {stageCandidates.length}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {stageCandidates.map(candidate => (
                      <Card key={candidate.id} className="card-interactive cursor-move">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={candidate.avatar || ""} />
                              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                {getInitials(candidate.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-sm truncate">{candidate.name}</h4>
                              <p className="text-xs text-muted-foreground truncate">{candidate.position}</p>
                              <div className="flex items-center gap-1 mt-1">
                                {renderStars(candidate.rating)}
                                <span className="text-xs text-muted-foreground ml-1">{candidate.rating}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Candidates</h1>
          <p className="text-muted-foreground">
            Manage your candidate pipeline and track progress
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={viewMode === "list" ? "default" : "outline"}
            onClick={() => setViewMode("list")}
            size="sm"
          >
            List View
          </Button>
          <Button 
            variant={viewMode === "kanban" ? "default" : "outline"}
            onClick={() => setViewMode("kanban")}
            size="sm"
          >
            Kanban Board
          </Button>
          <Button className="btn-primary">
            <UserPlus className="mr-2 h-4 w-4" />
            Add Candidate
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="card-elevated">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, or position..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={stageFilter} onValueChange={setStageFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Stages" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  <SelectItem value="applied">Applied</SelectItem>
                  <SelectItem value="screening">Screening</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                  <SelectItem value="offer">Offer</SelectItem>
                  <SelectItem value="hired">Hired</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Candidates Grid */}
      <div className="grid gap-4">
        {filteredCandidates.map((candidate) => (
          <Card key={candidate.id} className="card-interactive">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={candidate.avatar || ""} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {getInitials(candidate.name)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{candidate.name}</h3>
                        <p className="text-muted-foreground">{candidate.position}</p>
                      </div>
                      {getStageBadge(candidate.stage)}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        <span className="truncate">{candidate.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <span>{candidate.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{candidate.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          {renderStars(candidate.rating)}
                          <span className="text-sm text-muted-foreground ml-1">{candidate.rating}/5</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MessageCircle className="h-4 w-4" />
                          <span>{candidate.notes} notes</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Applied {new Date(candidate.appliedDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button asChild variant="outline" size="sm">
                          <Link to={`/candidates/${candidate.id}`}>
                            <Eye className="mr-1 h-4 w-4" />
                            View Profile
                          </Link>
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Move to Next Stage</DropdownMenuItem>
                            <DropdownMenuItem>Schedule Interview</DropdownMenuItem>
                            <DropdownMenuItem>Send Email</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Add Note</DropdownMenuItem>
                            <DropdownMenuItem>View Assessment</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              Reject Candidate
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {candidate.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCandidates.length === 0 && (
        <Card className="card-elevated">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <UserPlus className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No candidates found</h3>
            <p className="text-muted-foreground text-center mb-6">
              {searchTerm || stageFilter !== "all" 
                ? "Try adjusting your search or filters" 
                : "No candidates have applied yet"}
            </p>
            <Button className="btn-primary">
              <UserPlus className="mr-2 h-4 w-4" />
              Add First Candidate
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
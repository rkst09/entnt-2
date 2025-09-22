import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Search, 
  FileText,
  Eye,
  Edit,
  MoreHorizontal,
  Trash2,
  Copy,
  Play,
  Users,
  Clock,
  CheckCircle,
  Type,
  List,
  Hash,
  Upload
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

// Mock data for assessments
const mockAssessments = [
  {
    id: 1,
    title: "Frontend Developer Technical Assessment",
    job: "Senior Frontend Developer",
    sections: 3,
    questions: 12,
    duration: 45,
    status: "active",
    submissions: 23,
    createdDate: "2024-01-15",
    lastModified: "2024-01-20"
  },
  {
    id: 2,
    title: "Product Manager Skills Evaluation",
    job: "Product Manager", 
    sections: 4,
    questions: 15,
    duration: 60,
    status: "active",
    submissions: 18,
    createdDate: "2024-01-18",
    lastModified: "2024-01-21"
  },
  {
    id: 3,
    title: "UX Designer Portfolio Review",
    job: "UX Designer",
    sections: 2,
    questions: 8,
    duration: 30,
    status: "draft",
    submissions: 0,
    createdDate: "2024-01-22",
    lastModified: "2024-01-22"
  }
];

const questionTypes = [
  { id: 'single-choice', label: 'Single Choice', icon: List, description: 'Multiple choice with one answer' },
  { id: 'multi-choice', label: 'Multiple Choice', icon: CheckCircle, description: 'Multiple choice with multiple answers' },
  { id: 'short-text', label: 'Short Text', icon: Type, description: 'Brief text response' },
  { id: 'long-text', label: 'Long Text', icon: FileText, description: 'Detailed text response' },
  { id: 'numeric', label: 'Numeric', icon: Hash, description: 'Number input with range' },
  { id: 'file-upload', label: 'File Upload', icon: Upload, description: 'File attachment' }
];

// Question structure for the assessment builder

export default function Assessments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState({
    type: 'short-text',
    title: '',
    description: '',
    required: false
  });

  const filteredAssessments = mockAssessments.filter(assessment => {
    const matchesSearch = assessment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assessment.job.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || assessment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    if (status === "active") {
      return <Badge className="status-active">Active</Badge>;
    }
    if (status === "draft") {
      return <Badge className="status-pending">Draft</Badge>;
    }
    return <Badge className="status-archived">Archived</Badge>;
  };

  const addQuestion = () => {
    if (currentQuestion.title) {
      const newQuestion = {
        id: Date.now().toString(),
        type: currentQuestion.type || 'short-text',
        title: currentQuestion.title,
        description: currentQuestion.description || '',
        required: currentQuestion.required || false,
        options: currentQuestion.options,
        validation: currentQuestion.validation
      };
      setQuestions([...questions, newQuestion]);
      setCurrentQuestion({
        type: 'short-text',
        title: '',
        description: '',
        required: false
      });
    }
  };

  const renderQuestionPreview = (question) => {
    const QuestionIcon = questionTypes.find(t => t.id === question.type)?.icon || Type;
    
    return (
      <div className="border rounded-lg p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <QuestionIcon className="h-4 w-4 text-primary" />
            <h4 className="font-medium">{question.title}</h4>
            {question.required && <Badge variant="destructive" className="text-xs">Required</Badge>}
          </div>
          <Button variant="ghost" size="sm" onClick={() => {
            setQuestions(questions.filter(q => q.id !== question.id));
          }}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        
        {question.description && (
          <p className="text-sm text-muted-foreground">{question.description}</p>
        )}
        
        {/* Render different input types */}
        {question.type === 'single-choice' || question.type === 'multi-choice' ? (
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center gap-2">
                <input 
                  type={question.type === 'single-choice' ? 'radio' : 'checkbox'} 
                  disabled 
                  className="text-primary"
                />
                <span className="text-sm">{option}</span>
              </div>
            )) || <p className="text-sm text-muted-foreground">No options added</p>}
          </div>
        ) : question.type === 'short-text' ? (
          <Input placeholder="Your answer..." disabled />
        ) : question.type === 'long-text' ? (
          <Textarea placeholder="Your detailed answer..." disabled className="min-h-20" />
        ) : question.type === 'numeric' ? (
          <Input type="number" placeholder="Enter a number..." disabled />
        ) : question.type === 'file-upload' ? (
          <div className="border-2 border-dashed rounded-lg p-4 text-center text-sm text-muted-foreground">
            Click to upload or drag and drop
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Assessments</h1>
          <p className="text-muted-foreground">
            Create and manage candidate assessment forms
          </p>
        </div>
        <Dialog open={isBuilderOpen} onOpenChange={setIsBuilderOpen}>
          <DialogTrigger asChild>
            <Button className="btn-primary">
              <Plus className="mr-2 h-4 w-4" />
              Create Assessment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Assessment Builder</DialogTitle>
            </DialogHeader>
            
            <Tabs defaultValue="builder" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="builder">Builder</TabsTrigger>
                <TabsTrigger value="preview">Live Preview</TabsTrigger>
              </TabsList>
              
              <TabsContent value="builder" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Question Builder */}
                  <div className="space-y-4">
                    <h3 className="font-semibold">Add Question</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="question-type">Question Type</Label>
                        <Select 
                          value={currentQuestion.type} 
                          onValueChange={(value) => setCurrentQuestion({...currentQuestion, type: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {questionTypes.map(type => (
                              <SelectItem key={type.id} value={type.id}>
                                <div className="flex items-center gap-2">
                                  <type.icon className="h-4 w-4" />
                                  <div>
                                    <div className="font-medium">{type.label}</div>
                                    <div className="text-xs text-muted-foreground">{type.description}</div>
                                  </div>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="question-title">Question Title</Label>
                        <Input 
                          id="question-title"
                          value={currentQuestion.title || ''}
                          onChange={(e) => setCurrentQuestion({...currentQuestion, title: e.target.value})}
                          placeholder="Enter your question..."
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="question-description">Description (Optional)</Label>
                        <Textarea 
                          id="question-description"
                          value={currentQuestion.description || ''}
                          onChange={(e) => setCurrentQuestion({...currentQuestion, description: e.target.value})}
                          placeholder="Add context or instructions..."
                          className="min-h-20"
                        />
                      </div>
                      
                      {(currentQuestion.type === 'single-choice' || currentQuestion.type === 'multi-choice') && (
                        <div>
                          <Label>Answer Options</Label>
                          <div className="space-y-2">
                            <Input placeholder="Option 1" />
                            <Input placeholder="Option 2" />
                            <Button variant="outline" size="sm">
                              <Plus className="mr-1 h-4 w-4" />
                              Add Option
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-2">
                        <Switch 
                          id="required"
                          checked={currentQuestion.required || false}
                          onCheckedChange={(checked) => setCurrentQuestion({...currentQuestion, required: checked})}
                        />
                        <Label htmlFor="required">Required question</Label>
                      </div>
                      
                      <Button onClick={addQuestion} className="w-full">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Question
                      </Button>
                    </div>
                  </div>
                  
                  {/* Questions List */}
                  <div className="space-y-4">
                    <h3 className="font-semibold">Questions ({questions.length})</h3>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {questions.length === 0 ? (
                        <div className="text-center text-muted-foreground py-8">
                          No questions added yet
                        </div>
                      ) : (
                        questions.map((question) => (
                          <div key={question.id} className="border rounded-lg p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{question.title}</span>
                                {question.required && <Badge variant="destructive" className="text-xs">Required</Badge>}
                              </div>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setQuestions(questions.filter(q => q.id !== question.id))}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                            <Badge variant="secondary" className="text-xs mt-2">
                              {questionTypes.find(t => t.id === question.type)?.label}
                            </Badge>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="preview" className="space-y-4">
                <div className="bg-muted/30 p-6 rounded-lg">
                  <h2 className="text-xl font-bold mb-4">Assessment Preview</h2>
                  <div className="space-y-6">
                    {questions.length === 0 ? (
                      <div className="text-center text-muted-foreground py-12">
                        <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Add questions to see the live preview</p>
                      </div>
                    ) : (
                      questions.map((question, index) => (
                        <div key={question.id}>
                          <div className="font-medium mb-2">
                            {index + 1}. {question.title}
                            {question.required && <span className="text-destructive ml-1">*</span>}
                          </div>
                          {renderQuestionPreview(question)}
                        </div>
                      ))
                    )}
                  </div>
                  
                  {questions.length > 0 && (
                    <div className="flex justify-end mt-6 pt-6 border-t">
                      <Button disabled>
                        Submit Assessment
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="card-elevated">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search assessments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button 
                variant={statusFilter === "all" ? "default" : "outline"}
                onClick={() => setStatusFilter("all")}
                size="sm"
              >
                All
              </Button>
              <Button 
                variant={statusFilter === "active" ? "default" : "outline"}
                onClick={() => setStatusFilter("active")}
                size="sm"
              >
                Active
              </Button>
              <Button 
                variant={statusFilter === "draft" ? "default" : "outline"}
                onClick={() => setStatusFilter("draft")}
                size="sm"
              >
                Draft
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assessments Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredAssessments.map((assessment) => (
          <Card key={assessment.id} className="card-interactive group">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
                    {assessment.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mb-3">
                    For: {assessment.job}
                  </p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Assessment
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="mr-2 h-4 w-4" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Play className="mr-2 h-4 w-4" />
                      Preview
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      View Submissions
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              {getStatusBadge(assessment.status)}
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-lg">{assessment.sections}</div>
                  <div className="text-muted-foreground">Sections</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg">{assessment.questions}</div>
                  <div className="text-muted-foreground">Questions</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg">{assessment.duration}m</div>
                  <div className="text-muted-foreground">Duration</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{assessment.submissions} submissions</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>Modified {new Date(assessment.lastModified).toLocaleDateString()}</span>
                </div>
              </div>
              
              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1">
                  <Eye className="mr-1 h-4 w-4" />
                  Preview
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="mr-1 h-4 w-4" />
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAssessments.length === 0 && (
        <Card className="card-elevated">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No assessments found</h3>
            <p className="text-muted-foreground text-center mb-6">
              {searchTerm || statusFilter !== "all" 
                ? "Try adjusting your search or filters" 
                : "Create your first assessment to get started"}
            </p>
            <Button onClick={() => setIsBuilderOpen(true)} className="btn-primary flex flex-row gap-1">
              <Plus className="mr-2 h-4 w-4" />
              Create Assessment
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
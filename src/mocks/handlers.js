import { http, HttpResponse, delay } from 'msw';
import { db } from '../db.js';

// Helper to add realistic delay and occasional errors
const withDelay = async (fn, errorRate = 0.1) => {
  // Add 200-1200ms delay
  await delay(Math.random() * 1000 + 200);
  
  // Occasionally return 500 error for write operations
  if (Math.random() < errorRate) {
    return HttpResponse.json(
      { error: 'Internal Server Error', message: 'Something went wrong' },
      { status: 500 }
    );
  }
  
  return fn();
};

export const handlers = [
  // Jobs endpoints
  http.get('/api/jobs', async ({ request }) => {
    return withDelay(async () => {
      const url = new URL(request.url);
      const search = url.searchParams.get('search') || '';
      const status = url.searchParams.get('status') || 'all';
      const page = parseInt(url.searchParams.get('page')) || 1;
      const pageSize = parseInt(url.searchParams.get('pageSize')) || 10;
      const sort = url.searchParams.get('sort') || 'order';

      let query = db.jobs.orderBy(sort);
      
      if (status !== 'all') {
        query = query.filter(job => job.status === status);
      }
      
      if (search) {
        query = query.filter(job => 
          job.title.toLowerCase().includes(search.toLowerCase()) ||
          job.department.toLowerCase().includes(search.toLowerCase())
        );
      }

      const jobs = await query.toArray();
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedJobs = jobs.slice(startIndex, endIndex);

      return HttpResponse.json({
        data: paginatedJobs,
        pagination: {
          page,
          pageSize,
          total: jobs.length,
          totalPages: Math.ceil(jobs.length / pageSize)
        }
      });
    }, 0); // No errors for read operations
  }),

  http.post('/api/jobs', async ({ request }) => {
    return withDelay(async () => {
      const jobData = await request.json();
      
      // Validation
      if (!jobData.title) {
        return HttpResponse.json(
          { error: 'Validation Error', message: 'Title is required' },
          { status: 400 }
        );
      }

      // Check slug uniqueness
      const existingJob = await db.jobs.where('slug').equals(jobData.slug).first();
      if (existingJob) {
        return HttpResponse.json(
          { error: 'Validation Error', message: 'Slug must be unique' },
          { status: 400 }
        );
      }

      const maxOrder = await db.jobs.orderBy('order').last();
      const newJob = {
        ...jobData,
        order: (maxOrder?.order || 0) + 1,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const id = await db.jobs.add(newJob);
      const job = await db.jobs.get(id);
      
      return HttpResponse.json(job, { status: 201 });
    });
  }),

  http.patch('/api/jobs/:id', async ({ params, request }) => {
    return withDelay(async () => {
      const jobId = parseInt(params.id);
      const updates = await request.json();

      const updatedCount = await db.jobs.update(jobId, {
        ...updates,
        updatedAt: new Date()
      });

      if (updatedCount === 0) {
        return HttpResponse.json(
          { error: 'Not Found', message: 'Job not found' },
          { status: 404 }
        );
      }

      const job = await db.jobs.get(jobId);
      return HttpResponse.json(job);
    });
  }),

  http.patch('/api/jobs/:id/reorder', async ({ params, request }) => {
    return withDelay(async () => {
      const jobId = parseInt(params.id);
      const { fromOrder, toOrder } = await request.json();

      // Get all jobs to reorder
      const jobs = await db.jobs.orderBy('order').toArray();
      
      // Find the job to move
      const jobIndex = jobs.findIndex(job => job.id === jobId);
      if (jobIndex === -1) {
        return HttpResponse.json(
          { error: 'Not Found', message: 'Job not found' },
          { status: 404 }
        );
      }

      // Reorder logic
      const [movedJob] = jobs.splice(jobIndex, 1);
      const newIndex = toOrder > fromOrder ? toOrder - 1 : toOrder;
      jobs.splice(newIndex, 0, movedJob);

      // Update order for all affected jobs
      const updates = jobs.map((job, index) => ({ 
        key: job.id, 
        changes: { order: index + 1, updatedAt: new Date() }
      }));

      await db.jobs.bulkUpdate(updates);
      
      return HttpResponse.json({ success: true });
    });
  }),

  // Candidates endpoints
  http.get('/api/candidates', async ({ request }) => {
    return withDelay(async () => {
      const url = new URL(request.url);
      const search = url.searchParams.get('search') || '';
      const stage = url.searchParams.get('stage') || 'all';
      const page = parseInt(url.searchParams.get('page')) || 1;
      const pageSize = parseInt(url.searchParams.get('pageSize')) || 50;

      let query = db.candidates.orderBy('createdAt').reverse();
      
      if (stage !== 'all') {
        query = query.filter(candidate => candidate.stage === stage);
      }
      
      if (search) {
        query = query.filter(candidate => 
          candidate.name.toLowerCase().includes(search.toLowerCase()) ||
          candidate.email.toLowerCase().includes(search.toLowerCase()) ||
          candidate.position.toLowerCase().includes(search.toLowerCase())
        );
      }

      const candidates = await query.toArray();
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedCandidates = candidates.slice(startIndex, endIndex);

      return HttpResponse.json({
        data: paginatedCandidates,
        pagination: {
          page,
          pageSize,
          total: candidates.length,
          totalPages: Math.ceil(candidates.length / pageSize)
        }
      });
    }, 0);
  }),

  http.post('/api/candidates', async ({ request }) => {
    return withDelay(async () => {
      const candidateData = await request.json();
      
      if (!candidateData.name || !candidateData.email) {
        return HttpResponse.json(
          { error: 'Validation Error', message: 'Name and email are required' },
          { status: 400 }
        );
      }

      const newCandidate = {
        ...candidateData,
        stage: candidateData.stage || 'applied',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const id = await db.candidates.add(newCandidate);
      const candidate = await db.candidates.get(id);
      
      // Add timeline entry
      await db.candidateTimeline.add({
        candidateId: id,
        action: 'created',
        stage: candidate.stage,
        notes: 'Candidate profile created',
        createdAt: new Date()
      });
      
      return HttpResponse.json(candidate, { status: 201 });
    });
  }),

  http.patch('/api/candidates/:id', async ({ params, request }) => {
    return withDelay(async () => {
      const candidateId = parseInt(params.id);
      const updates = await request.json();

      const candidate = await db.candidates.get(candidateId);
      if (!candidate) {
        return HttpResponse.json(
          { error: 'Not Found', message: 'Candidate not found' },
          { status: 404 }
        );
      }

      // If stage is changing, add timeline entry
      if (updates.stage && updates.stage !== candidate.stage) {
        await db.candidateTimeline.add({
          candidateId,
          action: 'stage_changed',
          stage: updates.stage,
          notes: `Stage changed from ${candidate.stage} to ${updates.stage}`,
          createdAt: new Date()
        });
      }

      await db.candidates.update(candidateId, {
        ...updates,
        updatedAt: new Date()
      });

      const updatedCandidate = await db.candidates.get(candidateId);
      return HttpResponse.json(updatedCandidate);
    });
  }),

  http.get('/api/candidates/:id/timeline', async ({ params }) => {
    return withDelay(async () => {
      const candidateId = parseInt(params.id);
      const timeline = await db.candidateTimeline
        .where('candidateId')
        .equals(candidateId)
        .orderBy('createdAt')
        .reverse()
        .toArray();

      return HttpResponse.json(timeline);
    }, 0);
  }),

  // Assessments endpoints
  http.get('/api/assessments/:jobId', async ({ params }) => {
    return withDelay(async () => {
      const jobId = parseInt(params.jobId);
      const assessment = await db.assessments.where('jobId').equals(jobId).first();
      
      if (!assessment) {
        return HttpResponse.json(null);
      }
      
      return HttpResponse.json(assessment);
    }, 0);
  }),

  http.put('/api/assessments/:jobId', async ({ params, request }) => {
    return withDelay(async () => {
      const jobId = parseInt(params.jobId);
      const assessmentData = await request.json();

      const existing = await db.assessments.where('jobId').equals(jobId).first();
      
      if (existing) {
        await db.assessments.update(existing.id, {
          ...assessmentData,
          updatedAt: new Date()
        });
        const updated = await db.assessments.get(existing.id);
        return HttpResponse.json(updated);
      } else {
        const newAssessment = {
          ...assessmentData,
          jobId,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        const id = await db.assessments.add(newAssessment);
        const assessment = await db.assessments.get(id);
        return HttpResponse.json(assessment, { status: 201 });
      }
    });
  }),

  http.post('/api/assessments/:jobId/submit', async ({ params, request }) => {
    return withDelay(async () => {
      const jobId = parseInt(params.jobId);
      const { candidateId, responses } = await request.json();

      const responseData = {
        candidateId,
        assessmentId: jobId,
        responses,
        createdAt: new Date()
      };

      const id = await db.assessmentResponses.add(responseData);
      const response = await db.assessmentResponses.get(id);
      
      return HttpResponse.json(response, { status: 201 });
    });
  })
];
import Dexie from 'dexie';

export const db = new Dexie('TalentflowDB');

db.version(1).stores({
  jobs: '++id, title, slug, status, tags, order, createdAt, updatedAt',
  candidates: '++id, name, email, stage, jobId, createdAt, updatedAt',
  assessments: '++id, jobId, title, sections, createdAt, updatedAt',
  candidateTimeline: '++id, candidateId, action, stage, notes, createdAt',
  assessmentResponses: '++id, candidateId, assessmentId, responses, createdAt'
});

// Seed initial data
export const seedData = async () => {
  const jobCount = await db.jobs.count();
  if (jobCount > 0) return; // Already seeded

  console.log('Seeding database...');

  // Job statuses and departments
  const departments = ['Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Operations'];
  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
  const locations = ['San Francisco, CA', 'New York, NY', 'Remote', 'Austin, TX', 'Seattle, WA', 'Boston, MA'];
  const techTags = ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'GraphQL'];
  const skills = ['Leadership', 'Analytics', 'Strategy', 'Communication', 'Problem Solving'];

  // Generate 25 jobs
  const jobs = [];
  for (let i = 1; i <= 25; i++) {
    const isActive = Math.random() > 0.3; // 70% active, 30% archived
    const dept = departments[Math.floor(Math.random() * departments.length)];
    const randomTags = [...techTags, ...skills].sort(() => 0.5 - Math.random()).slice(0, 3);
    
    jobs.push({
      title: `${dept === 'Engineering' ? 'Senior ' : ''}${dept === 'Engineering' ? 'Software Engineer' : dept === 'Product' ? 'Product Manager' : dept === 'Design' ? 'UX Designer' : dept === 'Marketing' ? 'Marketing Specialist' : dept === 'Sales' ? 'Sales Representative' : 'Operations Manager'}`,
      slug: `job-${i}`,
      department: dept,
      location: locations[Math.floor(Math.random() * locations.length)],
      type: jobTypes[Math.floor(Math.random() * jobTypes.length)],
      status: isActive ? 'active' : 'archived',
      tags: randomTags,
      order: i,
      applicants: Math.floor(Math.random() * 100) + 10,
      postedDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  await db.jobs.bulkAdd(jobs);

  // Generate 1000 candidates
  const firstNames = ['Sarah', 'Michael', 'Emma', 'James', 'Olivia', 'William', 'Ava', 'Benjamin', 'Sophia', 'Lucas', 'Isabella', 'Henry', 'Mia', 'Alexander', 'Charlotte'];
  const lastNames = ['Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas'];
  const stages = ['applied', 'screen', 'tech', 'offer', 'hired', 'rejected'];
  
  const candidates = [];
  for (let i = 1; i <= 1000; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const jobId = Math.floor(Math.random() * 25) + 1;
    const stage = stages[Math.floor(Math.random() * stages.length)];
    
    candidates.push({
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
      phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
      position: jobs[jobId - 1].title,
      location: locations[Math.floor(Math.random() * locations.length)],
      stage,
      jobId,
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0 to 5.0
      appliedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastActivity: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      experience: `${Math.floor(Math.random() * 10) + 1} years`,
      skills: [...techTags, ...skills].sort(() => 0.5 - Math.random()).slice(0, 4),
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  await db.candidates.bulkAdd(candidates);

  // Generate 3 assessments
  const questionTypes = ['single-choice', 'multi-choice', 'short-text', 'long-text', 'numeric', 'file-upload'];
  const assessments = [];
  
  for (let i = 1; i <= 3; i++) {
    const sections = [];
    for (let j = 1; j <= 3; j++) {
      const questions = [];
      for (let k = 1; k <= 12; k++) {
        const type = questionTypes[Math.floor(Math.random() * questionTypes.length)];
        const question = {
          id: `q${j}_${k}`,
          type,
          title: `Question ${k} - ${type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}`,
          required: Math.random() > 0.3,
          options: ['single-choice', 'multi-choice'].includes(type) ? 
            ['Option A', 'Option B', 'Option C', 'Option D'] : undefined,
          validation: type === 'numeric' ? { min: 0, max: 100 } : 
                     ['short-text', 'long-text'].includes(type) ? { maxLength: type === 'short-text' ? 100 : 500 } : undefined
        };
        questions.push(question);
      }
      
      sections.push({
        id: `section_${j}`,
        title: `Section ${j}`,
        description: `This is section ${j} of the assessment`,
        questions
      });
    }
    
    assessments.push({
      jobId: i,
      title: `${jobs[i - 1].title} Assessment`,
      description: `Technical assessment for ${jobs[i - 1].title} position`,
      sections,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  await db.assessments.bulkAdd(assessments);

  console.log('Database seeded successfully!');
};
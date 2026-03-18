import express from 'express';
import Job from '../models/Job';
import Application from '../models/Application';

const router = express.Router();

// Get all jobs with filtering
router.get('/', async (req, res) => {
  try {
    const { searchQuery, category, level } = req.query;
    let query: any = {};
    
    if (searchQuery) query.title = { $regex: searchQuery, $options: 'i' };
    if (category) query.category = category;
    if (level) query.level = level;

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create Job
router.post('/', async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Apply for a job
router.post('/apply', async (req, res) => {
  try {
    const application = new Application(req.body);
    await application.save();
    res.status(201).json(application);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get User Dashboard (Applications)
router.get('/dashboard/:userId', async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.params.userId }).populate('job');
    res.json(applications);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';

const app = express();
const PORT = process.env.PORT || 3001;
const __dirnameLocal = path.dirname(new URL(import.meta.url).pathname);
const projectRoot = path.resolve(__dirnameLocal, '..');

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Jobs route - serves from existing JSON
app.get('/api/jobs', (_req, res) => {
  try {
    const jobsPath = path.resolve(process.cwd(), 'src', 'assets', 'jobs.json');
    const content = fs.readFileSync(jobsPath, 'utf-8');
    const data = JSON.parse(content);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load jobs' });
  }
});

// Roadmap route - accepts form data, echoes personalized roadmap using template
app.post('/api/roadmap', (req, res) => {
  try {
    const templatePath = path.resolve(process.cwd(), 'src', 'assets', 'roadmapData.json');
    const template = JSON.parse(fs.readFileSync(templatePath, 'utf-8'));
    const { fullName, email, educationLevel, currentCourse, graduationYear, careerGoal } = req.body || {};
    const personalized = {
      ...template,
      user: { fullName, email, educationLevel, currentCourse, graduationYear, careerGoal },
    };
    res.json(personalized);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate roadmap' });
  }
});

// Contact route - stub that pretends to accept a message
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  res.json({ ok: true });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API server listening on http://localhost:${PORT}`);
});




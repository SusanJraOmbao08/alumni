const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const { spawn } = require("child_process");

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// MySQL DB connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'alumni_system'
});

db.connect(err => {
  if (err) return console.error('❌ MySQL Connection Error:', err);
  console.log('✅ MySQL connected...');
});

// LOGIN (with role name)
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.query(
    `SELECT users.*, roles.role_name 
     FROM users 
     JOIN roles ON users.role_id = roles.id 
     WHERE email = ? AND is_archive = 0`,
    [email],
    async (err, results) => {
      if (err) return res.status(500).json({ error: 'Server error' });
      if (results.length === 0) return res.status(401).json({ error: 'Invalid credentials' });

      const user = results[0];
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) return res.status(401).json({ error: 'Invalid password' });

      res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role_id: user.role_id,
        role_name: user.role_name,
        photo: user.photo,
        department_id: user.department_id,
        employee_number: user.employee_number,
        avatar: user.avatar,
        dark_mode: user.dark_mode,
        messenger_color: user.messenger_color,
      });
    }
  );
});

// Predictive Analytics
app.post('/api/predict', (req, res) => {
  const python = spawn('python', ['./analytics/predictiveModel.py']);
  const input = JSON.stringify(req.body);
  let output = '';

  python.stdin.write(input);
  python.stdin.end();

  python.stdout.on('data', data => output += data.toString());
  python.stderr.on('data', data => console.error(`Python error: ${data}`));

  python.on('close', () => {
    try {
      const prediction = JSON.parse(output);
      res.json({ success: true, prediction });
    } catch {
      res.status(500).json({ success: false, error: 'Failed to parse prediction' });
    }
  });
});

// Hashing Debug (optional)
app.post('/api/hash', async (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: 'No password' });
  const hashed = await bcrypt.hash(password, 12);
  res.json({ hashed });
});

// Alumni Profile
app.get('/api/alumni/:userId/profile', (req, res) => {
  const { userId } = req.params;

  db.query('SELECT * FROM alumni WHERE user_id = ?', [userId], (err, results) => {
    if (err) {
      console.error('Profile query error:', err);
      return res.status(500).json({ error: 'Query error' });
    }

    if (!results || results.length === 0) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json(results[0]);
  });
});


app.put('/api/alumni/:userId/profile', (req, res) => {
  const { userId } = req.params;
  const {
    first_name, last_name, middle_name, birthdate,
    sex, contact_number, address
  } = req.body;

  db.query(
    `UPDATE alumni SET first_name = ?, last_name = ?, middle_name = ?, birthdate = ?, 
     sex = ?, contact_number = ?, address = ? WHERE user_id = ?`,
    [first_name, last_name, middle_name, birthdate, sex, contact_number, address, userId],
    (err) => {
      if (err) return res.status(500).json({ error: 'Update error' });
      res.json({ message: 'Profile updated successfully' });
    }
  );
});

// Survey
app.post('/api/survey/:userId', (req, res) => {
  const { userId } = req.params;
  const data = req.body;

  db.query('SELECT id FROM alumni WHERE user_id = ?', [userId], (err, rows) => {
    if (err || rows.length === 0) return res.status(400).json({ error: 'Alumni not found' });

    const alumniId = rows[0].id;
    db.query(
      `INSERT INTO survey (alumni_id, employment_status, job_title, company_name, industry, monthly_income,
        relevance_of_degree, further_study, skills_learned, challenges_faced, feedback)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        alumniId,
        data.employment_status,
        data.job_title,
        data.company_name,
        data.industry,
        data.monthly_income,
        data.relevance_of_degree,
        data.further_study,
        data.skills_learned,
        data.challenges_faced,
        data.feedback
      ],
      (err) => {
        if (err) return res.status(500).json({ error: 'Insert error' });
        res.json({ message: 'Survey submitted' });
      }
    );
  });
});

app.get('/api/survey/:userId/history', (req, res) => {
  const { userId } = req.params;
  db.query(
    `SELECT s.*, a.first_name, a.last_name FROM survey s
     JOIN alumni a ON s.alumni_id = a.id WHERE a.user_id = ? ORDER BY s.created_at DESC`,
    [userId],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Query error' });
      res.json(results);
    }
  );
});

// Job Postings
app.get('/api/jobs', (_, res) => {
  db.query('SELECT * FROM position', (err, results) => {
    if (err) return res.status(500).json({ error: 'Query error' });
    res.json(results);
  });
});

app.post('/api/jobs', (req, res) => {
  const {
    alumni_id, job_title, company_name, industry,
    employment_status, start_date, end_date
  } = req.body;

  db.query(
    `INSERT INTO position (alumni_id, job_title, company_name, industry, employment_status, start_date, end_date)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [alumni_id, job_title, company_name, industry, employment_status, start_date, end_date],
    (err) => {
      if (err) return res.status(500).json({ error: 'Insert error' });
      res.json({ message: 'Job posted successfully' });
    }
  );
});
// GET a single job by ID
app.get('/api/jobs/:id', (req, res) => {
  const jobId = parseInt(req.params.id, 10);
  if (isNaN(jobId)) {
    return res.status(400).json({ error: 'Invalid job ID' });
  }

  const query = `
    SELECT 
      p.id,
      p.job_title,
      p.company_name,
      p.industry,
      p.employment_status,
      p.start_date,
      p.end_date
    FROM position p
    WHERE p.id = ?
  `;

  db.query(query, [jobId], (err, results) => {
    if (err) {
      console.error('Error fetching job by ID:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json(results[0]);
  });
});



// Announcements
app.get('/api/announcements', (_, res) => {
  db.query(
    `SELECT a.*, u.name AS posted_by_name FROM announcements a 
     JOIN users u ON a.posted_by = u.id ORDER BY a.created_at DESC`,
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Query error' });
      res.json(results);
    }
  );
});

// Alumni Association Events
app.get('/api/events', (req, res) => {
  db.query('SELECT * FROM events ORDER BY date DESC', (err, results) => {
    if (err) {
      console.error('Event fetch error:', err);
      return res.status(500).json({ error: 'Query error' });
    }
    res.json(results);
  });
});



app.post('/api/announcements', (req, res) => {
  const { title, content, posted_by } = req.body;
  db.query(
    `INSERT INTO announcements (title, content, posted_by) VALUES (?, ?, ?)`,
    [title, content, posted_by],
    (err) => {
      if (err) return res.status(500).json({ error: 'Insert error' });
      res.json({ message: 'Announcement posted' });
    }
  );
});

// Get single event by ID
app.get('/api/events/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM events WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Query error' });
    if (results.length === 0) return res.status(404).json({ error: 'Event not found' });
    res.json(results[0]);
  });
});
 

// Verification
app.get('/api/unverified-users', (_, res) => {
  db.query('SELECT * FROM users WHERE is_verified = 0 AND is_archive = 0', (err, results) => {
    if (err) return res.status(500).json({ error: 'Query error' });
    res.json(results);
  });
});

app.put('/api/verify-user/:id', (req, res) => {
  const { id } = req.params;
  db.query('UPDATE users SET is_verified = 1 WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Update error' });
    res.json({ message: 'User verified' });
  });
});

// Registrar: View Alumni List
app.get('/api/registrar/alumni-list', (req, res) => {
  db.query(
    `SELECT a.*, u.name AS full_name, u.email 
     FROM alumni a 
     JOIN users u ON a.user_id = u.id 
     WHERE u.is_archive = 0`,
    (err, results) => {
      if (err) {
        console.error('Alumni list query error:', err);
        return res.status(500).json({ error: 'Failed to fetch alumni list' });
      }

      res.json(results);
    }
  );
});


// Dashboard Stats
app.get('/api/alumni/dashboard-stats/:userId', (req, res) => {
  const { userId } = req.params;
  db.query(
    `SELECT s.*, a.first_name, a.last_name FROM survey s 
     JOIN alumni a ON s.alumni_id = a.id WHERE a.user_id = ? ORDER BY s.created_at DESC LIMIT 1`,
    [userId],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Query error' });
      res.json(results[0] || {});
    }
  );
});

// Start Server
app.listen(port, () => {
  console.log(`🚀 Server running on http://192.168.8.42:${port}`);
});


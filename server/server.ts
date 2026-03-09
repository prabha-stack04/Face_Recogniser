import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { User } from './models/User.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || '';
let isDbConnected = false;

if (MONGODB_URI && MONGODB_URI !== 'YOUR_API_KEY') {
  mongoose.connect(MONGODB_URI)
    .then(() => {
      console.log('Connected to MongoDB');
      isDbConnected = true;
    })
    .catch((err) => console.error('MongoDB connection error:', err));
} else {
  console.warn('⚠️ MONGODB_URI is not set. Database features will be mocked for UI demonstration.');
}

// Mock Data for UI demonstration if DB is not connected
let mockUsers: any[] = [];

// --- Routes ---

// 0. Root Health Check
app.get('/', (req, res) => {
  res.json({ 
    status: 'online', 
    message: 'Super Recogniser API is running smoothly.',
    databaseConnected: isDbConnected
  });
});

// 1. Start Test (Returns images)
app.post('/api/start', (req, res) => {
  // Generate deterministic but random-looking faces for the test
  const memorizationIds = Array.from({ length: 8 }, (_, i) => `mem_${i + 1}`);
  const newFaceIds = Array.from({ length: 8 }, (_, i) => `new_${i + 1}`);
  
  const memorizationImages = memorizationIds.map(id => ({
    id,
    url: `https://i.pravatar.cc/300?u=${id}`
  }));

  // Mix seen and new faces for the test phase
  const testImages = [...memorizationIds, ...newFaceIds]
    .sort(() => Math.random() - 0.5)
    .map(id => ({
      id,
      url: `https://i.pravatar.cc/300?u=${id}`
    }));

  res.json({
    memorizationImages,
    testImages,
    sessionId: Date.now().toString() // Simple session ID
  });
});

// 2. Complete Test & Calculate Score
app.post('/api/complete', async (req, res) => {
  const { userProfile, answers, memorizationImages } = req.body;
  
  if (!userProfile || !answers) {
    return res.status(400).json({ error: 'Missing required data' });
  }

  const memorizedIds = memorizationImages.map((img: any) => img.id);
  
  let correctCount = 0;
  let totalReactionTime = 0;

  answers.forEach((ans: any) => {
    const isActuallySeen = memorizedIds.includes(ans.imageId);
    const isCorrect = (ans.answer === 'seen' && isActuallySeen) || (ans.answer === 'new' && !isActuallySeen);
    
    if (isCorrect) correctCount++;
    totalReactionTime += ans.reactionTime;
  });

  const finalAccuracy = Math.round((correctCount / answers.length) * 100);
  const averageReactionTime = Math.round(totalReactionTime / answers.length);
  
  let classification = 'Typical Recogniser';
  if (finalAccuracy >= 90) classification = 'Potential Super Recogniser';
  else if (finalAccuracy >= 75) classification = 'High Recogniser';

  const userData = {
    name: userProfile.name,
    age: userProfile.age,
    country: userProfile.country,
    answers,
    finalAccuracy,
    averageReactionTime,
    classification,
    createdAt: new Date()
  };

  if (isDbConnected) {
    try {
      const newUser = new User(userData);
      await newUser.save();
    } catch (error) {
      console.error('Error saving user:', error);
    }
  } else {
    mockUsers.push(userData);
  }

  res.json({
    finalAccuracy,
    averageReactionTime,
    classification
  });
});

// 3. Leaderboard
app.get('/api/leaderboard', async (req, res) => {
  try {
    let topUsers;
    if (isDbConnected) {
      topUsers = await User.find()
        .sort({ finalAccuracy: -1, averageReactionTime: 1 })
        .limit(20)
        .select('name country finalAccuracy averageReactionTime classification');
    } else {
      topUsers = [...mockUsers]
        .sort((a, b) => b.finalAccuracy - a.finalAccuracy || a.averageReactionTime - b.averageReactionTime)
        .slice(0, 20);
    }
    res.json(topUsers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// 4. Analytics
app.get('/api/analytics', async (req, res) => {
  try {
    let users = isDbConnected ? await User.find() : mockUsers;
    
    // Accuracy Distribution
    const accuracyRanges = { '0-50%': 0, '51-74%': 0, '75-89%': 0, '90-100%': 0 };
    const countryData: Record<string, number> = {};
    
    users.forEach(u => {
      // Accuracy
      if (u.finalAccuracy <= 50) accuracyRanges['0-50%']++;
      else if (u.finalAccuracy <= 74) accuracyRanges['51-74%']++;
      else if (u.finalAccuracy <= 89) accuracyRanges['75-89%']++;
      else accuracyRanges['90-100%']++;

      // Country
      countryData[u.country] = (countryData[u.country] || 0) + 1;
    });

    const accuracyDistribution = Object.entries(accuracyRanges).map(([name, value]) => ({ name, value }));
    const countryDistribution = Object.entries(countryData).map(([name, value]) => ({ name, value }));

    // Avg Reaction Time Trend (mocking a trend over last 10 users for line chart)
    const recentUsers = users.slice(-10).map((u, i) => ({
      name: `User ${i + 1}`,
      time: u.averageReactionTime
    }));

    res.json({
      accuracyDistribution,
      countryDistribution,
      reactionTimeTrend: recentUsers
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

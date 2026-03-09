import { UserProfile, TestAnswer, FaceImage } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Local storage helpers for mock database
const getUsers = () => {
  const users = localStorage.getItem('sr_users');
  return users ? JSON.parse(users) : [];
};

const saveUser = (user: any) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('sr_users', JSON.stringify(users));
};

export const api = {
  startTest: async () => {
    await delay(600); // Simulate network request
    
    // Generate deterministic but random-looking faces using pravatar
    const memorizationIds = Array.from({ length: 8 }, () => `mem_${Math.floor(Math.random() * 10000)}`);
    const newFaceIds = Array.from({ length: 8 }, () => `new_${Math.floor(Math.random() * 10000)}`);
    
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

    return { memorizationImages, testImages };
  },

  completeTest: async (data: { userProfile: UserProfile, answers: TestAnswer[], memorizationImages: FaceImage[] }) => {
    await delay(800);
    const { userProfile, answers, memorizationImages } = data;
    const memorizedIds = memorizationImages.map(img => img.id);
    
    let correctCount = 0;
    let totalReactionTime = 0;

    answers.forEach(ans => {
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
      _id: Date.now().toString(),
      ...userProfile,
      finalAccuracy,
      averageReactionTime,
      classification,
      createdAt: new Date().toISOString()
    };

    saveUser(userData);

    return { finalAccuracy, averageReactionTime, classification };
  },

  getLeaderboard: async () => {
    await delay(500);
    const users = getUsers();
    return users
      .sort((a: any, b: any) => b.finalAccuracy - a.finalAccuracy || a.averageReactionTime - b.averageReactionTime)
      .slice(0, 20);
  },

  getAnalytics: async () => {
    await delay(500);
    const users = getUsers();
    
    // Accuracy Distribution
    const accuracyRanges = { '0-50%': 0, '51-74%': 0, '75-89%': 0, '90-100%': 0 };
    const countryData: Record<string, number> = {};
    
    users.forEach((u: any) => {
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

    // Avg Reaction Time Trend
    const reactionTimeTrend = users.slice(-10).map((u: any, i: number) => ({
      name: `User ${i + 1}`,
      time: u.averageReactionTime
    }));

    // Return empty state if no users yet so charts don't break
    if (users.length === 0) {
      return {
        accuracyDistribution: [{ name: 'No Data', value: 1 }],
        countryDistribution: [{ name: 'No Data', value: 1 }],
        reactionTimeTrend: []
      };
    }

    return { accuracyDistribution, countryDistribution, reactionTimeTrend };
  }
};

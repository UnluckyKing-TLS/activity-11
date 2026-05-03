const express = require('express');
const router = express.Router();

// Sample Quest data - provided for you!
// In a real app, this would come from a database.
const questsData = [
  {
    id: 1,
    title: 'Complete Morning Workout',
    description: 'Do 30 minutes of exercise to start the day strong',
    status: 'pending',
    priority: 'medium',
    category: 'health',
    xp_reward: 50,
    deadline: '2024-01-15T09:00:00Z',
    estimated_time: 30,
    created_at: '2024-01-14T06:00:00Z'
  },
  {
    id: 2,
    title: 'Finish Project Report',
    description: 'Write the final report for the quarterly project review',
    status: 'in_progress',
    priority: 'high',
    category: 'work',
    xp_reward: 100,
    deadline: '2024-01-16T17:00:00Z',
    estimated_time: 120,
    created_at: '2024-01-10T09:00:00Z'
  },
  {
    id: 3,
    title: 'Learn New Recipe',
    description: 'Try cooking a new dish from the cookbook',
    status: 'completed',
    priority: 'low',
    category: 'personal',
    xp_reward: 25,
    deadline: '2024-01-14T19:00:00Z',
    estimated_time: 60,
    created_at: '2024-01-13T10:00:00Z',
    completed_at: '2024-01-14T18:30:00Z'
  },
  {
    id: 4,
    title: 'Call Mom',
    description: 'Weekly check-in call with family',
    status: 'pending',
    priority: 'medium',
    category: 'personal',
    xp_reward: 30,
    deadline: '2024-01-17T20:00:00Z',
    estimated_time: 20,
    created_at: '2024-01-14T08:00:00Z'
  },
  {
    id: 5,
    title: 'Debug Login Issue',
    description: 'Fix the authentication bug reported by users',
    status: 'pending',
    priority: 'critical',
    category: 'work',
    xp_reward: 150,
    deadline: '2024-01-15T12:00:00Z',
    estimated_time: 90,
    created_at: '2024-01-14T14:00:00Z'
  }
];

// ==========================================================
// STEP 2: Build your quest endpoints here!
//
// Follow the activity to create:
//
// 1. GET /api/quests/:id  - Get a specific quest by ID
router.get('/:id', (req, res) => {
  const questId = parseInt(req.params.id);
  const quest = questsData.find(q => q.id === questId);

  if (!quest) {
    return res.status(404).json({ error: 'Quest not found' });
  }

  res.json(quest);
});

// 2. GET /api/quests      - List all quests with filtering
router.get('/', (req, res) => {
  let results = questsData;

  if (req.query.status) {
    results = results.filter(q => q.status === req.query.status);
  }
  if (req.query.category) {
    results = results.filter(q => q.category === req.query.category);
  }
  if (req.query.priority) {
    results = results.filter(q => q.priority === req.query.priority);
  }

  res.json(results);
});

// POST /api/quests - Create a new quest
router.post('/', (req, res) => {
  const { title, description, priority, category, xp_reward, deadline, estimated_time } = req.body;
  
  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required' });
  }

  const newQuest = {
    id: questsData.length ? Math.max(...questsData.map(q => q.id)) + 1 : 1,
    title,
    description,
    status: 'pending',
    priority: priority || 'medium',
    category: category || 'general',
    xp_reward: xp_reward || 50,
    deadline: deadline || new Date(Date.now() + 86400000).toISOString(), // +1 day default
    estimated_time: estimated_time || 30,
    created_at: new Date().toISOString()
  };

  questsData.push(newQuest);
  res.status(201).json(newQuest);
});

// 3. POST /api/quests/:id/complete - Mark a quest as done
router.post('/:id/complete', (req, res) => {
  const questId = parseInt(req.params.id);
  const quest = questsData.find(q => q.id === questId);

  if (!quest) {
    return res.status(404).json({ error: 'Quest not found' });
  }

  if (quest.status === 'completed') {
    return res.status(400).json({ error: 'Quest is already completed' });
  }

  quest.status = 'completed';
  quest.completed_at = new Date().toISOString();

  let xpEarned = quest.xp_reward;
  const isEarly = new Date(quest.completed_at) < new Date(quest.deadline);

  if (isEarly) {
    // Add 20% bonus XP for early completion
    const bonusXp = Math.floor(quest.xp_reward * 0.2);
    xpEarned += bonusXp;
  }

  res.json({
    message: 'Quest completed successfully!',
    quest: quest,
    xp_earned: xpEarned,
    early_bonus_applied: isEarly
  });
});
//
// The quest data above is ready for you to use!
// ==========================================================

module.exports = router;

const express = require('express');
const router = express.Router();

// Sample player data - provided for you!
// In a real app, this would come from a database.
const playersData = {
  'alex': {
    username: 'alex',
    display_name: 'Alex Chen',
    level: 15,
    total_xp: 2450,
    xp_to_next_level: 550,
    current_streak: 7,
    longest_streak: 21,
    join_date: '2024-01-01T00:00:00Z',
    last_active: '2024-01-14T18:30:00Z',
    active_quests: [1, 2, 4, 5],
    completed_quests: [3],
    achievements: ['First Week', 'Early Bird', 'Streak Master'],
    preferences: {
      categories: ['work', 'health'],
      difficulty: 'medium',
      notifications: true
    }
  },
  'jordan': {
    username: 'jordan',
    display_name: 'Jordan Smith',
    level: 8,
    total_xp: 890,
    xp_to_next_level: 110,
    current_streak: 3,
    longest_streak: 12,
    join_date: '2024-01-05T00:00:00Z',
    last_active: '2024-01-14T16:45:00Z',
    active_quests: [2, 4],
    completed_quests: [],
    achievements: ['Getting Started'],
    preferences: {
      categories: ['personal', 'learning'],
      difficulty: 'easy',
      notifications: false
    }
  },
  'sam': {
    username: 'sam',
    display_name: 'Sam Taylor',
    level: 22,
    total_xp: 4200,
    xp_to_next_level: 800,
    current_streak: 14,
    longest_streak: 35,
    join_date: '2023-12-15T00:00:00Z',
    last_active: '2024-01-14T20:15:00Z',
    active_quests: [1, 5],
    completed_quests: [3],
    achievements: ['First Week', 'Early Bird', 'Streak Master', 'Veteran', 'XP Hunter'],
    preferences: {
      categories: ['work', 'health', 'personal'],
      difficulty: 'hard',
      notifications: true
    }
  }
};

// ==========================================================
// STEP 2: Build your player endpoints here!

// Bonus: Add a calculatePlayerStats(player) helper function
function calculatePlayerStats(player) {
  const totalQuests = player.active_quests.length + player.completed_quests.length;
  const completionRate = totalQuests > 0 
    ? Math.round((player.completed_quests.length / totalQuests) * 100) 
    : 0;

  return {
    total_quests: totalQuests,
    completion_rate: completionRate + '%',
    achievements_count: player.achievements.length,
    is_veteran: player.level >= 10
  };
}

// 2. GET /api/players           - List all players
router.get('/', (req, res) => {
  // Convert the playersData object into an array and sort by total_xp descending
  const players = Object.values(playersData).sort((a, b) => b.total_xp - a.total_xp);
  res.json(players);
});

// 1. GET /api/players/:username - Get player profile
router.get('/:username', (req, res) => {
  const username = req.params.username.toLowerCase();
  const player = playersData[username];

  if (!player) {
    return res.status(404).json({ error: 'Player not found' });
  }

  // Include the calculated stats in the response
  const profile = {
    ...player,
    stats: calculatePlayerStats(player)
  };

  res.json(profile);
});

// The player data above is ready for you to use!
// ==========================================================

module.exports = router;

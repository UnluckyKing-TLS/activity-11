const express = require('express');
const router = express.Router();

// Quest categories data - provided for you!
const categories = [
  {
    id: 'work',
    name: 'Work & Career',
    description: 'Professional development and work-related tasks',
    color: '#3B82F6',
    icon: '💼',
    default_xp_multiplier: 1.2,
    common_priorities: ['high', 'critical'],
    suggested_time_blocks: [30, 60, 120],
    popular_tags: ['meetings', 'projects', 'deadlines', 'learning']
  },
  {
    id: 'health',
    name: 'Health & Fitness',
    description: 'Physical and mental wellness activities',
    color: '#10B981',
    icon: '🏃',
    default_xp_multiplier: 1.1,
    common_priorities: ['medium', 'high'],
    suggested_time_blocks: [20, 30, 45, 60],
    popular_tags: ['exercise', 'meditation', 'nutrition', 'sleep']
  },
  {
    id: 'personal',
    name: 'Personal Life',
    description: 'Family, friends, hobbies, and personal growth',
    color: '#8B5CF6',
    icon: '🌟',
    default_xp_multiplier: 1.0,
    common_priorities: ['low', 'medium'],
    suggested_time_blocks: [15, 30, 60],
    popular_tags: ['family', 'friends', 'hobbies', 'self-care']
  },
  {
    id: 'learning',
    name: 'Learning & Skills',
    description: 'Education, skill development, and knowledge acquisition',
    color: '#F59E0B',
    icon: '📚',
    default_xp_multiplier: 1.3,
    common_priorities: ['medium', 'high'],
    suggested_time_blocks: [45, 60, 90],
    popular_tags: ['courses', 'reading', 'practice', 'research']
  },
  {
    id: 'creative',
    name: 'Creative Projects',
    description: 'Art, writing, music, and other creative endeavors',
    color: '#EF4444',
    icon: '🎨',
    default_xp_multiplier: 1.1,
    common_priorities: ['low', 'medium'],
    suggested_time_blocks: [30, 60, 120],
    popular_tags: ['art', 'writing', 'music', 'design']
  }
];

// ==========================================================
// STEP 2: Build your category endpoints here!

// 1. GET /api/categories     - List all categories
router.get('/', (req, res) => {
  res.json(categories);
});

// 2. GET /api/categories/:id - Get category details
router.get('/:id', (req, res) => {
  const categoryId = req.params.id.toLowerCase();
  const category = categories.find(c => c.id === categoryId);

  if (!category) {
    return res.status(404).json({ error: 'Category not found' });
  }

  res.json(category);
});

// The category data above is ready for you to use!
// ==========================================================

module.exports = router;

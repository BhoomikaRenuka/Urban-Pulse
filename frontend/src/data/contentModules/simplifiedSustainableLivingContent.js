/**
 * Simplified content module for the Sustainable Living page
 * Contains only English content
 */

export const sustainableLivingContent = {
  // Page title and description
  pageTitle: 'Sustainable Living Challenges',
  pageDescription: 'Join challenges to reduce your environmental impact and build sustainable habits.',
  
  // Tab labels
  challengesTab: 'Challenges',
  leaderboardTab: 'Leaderboard',
  badgesTab: 'Your Badges',
  
  // Progress card
  yourProgress: 'Your Progress',
  totalPoints: 'Total Points',
  badgesEarned: 'Badges Earned',
  challengesCompleted: 'Challenges Completed',
  currentRank: 'Current Rank',
  
  // Rank levels
  rankLevel1: 'Level 1: Eco Beginner',
  rankLevel2: 'Level 2: Eco Learner',
  rankLevel3: 'Level 3: Eco Enthusiast',
  rankLevel4: 'Level 4: Eco Champion',
  rankLevel5: 'Level 5: Eco Master',
  
  // Challenge categories
  categoryWasteReduction: 'Waste Reduction',
  categoryTransportation: 'Transportation',
  categoryEnergy: 'Energy',
  categoryWater: 'Water',
  categoryFood: 'Food',
  
  // Challenge status
  daysLeft: 'days left',
  participants: 'participants',
  progress: 'Progress',
  
  // Active challenges
  activeChallenges: [
    {
      id: 1,
      title: 'Zero Waste Week',
      description: 'Reduce your household waste to zero for one week by refusing, reducing, reusing, recycling, and composting.',
      category: 'Waste Reduction',
      participants: 245,
      daysLeft: 5,
      points: 100,
      tasks: [
        { id: 1, title: 'Use reusable shopping bags', completed: true },
        { id: 2, title: 'Avoid single-use plastics', completed: true },
        { id: 3, title: 'Compost food scraps', completed: false },
        { id: 4, title: 'Buy package-free products', completed: false },
        { id: 5, title: 'Track and share your waste reduction', completed: false }
      ],
      progress: 40,
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 2,
      title: 'Car-Free Commute',
      description: 'Leave your car at home and use public transport, bike, or walk to work for two weeks.',
      category: 'Transportation',
      participants: 178,
      daysLeft: 10,
      points: 150,
      tasks: [
        { id: 1, title: 'Plan your car-free routes', completed: true },
        { id: 2, title: 'Use public transport for 5 days', completed: false },
        { id: 3, title: 'Bike to work for 3 days', completed: false },
        { id: 4, title: 'Walk to a local destination', completed: false },
        { id: 5, title: 'Share your experience on social media', completed: false }
      ],
      progress: 20,
      image: 'https://images.unsplash.com/photo-1519583272095-6433daf26b6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
    }
  ],
  
  // Buttons and actions
  joinChallenge: 'Join Challenge',
  viewDetails: 'View Details',
  startingSoon: 'Starting Soon',
  viewAll: 'View All',
  activeChallengesTitle: 'Active Challenges',
  upcomingChallengesTitle: 'Upcoming Challenges',
  completedChallengesTitle: 'Completed Challenges',
  noActiveChallenges: 'You have no active challenges. Join one to get started!',
  noCompletedChallenges: 'You haven\'t completed any challenges yet.',
  
  // Leaderboard
  leaderboardTitle: 'Community Leaderboard',
  leaderboardDescription: 'See how you rank against other participants in sustainability challenges.',
  rank: 'Rank',
  user: 'User',
  points: 'Points',
  completedChallenges: 'Completed',
  currentChallenges: 'Current'
};

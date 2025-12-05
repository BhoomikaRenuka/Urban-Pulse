/**
 * Content module for the Sustainable Living page
 * Contains all translatable content for the Sustainable Living feature
 */

export const sustainableLivingContent = {
  // English content
  en: {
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
    
    // Upcoming challenges
    upcomingChallenges: [
      {
        id: 3,
        title: 'Energy Saving Month',
        description: 'Reduce your home energy consumption by 20% through simple changes to your daily habits.',
        category: 'Energy',
        startDate: '2023-05-01',
        points: 200,
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 4,
        title: 'Water Conservation Challenge',
        description: 'Learn and implement water-saving techniques to reduce your water usage by 30%.',
        category: 'Water',
        startDate: '2023-05-15',
        points: 150,
        image: 'https://images.unsplash.com/photo-1527100673774-cce25eafaf7f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
      }
    ],
    
    // Badges
    badges: [
      {
        id: 1,
        title: 'Sustainability Champion',
        description: 'Complete 10 sustainability challenges',
        progress: '7/10 challenges',
        emoji: '🌱'
      },
      {
        id: 2,
        title: 'Water Saver',
        description: 'Complete the Water Conservation Week challenge',
        progress: 'Not started',
        emoji: '💧'
      },
      {
        id: 3,
        title: 'Zero Waste Warrior',
        description: 'Complete the Zero Waste Week challenge',
        progress: 'In progress (40%)',
        emoji: '♻️'
      },
      {
        id: 4,
        title: 'Clean Air Commuter',
        description: 'Complete the Car-Free Commute challenge',
        progress: 'In progress (20%)',
        emoji: '🚲'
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
  },
  
  // Hindi content
  hi: {
    // Page title and description
    pageTitle: 'सतत जीवन चुनौतियां',
    pageDescription: 'अपने पर्यावरणीय प्रभाव को कम करने और टिकाऊ आदतें बनाने के लिए चुनौतियों में शामिल हों।',
    
    // Tab labels
    challengesTab: 'चुनौतियां',
    leaderboardTab: 'लीडरबोर्ड',
    badgesTab: 'आपके बैज',
    
    // Progress card
    yourProgress: 'आपकी प्रगति',
    totalPoints: 'कुल अंक',
    badgesEarned: 'अर्जित बैज',
    challengesCompleted: 'पूरी की गई चुनौतियां',
    currentRank: 'वर्तमान रैंक',
    
    // Rank levels
    rankLevel1: 'स्तर 1: इको बिगिनर',
    rankLevel2: 'स्तर 2: इको लर्नर',
    rankLevel3: 'स्तर 3: इको एंथुसिएस्ट',
    rankLevel4: 'स्तर 4: इको चैंपियन',
    rankLevel5: 'स्तर 5: इको मास्टर',
    
    // Challenge categories
    categoryWasteReduction: 'कचरा कम करना',
    categoryTransportation: 'परिवहन',
    categoryEnergy: 'ऊर्जा',
    categoryWater: 'पानी',
    categoryFood: 'भोजन',
    
    // Challenge status
    daysLeft: 'दिन शेष',
    participants: 'प्रतिभागी',
    progress: 'प्रगति',
    
    // Active challenges
    activeChallenges: [
      {
        id: 1,
        title: 'जीरो वेस्ट वीक',
        description: 'मना करके, कम करके, पुन: उपयोग करके, रीसायकल करके और कंपोस्टिंग करके एक सप्ताह के लिए अपने घरेलू कचरे को शून्य तक कम करें।',
        category: 'कचरा कम करना',
        participants: 245,
        daysLeft: 5,
        points: 100,
        tasks: [
          { id: 1, title: 'पुन: प्रयोज्य शॉपिंग बैग का उपयोग करें', completed: true },
          { id: 2, title: 'एकल उपयोग वाले प्लास्टिक से बचें', completed: true },
          { id: 3, title: 'खाद्य अवशेषों का कंपोस्ट बनाएं', completed: false },
          { id: 4, title: 'पैकेज-मुक्त उत्पाद खरीदें', completed: false },
          { id: 5, title: 'अपने कचरे में कमी को ट्रैक करें और साझा करें', completed: false }
        ],
        progress: 40,
        image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 2,
        title: 'कार-फ्री कम्यूट',
        description: 'अपनी कार को घर पर छोड़ दें और दो सप्ताह के लिए सार्वजनिक परिवहन, बाइक, या पैदल काम पर जाएं।',
        category: 'परिवहन',
        participants: 178,
        daysLeft: 10,
        points: 150,
        tasks: [
          { id: 1, title: 'अपने कार-मुक्त मार्गों की योजना बनाएं', completed: true },
          { id: 2, title: '5 दिनों के लिए सार्वजनिक परिवहन का उपयोग करें', completed: false },
          { id: 3, title: '3 दिनों के लिए बाइक से काम पर जाएं', completed: false },
          { id: 4, title: 'स्थानीय गंतव्य तक पैदल चलें', completed: false },
          { id: 5, title: 'सोशल मीडिया पर अपना अनुभव साझा करें', completed: false }
        ],
        progress: 20,
        image: 'https://images.unsplash.com/photo-1519583272095-6433daf26b6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80'
      }
    ],
    
    // Buttons and actions
    joinChallenge: 'चुनौती में शामिल हों',
    viewDetails: 'विवरण देखें',
    startingSoon: 'जल्द ही शुरू होगा',
    viewAll: 'सभी देखें',
    activeChallengesTitle: 'सक्रिय चुनौतियां',
    upcomingChallengesTitle: 'आगामी चुनौतियां',
    completedChallengesTitle: 'पूरी की गई चुनौतियां',
    noActiveChallenges: 'आपके पास कोई सक्रिय चुनौतियां नहीं हैं। शुरू करने के लिए एक में शामिल हों!',
    noCompletedChallenges: 'आपने अभी तक कोई चुनौती पूरी नहीं की है।',
    
    // Leaderboard
    leaderboardTitle: 'समुदाय लीडरबोर्ड',
    leaderboardDescription: 'देखें कि आप स्थिरता चुनौतियों में अन्य प्रतिभागियों के खिलाफ कैसे रैंक करते हैं।',
    rank: 'रैंक',
    user: 'उपयोगकर्ता',
    points: 'अंक',
    completedChallenges: 'पूर्ण',
    currentChallenges: 'वर्तमान'
  }
};

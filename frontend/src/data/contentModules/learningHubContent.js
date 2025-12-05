/**
 * Content module for the EcoEnergy Hub page
 * Contains all translatable content for the EcoEnergy Hub feature
 */

export const learningHubContent = {
  // English content
  en: {
    // Page title and description
    pageTitle: 'EcoEnergy Hub',
    pageDescription: 'Your one-stop resource for reducing your carbon footprint, saving energy, and making a positive impact on our planet.',

    // Tab labels
    browseCourses: 'Our Features',
    myLearning: 'My Progress',

    // Course categories
    categories: {
      all: 'All Categories',
      sustainability: 'Sustainability',
      wasteManagement: 'Waste Management',
      energy: 'Energy',
      water: 'Water Conservation',
      transportation: 'Transportation',
      food: 'Sustainable Food',
      construction: 'Eco Construction',
      gardening: 'Urban Gardening'
    },

    // Course filters
    filters: {
      title: 'Filters',
      category: 'Category',
      duration: 'Duration',
      level: 'Level',
      apply: 'Apply Filters',
      reset: 'Reset',
      shortCourses: 'Short Courses (< 2 weeks)',
      mediumCourses: 'Medium Courses (2-4 weeks)',
      longCourses: 'Long Courses (> 4 weeks)',
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced'
    },

    // Course details
    courseDetails: {
      instructor: 'Instructor',
      duration: 'Duration',
      lessons: 'Lessons',
      enrolled: 'Enrolled',
      rating: 'Rating',
      weeks: 'weeks',
      enroll: 'Enroll Now',
      continue: 'Continue Learning',
      completed: 'Completed',
      inProgress: 'In Progress',
      notStarted: 'Not Started',
      certificate: 'Get Certificate',
      free: 'Free',
      premium: 'Premium'
    },

    // My learning section
    myLearningSection: {
      inProgress: 'In Progress',
      completed: 'Completed',
      saved: 'Saved for Later',
      certificates: 'My Certificates',
      progress: 'Progress',
      lastAccessed: 'Last Accessed',
      continueButton: 'Continue',
      viewCertificate: 'View Certificate',
      noCoursesInProgress: 'You have no courses in progress.',
      noCoursesCompleted: 'You have not completed any courses yet.',
      noSavedCourses: 'You have no saved courses.',
      noCertificates: 'You have not earned any certificates yet.',
      startLearning: 'Start Learning',
      browseCoursesButton: 'Browse Courses'
    },

    // Course content
    courseContent: {
      overview: 'Overview',
      syllabus: 'Syllabus',
      resources: 'Resources',
      discussions: 'Discussions',
      about: 'About this Course',
      whatYouWillLearn: 'What You Will Learn',
      requirements: 'Requirements',
      keyPoints: 'Key Points',
      additionalResources: 'Additional Resources',
      lessonNotes: 'Lesson Notes',
      furtherReading: 'Further Reading',
      quiz: 'Quiz',
      assignment: 'Assignment',
      video: 'Video',
      reading: 'Reading',
      module: 'Module',
      lesson: 'Lesson'
    },

    // Features
    courses: [
      {
        id: 1,
        title: 'Carbon Reduction Plan',
        category: 'sustainability',
        description: 'Get a personalized plan to reduce your carbon footprint based on your lifestyle and habits.',
        instructor: 'Dr. Emily Green',
        duration: '15 min',
        lessons: 1,
        enrolled: 245,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
        path: '/carbon-reduction'
      },
      {
        id: 2,
        title: 'Eco-Friendly Tips',
        category: 'energy',
        description: 'Discover practical tips for heating and cooling your home in an energy-efficient way.',
        instructor: 'Mark Johnson',
        duration: '10 min',
        lessons: 1,
        enrolled: 189,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1516211697506-8360dbcfe9a4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
        path: '/eco-tips'
      },
      {
        id: 3,
        title: 'Energy Quiz',
        category: 'education',
        description: 'Test your knowledge about clean energy and learn interesting facts along the way.',
        instructor: 'Sarah Chen',
        duration: '20 min',
        lessons: 1,
        enrolled: 312,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
        path: '/energy-quiz'
      }
    ],

    // Search and sorting
    search: {
      placeholder: 'Search for courses...',
      noResults: 'No courses found matching your search.',
      sortBy: 'Sort by',
      popular: 'Most Popular',
      newest: 'Newest',
      highestRated: 'Highest Rated',
      searchResults: 'Search Results for',
      showingResults: 'Showing {count} results'
    }
  },

  // Hindi content
  hi: {
    // Page title and description
    pageTitle: 'इको एनर्जी हब',
    pageDescription: 'अपने कार्बन फुटप्रिंट को कम करने, ऊर्जा बचाने और हमारे ग्रह पर सकारात्मक प्रभाव डालने के लिए आपका वन-स्टॉप संसाधन।',

    // Tab labels
    browseCourses: 'हमारी विशेषताएँ',
    myLearning: 'मेरी प्रगति',

    // Course categories
    categories: {
      all: 'सभी श्रेणियां',
      sustainability: 'स्थिरता',
      wasteManagement: 'अपशिष्ट प्रबंधन',
      energy: 'ऊर्जा',
      water: 'जल संरक्षण',
      transportation: 'परिवहन',
      food: 'सतत खाद्य',
      construction: 'इको निर्माण',
      gardening: 'शहरी बागवानी'
    },

    // Course filters
    filters: {
      title: 'फिल्टर',
      category: 'श्रेणी',
      duration: 'अवधि',
      level: 'स्तर',
      apply: 'फिल्टर लागू करें',
      reset: 'रीसेट',
      shortCourses: 'छोटे पाठ्यक्रम (< 2 सप्ताह)',
      mediumCourses: 'मध्यम पाठ्यक्रम (2-4 सप्ताह)',
      longCourses: 'लंबे पाठ्यक्रम (> 4 सप्ताह)',
      beginner: 'शुरुआती',
      intermediate: 'मध्यवर्ती',
      advanced: 'उन्नत'
    },

    // Course details
    courseDetails: {
      instructor: 'प्रशिक्षक',
      duration: 'अवधि',
      lessons: 'पाठ',
      enrolled: 'नामांकित',
      rating: 'रेटिंग',
      weeks: 'सप्ताह',
      enroll: 'अभी नामांकन करें',
      continue: 'सीखना जारी रखें',
      completed: 'पूर्ण',
      inProgress: 'प्रगति पर',
      notStarted: 'शुरू नहीं किया',
      certificate: 'प्रमाणपत्र प्राप्त करें',
      free: 'मुफ्त',
      premium: 'प्रीमियम'
    },

    // My learning section
    myLearningSection: {
      inProgress: 'प्रगति पर',
      completed: 'पूर्ण',
      saved: 'बाद के लिए सहेजा गया',
      certificates: 'मेरे प्रमाणपत्र',
      progress: 'प्रगति',
      lastAccessed: 'अंतिम बार एक्सेस किया गया',
      continueButton: 'जारी रखें',
      viewCertificate: 'प्रमाणपत्र देखें',
      noCoursesInProgress: 'आपके पास प्रगति पर कोई पाठ्यक्रम नहीं है।',
      noCoursesCompleted: 'आपने अभी तक कोई पाठ्यक्रम पूरा नहीं किया है।',
      noSavedCourses: 'आपके पास कोई सहेजे गए पाठ्यक्रम नहीं हैं।',
      noCertificates: 'आपने अभी तक कोई प्रमाणपत्र अर्जित नहीं किया है।',
      startLearning: 'सीखना शुरू करें',
      browseCoursesButton: 'पाठ्यक्रम ब्राउज़ करें'
    },

    // Course content
    courseContent: {
      overview: 'अवलोकन',
      syllabus: 'पाठ्यक्रम',
      resources: 'संसाधन',
      discussions: 'चर्चाएँ',
      about: 'इस पाठ्यक्रम के बारे में',
      whatYouWillLearn: 'आप क्या सीखेंगे',
      requirements: 'आवश्यकताएँ',
      keyPoints: 'मुख्य बिंदु',
      additionalResources: 'अतिरिक्त संसाधन',
      lessonNotes: 'पाठ नोट्स',
      furtherReading: 'आगे पढ़ने के लिए',
      quiz: 'क्विज',
      assignment: 'असाइनमेंट',
      video: 'वीडियो',
      reading: 'पठन',
      module: 'मॉड्यूल',
      lesson: 'पाठ'
    },

    // Features
    courses: [
      {
        id: 1,
        title: 'कार्बन कटौती योजना',
        category: 'sustainability',
        description: 'अपनी जीवनशैली और आदतों के आधार पर अपने कार्बन फुटप्रिंट को कम करने के लिए एक व्यक्तिगत योजना प्राप्त करें।',
        instructor: 'डॉ. एमिली ग्रीन',
        duration: '15 मिनट',
        lessons: 1,
        enrolled: 245,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
        path: '/carbon-reduction'
      },
      {
        id: 2,
        title: 'इको-फ्रेंडली टिप्स',
        category: 'energy',
        description: 'अपने घर को ऊर्जा-कुशल तरीके से गर्म और ठंडा करने के लिए व्यावहारिक युक्तियां खोजें।',
        instructor: 'मार्क जॉनसन',
        duration: '10 मिनट',
        lessons: 1,
        enrolled: 189,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1516211697506-8360dbcfe9a4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
        path: '/eco-tips'
      },
      {
        id: 3,
        title: 'ऊर्जा क्विज',
        category: 'education',
        description: 'स्वच्छ ऊर्जा के बारे में अपने ज्ञान का परीक्षण करें और रास्ते में दिलचस्प तथ्य सीखें।',
        instructor: 'सारा चेन',
        duration: '20 मिनट',
        lessons: 1,
        enrolled: 312,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80',
        path: '/energy-quiz'
      }
    ],

    // Search and sorting
    search: {
      placeholder: 'पाठ्यक्रम खोजें...',
      noResults: 'आपकी खोज से मेल खाने वाले कोई पाठ्यक्रम नहीं मिले।',
      sortBy: 'इसके अनुसार क्रमबद्ध करें',
      popular: 'सबसे लोकप्रिय',
      newest: 'नवीनतम',
      highestRated: 'उच्चतम रेटेड',
      searchResults: 'के लिए खोज परिणाम',
      showingResults: '{count} परिणाम दिखा रहे हैं'
    }
  }
};

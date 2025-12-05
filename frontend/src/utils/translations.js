/**
 * Translations for the Urban Pulse application
 * Supports: English, Hindi, Kannada, Tamil, Telugu, Malayalam
 */

export const translations = {
  // English translations
  en: {
    // Common UI elements
    appName: 'Urban Pulse',
    home: 'Home',
    services: 'Services',
    login: 'Login',
    logout: 'Logout',
    register: 'Register',
    profile: 'Profile',
    dashboard: 'Dashboard',
    adminDashboard: 'Admin Dashboard',
    volunteerDashboard: 'Volunteer Dashboard',
    joinUs: 'Join Us',

    // Navigation
    issueReporting: 'Issue Reporting',
    issuesMap: 'Issues Map',
    transportFeedback: 'Transport Feedback',
    challengeCalendars: 'Challenge Calendars',
    publicServices: 'Public Services',
    resourceSharing: 'Resource Sharing',
    carbonFootprint: 'Carbon Footprint',
    learningHub: 'EcoEnergy Hub',

    // Auth related
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot Password?',
    resetPassword: 'Reset Password',
    name: 'Name',
    createAccount: 'Create an Account',
    alreadyHaveAccount: 'Already have an account?',
    signIn: 'Sign in',
    createAccountButton: 'Create Account',
    creatingAccount: 'Creating Account...',
    loginToUrbanPulse: 'Log In to Urban Pulse',
    loginSuccessful: 'Login successful! Redirecting...',
    loginFailed: 'Failed to sign in. Please check your credentials.',
    emailRequired: 'Email is required',
    passwordRequired: 'Password is required',
    nameRequired: 'Name is required',
    passwordsDoNotMatch: 'Passwords do not match',
    passwordMinLength: 'Password must be at least 6 characters',
    registerAsVolunteer: 'Register as a Volunteer',
    volunteerDescription: 'As a volunteer, you\'ll be able to take up reported issues and help resolve them.',
    userLogin: 'User Login',
    volunteerLogin: 'Volunteer Login',
    adminLogin: 'Admin Login',
    demoLogin: 'Demo Login',

    // Form actions
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    update: 'Update',
    delete: 'Delete',
    search: 'Search',
    filter: 'Filter',
    explore: 'Explore',

    // Statuses
    loading: 'Loading...',
    success: 'Success',
    error: 'Error',

    // Profile page
    language: 'Language',
    theme: 'Theme',
    notifications: 'Notifications',
    preferences: 'Preferences',
    fullName: 'Full Name',
    emailCannotBeChanged: 'Email cannot be changed.',
    saveChanges: 'Save Changes',
    saving: 'Saving...',
    savePreferences: 'Save Preferences',
    profileInformation: 'Profile Information',
    changePassword: 'Change Password',
    newPassword: 'New Password',
    confirmNewPassword: 'Confirm New Password',
    changing: 'Changing...',
    myActivity: 'My Activity',

    // Resource sharing
    category: 'Category',
    location: 'Location',
    available: 'Available',
    nearMe: 'Near Me',
    resourceSharingPlatform: 'Resource Sharing Platform',
    resourceSharingDescription: 'Share unused resources with neighbors - tools, equipment, books, and more.',
    browseItems: 'Browse Items',
    myItems: 'My Items',
    addNewItem: 'Add New Item',
    itemTitle: 'Item Title',
    itemDescription: 'Item Description',
    itemCategory: 'Item Category',
    itemLocation: 'Item Location',

    // Issue reporting
    reportIssue: 'Report Issue',
    issueTitle: 'Issue Title',
    issueDescription: 'Issue Description',
    issueCategory: 'Issue Category',
    issueLocation: 'Issue Location',
    issueStatus: 'Issue Status',
    issueReportingDescription: 'Report potholes, streetlights, trash issues and more with simple forms and photos.',

    // Feedback
    feedbackTitle: 'Feedback Title',
    feedbackDescription: 'Feedback Description',
    feedbackCategory: 'Feedback Category',
    transportFeedbackDescription: 'Suggest improvements to bus routes, schedules, and services through votes and comments.',

    // Home page
    sustainableUrbanLiving: 'Sustainable Urban Living',
    ecoFriendlySmartLiving: 'Eco-Friendly Smart Living',
    homePageDescription: 'Empowering citizens to create greener, more sustainable urban communities through collaboration, innovation, and environmental consciousness.',
    joinTheMovement: 'Join the Movement',
    exploreResources: 'Explore Resources',
    carbonNeutral: 'Carbon Neutral',
    waterConservation: 'Water Conservation',
    zeroWaste: 'Zero Waste',
    sustainabilityInAction: 'Sustainability in Action',
    askAboutSustainability: 'Ask about Sustainability',
    co2EmissionsSaved: 'CO₂ Emissions Saved',
    usersCount: 'Users Making a Difference',
    projectsCount: 'Projects',
    sustainableSolutions: 'Sustainable Solutions',
    viewAll: 'View all',
    joinSustainabilityMovement: 'Join Our Sustainability Movement',
    sustainabilityMovementDescription: 'Be part of the change to make our city greener, cleaner, and more sustainable for future generations.',
    signUpNow: 'Sign Up Now',
    learnMore: 'Learn More',

    // Learning Hub
    urbanLearningHub: 'EcoEnergy Hub',
    learningHubDescription: 'Access courses on sustainable living, waste management, eco-friendly construction, and more.',
    browseCourses: 'Browse Courses',
    myLearning: 'My Learning',

    // Carbon Footprint
    carbonFootprintTitle: 'Carbon Footprint',
    carbonFootprintDescription: 'Track your daily activities and calculate your carbon footprint to reduce your environmental impact.',

    // Test page
    testPageTitle: 'Test Page',
    testPageDescription: 'This is a simple test page to verify that routing is working correctly.',
    routingWorking: 'If you can see this page, then the routing system is functioning properly.',

    // Features
    urbanIssueReporting: 'Urban Issue Reporting',
    publicTransportFeedback: 'Public Transport Feedback',
    challengeCalendarsTitle: 'Challenge Calendars',
    challengeCalendarsDescription: 'Complete weekly sustainability and health challenges to earn badges and track your progress.',
    publicServiceReviews: 'Public Service Reviews',
    publicServiceReviewsDescription: 'Rate and review public services like garbage collection, water supply, and more.',
    resourceSharingPlatformTitle: 'Resource Sharing Platform',
    resourceSharingPlatformDescription: 'Share unused resources with neighbors - tools, parking spaces, garden produce, and more.',
    carbonFootprintFeature: 'Carbon Footprint',
    carbonFootprintFeatureDescription: 'Track your daily activities and calculate your carbon footprint to reduce your environmental impact.',
    urbanLearningHubFeature: 'EcoEnergy Hub',
    urbanLearningHubFeatureDescription: 'Access courses on sustainable living, waste management, and eco-friendly practices.',
    reuseIdeas: 'Reuse Ideas',
    reuseIdeasDescription: 'Get innovative ideas for reusing waste materials and reduce your environmental impact.',

    // Categories
    community: 'Community',
    mobility: 'Mobility',
    lifestyle: 'Lifestyle',
    services: 'Services',
    sharing: 'Sharing',
    climate: 'Climate',
    education: 'Education',
    innovation: 'Innovation',

    // Password strength
    passwordStrength: 'Password Strength',
    strongPassword: 'Strong password',
    passwordLengthFeedback: 'Password should be at least 8 characters',
    passwordUppercaseFeedback: 'Add uppercase letters',
    passwordLowercaseFeedback: 'Add lowercase letters',
    passwordSpecialCharFeedback: 'Add numbers or special characters',
    passwordsMatch: 'Passwords match',
  },

  // Hindi translations
  hi: {
    // Common UI elements
    appName: 'अर्बन पल्स',
    home: 'होम',
    services: 'सेवाएं',
    login: 'लॉगिन',
    logout: 'लॉगआउट',
    register: 'रजिस्टर',
    profile: 'प्रोफाइल',
    dashboard: 'डैशबोर्ड',
    adminDashboard: 'एडमिन डैशबोर्ड',
    volunteerDashboard: 'स्वयंसेवक डैशबोर्ड',
    joinUs: 'हमसे जुड़ें',

    // Navigation
    issueReporting: 'समस्या रिपोर्टिंग',
    issuesMap: 'समस्या मानचित्र',
    transportFeedback: 'परिवहन प्रतिक्रिया',
    challengeCalendars: 'चुनौती कैलेंडर',
    publicServices: 'सार्वजनिक सेवाएं',
    resourceSharing: 'संसाधन साझाकरण',
    carbonFootprint: 'कार्बन फुटप्रिंट',
    learningHub: 'इको एनर्जी हब',

    // Auth related
    email: 'ईमेल',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    forgotPassword: 'पासवर्ड भूल गए?',
    resetPassword: 'पासवर्ड रीसेट करें',
    name: 'नाम',
    createAccount: 'खाता बनाएं',
    alreadyHaveAccount: 'पहले से ही खाता है?',
    signIn: 'साइन इन करें',
    createAccountButton: 'खाता बनाएं',
    creatingAccount: 'खाता बन रहा है...',
    loginToUrbanPulse: 'अर्बन पल्स में लॉगिन करें',
    loginSuccessful: 'लॉगिन सफल! रीडायरेक्ट हो रहा है...',
    loginFailed: 'लॉगिन विफल। कृपया अपने क्रेडेंशियल्स की जांच करें।',
    emailRequired: 'ईमेल आवश्यक है',
    passwordRequired: 'पासवर्ड आवश्यक है',
    nameRequired: 'नाम आवश्यक है',
    passwordsDoNotMatch: 'पासवर्ड मेल नहीं खाते',
    passwordMinLength: 'पासवर्ड कम से कम 6 अक्षर का होना चाहिए',
    registerAsVolunteer: 'स्वयंसेवक के रूप में रजिस्टर करें',
    volunteerDescription: 'एक स्वयंसेवक के रूप में, आप रिपोर्ट की गई समस्याओं को हल करने में मदद कर सकेंगे।',
    userLogin: 'उपयोगकर्ता लॉगिन',
    volunteerLogin: 'स्वयंसेवक लॉगिन',
    adminLogin: 'एडमिन लॉगिन',
    demoLogin: 'डेमो लॉगिन',

    // Form actions
    submit: 'सबमिट',
    cancel: 'रद्द करें',
    save: 'सेव करें',
    update: 'अपडेट',
    delete: 'डिलीट',
    search: 'खोज',
    filter: 'फिल्टर',
    explore: 'एक्सप्लोर',

    // Statuses
    loading: 'लोड हो रहा है...',
    success: 'सफलता',
    error: 'त्रुटि',

    // Profile page
    language: 'भाषा',
    theme: 'थीम',
    notifications: 'नोटिफिकेशन',
    preferences: 'प्राथमिकताएं',
    fullName: 'पूरा नाम',
    emailCannotBeChanged: 'ईमेल बदला नहीं जा सकता।',
    saveChanges: 'परिवर्तन सहेजें',
    saving: 'सहेज रहा है...',
    savePreferences: 'प्राथमिकताएं सहेजें',
    profileInformation: 'प्रोफ़ाइल जानकारी',
    changePassword: 'पासवर्ड बदलें',
    newPassword: 'नया पासवर्ड',
    confirmNewPassword: 'नए पासवर्ड की पुष्टि करें',
    changing: 'बदल रहा है...',
    myActivity: 'मेरी गतिविधि',

    // Resource sharing
    category: 'श्रेणी',
    location: 'स्थान',
    available: 'उपलब्ध',
    nearMe: 'मेरे पास',
    resourceSharingPlatform: 'संसाधन साझाकरण प्लेटफॉर्म',
    resourceSharingDescription: 'पड़ोसियों के साथ अप्रयुक्त संसाधन साझा करें - उपकरण, उपकरण, किताबें, और अधिक।',
    browseItems: 'आइटम ब्राउज़ करें',
    myItems: 'मेरे आइटम',
    addNewItem: 'नया आइटम जोड़ें',
    itemTitle: 'आइटम शीर्षक',
    itemDescription: 'आइटम विवरण',
    itemCategory: 'आइटम श्रेणी',
    itemLocation: 'आइटम स्थान',

    // Issue reporting
    reportIssue: 'समस्या रिपोर्ट करें',
    issueTitle: 'समस्या का शीर्षक',
    issueDescription: 'समस्या का विवरण',
    issueCategory: 'समस्या की श्रेणी',
    issueLocation: 'समस्या का स्थान',
    issueStatus: 'समस्या की स्थिति',
    issueReportingDescription: 'गड्ढे, स्ट्रीटलाइट्स, कचरे की समस्याओं और अधिक को सरल फॉर्म और फोटो के साथ रिपोर्ट करें।',

    // Feedback
    feedbackTitle: 'प्रतिक्रिया शीर्षक',
    feedbackDescription: 'प्रतिक्रिया विवरण',
    feedbackCategory: 'प्रतिक्रिया श्रेणी',
    transportFeedbackDescription: 'वोट और टिप्पणियों के माध्यम से बस मार्गों, शेड्यूल और सेवाओं में सुधार का सुझाव दें।',

    // Home page
    sustainableUrbanLiving: 'सतत शहरी जीवन',
    ecoFriendlySmartLiving: 'पर्यावरण अनुकूल स्मार्ट लिविंग',
    homePageDescription: 'सहयोग, नवाचार और पर्यावरण चेतना के माध्यम से नागरिकों को हरित, अधिक टिकाऊ शहरी समुदाय बनाने के लिए सशक्त बनाना।',
    joinTheMovement: 'आंदोलन में शामिल हों',
    exploreResources: 'संसाधन एक्सप्लोर करें',
    carbonNeutral: 'कार्बन न्यूट्रल',
    waterConservation: 'जल संरक्षण',
    zeroWaste: 'शून्य अपशिष्ट',
    sustainabilityInAction: 'कार्रवाई में स्थिरता',
    askAboutSustainability: 'स्थिरता के बारे में पूछें',
    co2EmissionsSaved: 'CO₂ उत्सर्जन बचाया',
    usersCount: 'अंतर बनाने वाले उपयोगकर्ता',
    projectsCount: 'परियोजनाएँ',
    sustainableSolutions: 'टिकाऊ समाधान',
    viewAll: 'सभी देखें',
    joinSustainabilityMovement: 'हमारे स्थिरता आंदोलन में शामिल हों',
    sustainabilityMovementDescription: 'भविष्य की पीढ़ियों के लिए हमारे शहर को हरा, स्वच्छ और अधिक टिकाऊ बनाने के लिए परिवर्तन का हिस्सा बनें।',
    signUpNow: 'अभी साइन अप करें',
    learnMore: 'और जानें',

    // Learning Hub
    urbanLearningHub: 'इको एनर्जी हब',
    learningHubDescription: 'सतत जीवन, अपशिष्ट प्रबंधन, पर्यावरण अनुकूल निर्माण, और अधिक पर पाठ्यक्रम तक पहुंचें।',
    browseCourses: 'पाठ्यक्रम ब्राउज़ करें',
    myLearning: 'मेरा सीखना',

    // Carbon Footprint
    carbonFootprintTitle: 'कार्बन फुटप्रिंट',
    carbonFootprintDescription: 'अपने पर्यावरणीय प्रभाव को कम करने के लिए अपनी दैनिक गतिविधियों को ट्रैक करें और अपने कार्बन फुटप्रिंट की गणना करें।',

    // Test page
    testPageTitle: 'टेस्ट पेज',
    testPageDescription: 'यह एक सरल टेस्ट पेज है जो यह सत्यापित करता है कि राउटिंग सही ढंग से काम कर रही है।',
    routingWorking: 'यदि आप इस पेज को देख सकते हैं, तो राउटिंग सिस्टम ठीक से काम कर रहा है।',

    // Features
    urbanIssueReporting: 'शहरी समस्या रिपोर्टिंग',
    publicTransportFeedback: 'सार्वजनिक परिवहन प्रतिक्रिया',
    challengeCalendarsTitle: 'चुनौती कैलेंडर',
    challengeCalendarsDescription: 'साप्ताहिक स्थिरता और स्वास्थ्य चुनौतियों को पूरा करके बैज अर्जित करें और अपनी प्रगति को ट्रैक करें।',
    publicServiceReviews: 'सार्वजनिक सेवा समीक्षाएँ',
    publicServiceReviewsDescription: 'कचरा संग्रह, जल आपूर्ति और अधिक जैसी सार्वजनिक सेवाओं को रेट और समीक्षा करें।',
    resourceSharingPlatformTitle: 'संसाधन साझाकरण प्लेटफॉर्म',
    resourceSharingPlatformDescription: 'पड़ोसियों के साथ अप्रयुक्त संसाधन साझा करें - उपकरण, पार्किंग स्थान, बगीचे की उपज, और अधिक।',
    carbonFootprintFeature: 'कार्बन फुटप्रिंट',
    carbonFootprintFeatureDescription: 'अपने पर्यावरणीय प्रभाव को कम करने के लिए अपनी दैनिक गतिविधियों को ट्रैक करें और अपने कार्बन फुटप्रिंट की गणना करें।',
    urbanLearningHubFeature: 'इको एनर्जी हब',
    urbanLearningHubFeatureDescription: 'सतत जीवन, अपशिष्ट प्रबंधन और पर्यावरण अनुकूल प्रथाओं पर पाठ्यक्रम तक पहुंचें।',
    reuseIdeas: 'पुन: उपयोग विचार',
    reuseIdeasDescription: 'अपशिष्ट सामग्री के पुन: उपयोग के लिए नवीन विचार प्राप्त करें और अपने पर्यावरणीय प्रभाव को कम करें।',

    // Categories
    community: 'समुदाय',
    mobility: 'गतिशीलता',
    lifestyle: 'जीवनशैली',
    services: 'सेवाएं',
    sharing: 'साझाकरण',
    climate: 'जलवायु',
    education: 'शिक्षा',
    innovation: 'नवाचार',

    // Password strength
    passwordStrength: 'पासवर्ड की ताकत',
    strongPassword: 'मजबूत पासवर्ड',
    passwordLengthFeedback: 'पासवर्ड कम से कम 8 अक्षर का होना चाहिए',
    passwordUppercaseFeedback: 'अपरकेस अक्षर जोड़ें',
    passwordLowercaseFeedback: 'लोअरकेस अक्षर जोड़ें',
    passwordSpecialCharFeedback: 'संख्या या विशेष वर्ण जोड़ें',
  },

  // Kannada translations
  kn: {
    // Common UI elements
    appName: 'ಅರ್ಬನ್ ಪಲ್ಸ್',
    home: 'ಮುಖಪುಟ',
    services: 'ಸೇವೆಗಳು',
    login: 'ಲಾಗಿನ್',
    logout: 'ಲಾಗ್ಔಟ್',
    register: 'ನೋಂದಣಿ',
    profile: 'ಪ್ರೊಫೈಲ್',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    adminDashboard: 'ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    volunteerDashboard: 'ಸ್ವಯಂಸೇವಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    joinUs: 'ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ',

    // Navigation
    issueReporting: 'ಸಮಸ್ಯೆ ವರದಿ',
    issuesMap: 'ಸಮಸ್ಯೆಗಳ ನಕ್ಷೆ',
    transportFeedback: 'ಸಾರಿಗೆ ಪ್ರತಿಕ್ರಿಯೆ',
    challengeCalendars: 'ಸವಾಲು ಕ್ಯಾಲೆಂಡರ್‌ಗಳು',
    publicServices: 'ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು',
    resourceSharing: 'ಸಂಪನ್ಮೂಲ ಹಂಚಿಕೆ',
    carbonFootprint: 'ಕಾರ್ಬನ್ ಹೆಜ್ಜೆಗುರುತು',
    learningHub: 'ಎಕೋಎನರ್ಜಿ ಹಬ್',

    // Auth related
    email: 'ಇಮೇಲ್',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    confirmPassword: 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ',
    forgotPassword: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?',
    resetPassword: 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ',
    name: 'ಹೆಸರು',

    // Form actions
    submit: 'ಸಲ್ಲಿಸು',
    cancel: 'ರದ್ದುಮಾಡು',
    save: 'ಉಳಿಸು',
    update: 'ನವೀಕರಿಸು',
    delete: 'ಅಳಿಸು',
    search: 'ಹುಡುಕು',
    filter: 'ಫಿಲ್ಟರ್',

    // Statuses
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    success: 'ಯಶಸ್ಸು',
    error: 'ದೋಷ',

    // Profile page
    language: 'ಭಾಷೆ',
    theme: 'ಥೀಮ್',
    notifications: 'ಅಧಿಸೂಚನೆಗಳು',
    preferences: 'ಆದ್ಯತೆಗಳು',

    // Resource sharing
    category: 'ವರ್ಗ',
    location: 'ಸ್ಥಳ',
    available: 'ಲಭ್ಯವಿದೆ',
    nearMe: 'ನನ್ನ ಹತ್ತಿರ',

    // Issue reporting
    reportIssue: 'ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ',
    issueTitle: 'ಸಮಸ್ಯೆಯ ಶೀರ್ಷಿಕೆ',
    issueDescription: 'ಸಮಸ್ಯೆಯ ವಿವರಣೆ',
    issueCategory: 'ಸಮಸ್ಯೆಯ ವರ್ಗ',
    issueLocation: 'ಸಮಸ್ಯೆಯ ಸ್ಥಳ',
    issueStatus: 'ಸಮಸ್ಯೆಯ ಸ್ಥಿತಿ',

    // Feedback
    feedbackTitle: 'ಪ್ರತಿಕ್ರಿಯೆ ಶೀರ್ಷಿಕೆ',
    feedbackDescription: 'ಪ್ರತಿಕ್ರಿಯೆ ವಿವರಣೆ',
    feedbackCategory: 'ಪ್ರತಿಕ್ರಿಯೆ ವರ್ಗ',
  },

  // Tamil translations
  ta: {
    // Common UI elements
    appName: 'அர்பன் பல்ஸ்',
    home: 'முகப்பு',
    services: 'சேவைகள்',
    login: 'உள்நுழைய',
    logout: 'வெளியேறு',
    register: 'பதிவு செய்ய',
    profile: 'சுயவிவரம்',
    dashboard: 'டாஷ்போர்டு',
    adminDashboard: 'நிர்வாக டாஷ்போர்டு',
    volunteerDashboard: 'தன்னார்வலர் டாஷ்போர்டு',
    joinUs: 'எங்களுடன் இணையுங்கள்',

    // Navigation
    issueReporting: 'பிரச்சனை அறிக்கை',
    issuesMap: 'பிரச்சனைகள் வரைபடம்',
    transportFeedback: 'போக்குவரத்து கருத்து',
    challengeCalendars: 'சவால் காலண்டர்கள்',
    publicServices: 'பொது சேவைகள்',
    resourceSharing: 'வள பகிர்வு',
    carbonFootprint: 'கார்பன் தடம்',
    learningHub: 'எகோஎனர்ஜி மையம்',

    // Auth related
    email: 'மின்னஞ்சல்',
    password: 'கடவுச்சொல்',
    confirmPassword: 'கடவுச்சொல்லை உறுதிப்படுத்தவும்',
    forgotPassword: 'கடவுச்சொல் மறந்துவிட்டதா?',
    resetPassword: 'கடவுச்சொல்லை மீட்டமைக்க',
    name: 'பெயர்',

    // Form actions
    submit: 'சமர்ப்பிக்க',
    cancel: 'ரத்து செய்ய',
    save: 'சேமிக்க',
    update: 'புதுப்பிக்க',
    delete: 'நீக்க',
    search: 'தேட',
    filter: 'வடிகட்டி',

    // Statuses
    loading: 'ஏற்றுகிறது...',
    success: 'வெற்றி',
    error: 'பிழை',

    // Profile page
    language: 'மொழி',
    theme: 'தீம்',
    notifications: 'அறிவிப்புகள்',
    preferences: 'விருப்பங்கள்',

    // Resource sharing
    category: 'வகை',
    location: 'இடம்',
    available: 'கிடைக்கிறது',
    nearMe: 'என் அருகில்',

    // Issue reporting
    reportIssue: 'பிரச்சனையை புகாரளிக்க',
    issueTitle: 'பிரச்சனை தலைப்பு',
    issueDescription: 'பிரச்சனை விளக்கம்',
    issueCategory: 'பிரச்சனை வகை',
    issueLocation: 'பிரச்சனை இடம்',
    issueStatus: 'பிரச்சனை நிலை',

    // Feedback
    feedbackTitle: 'கருத்து தலைப்பு',
    feedbackDescription: 'கருத்து விளக்கம்',
    feedbackCategory: 'கருத்து வகை',
  },

  // Telugu translations
  te: {
    // Common UI elements
    appName: 'అర్బన్ పల్స్',
    home: 'హోమ్',
    services: 'సేవలు',
    login: 'లాగిన్',
    logout: 'లాగౌట్',
    register: 'నమోదు',
    profile: 'ప్రొఫైల్',
    dashboard: 'డాష్‌బోర్డ్',
    adminDashboard: 'అడ్మిన్ డాష్‌బోర్డ్',
    volunteerDashboard: 'వాలంటీర్ డాష్‌బోర్డ్',
    joinUs: 'మాతో చేరండి',

    // Navigation
    issueReporting: 'సమస్య నివేదిక',
    issuesMap: 'సమస్యల మ్యాప్',
    transportFeedback: 'రవాణా అభిప్రాయం',
    challengeCalendars: 'ఛాలెంజ్ క్యాలెండర్లు',
    publicServices: 'పబ్లిక్ సర్వీసెస్',
    resourceSharing: 'వనరుల భాగస్వామ్యం',
    carbonFootprint: 'కార్బన్ ఫుట్‌ప్రింట్',
    learningHub: 'ఎకోఎనర్జీ హబ్',

    // Auth related
    email: 'ఇమెయిల్',
    password: 'పాస్‌వర్డ్',
    confirmPassword: 'పాస్‌వర్డ్ నిర్ధారించండి',
    forgotPassword: 'పాస్‌వర్డ్ మర్చిపోయారా?',
    resetPassword: 'పాస్‌వర్డ్ రీసెట్ చేయండి',
    name: 'పేరు',

    // Form actions
    submit: 'సమర్పించండి',
    cancel: 'రద్దు చేయండి',
    save: 'సేవ్ చేయండి',
    update: 'అప్‌డేట్ చేయండి',
    delete: 'తొలగించండి',
    search: 'శోధించండి',
    filter: 'ఫిల్టర్',

    // Statuses
    loading: 'లోడ్ అవుతోంది...',
    success: 'విజయం',
    error: 'లోపం',

    // Profile page
    language: 'భాష',
    theme: 'థీమ్',
    notifications: 'నోటిఫికేషన్లు',
    preferences: 'ప్రాధాన్యతలు',

    // Resource sharing
    category: 'వర్గం',
    location: 'స్థానం',
    available: 'అందుబాటులో ఉంది',
    nearMe: 'నా దగ్గర',

    // Issue reporting
    reportIssue: 'సమస్యను నివేదించండి',
    issueTitle: 'సమస్య శీర్షిక',
    issueDescription: 'సమస్య వివరణ',
    issueCategory: 'సమస్య వర్గం',
    issueLocation: 'సమస్య స్థానం',
    issueStatus: 'సమస్య స్థితి',

    // Feedback
    feedbackTitle: 'అభిప్రాయం శీర్షిక',
    feedbackDescription: 'అభిప్రాయం వివరణ',
    feedbackCategory: 'అభిప్రాయం వర్గం',
  },

  // Malayalam translations
  ml: {
    // Common UI elements
    appName: 'അർബൻ പൾസ്',
    home: 'ഹോം',
    services: 'സേവനങ്ങൾ',
    login: 'ലോഗിൻ',
    logout: 'ലോഗൗട്ട്',
    register: 'രജിസ്റ്റർ',
    profile: 'പ്രൊഫൈൽ',
    dashboard: 'ഡാഷ്ബോർഡ്',
    adminDashboard: 'അഡ്മിൻ ഡാഷ്ബോർഡ്',
    volunteerDashboard: 'വൊളന്റിയർ ഡാഷ്ബോർഡ്',
    joinUs: 'ഞങ്ങളോടൊപ്പം ചേരുക',

    // Navigation
    issueReporting: 'പ്രശ്ന റിപ്പോർട്ടിംഗ്',
    issuesMap: 'പ്രശ്നങ്ങളുടെ മാപ്പ്',
    transportFeedback: 'ഗതാഗത ഫീഡ്ബാക്ക്',
    challengeCalendars: 'ചലഞ്ച് കലണ്ടറുകൾ',
    publicServices: 'പൊതു സേവനങ്ങൾ',
    resourceSharing: 'റിസോഴ്സ് ഷെയറിംഗ്',
    carbonFootprint: 'കാർബൺ ഫുട്പ്രിന്റ്',
    learningHub: 'ഇക്കോ എനർജി ഹബ്',

    // Auth related
    email: 'ഇമെയിൽ',
    password: 'പാസ്‌വേഡ്',
    confirmPassword: 'പാസ്‌വേഡ് സ്ഥിരീകരിക്കുക',
    forgotPassword: 'പാസ്‌വേഡ് മറന്നുപോയോ?',
    resetPassword: 'പാസ്‌വേഡ് പുനഃസജ്ജമാക്കുക',
    name: 'പേര്',

    // Form actions
    submit: 'സമർപ്പിക്കുക',
    cancel: 'റദ്ദാക്കുക',
    save: 'സംരക്ഷിക്കുക',
    update: 'അപ്ഡേറ്റ് ചെയ്യുക',
    delete: 'ഇല്ലാതാക്കുക',
    search: 'തിരയുക',
    filter: 'ഫിൽട്ടർ',

    // Statuses
    loading: 'ലോഡ് ചെയ്യുന്നു...',
    success: 'വിജയം',
    error: 'പിശക്',

    // Profile page
    language: 'ഭാഷ',
    theme: 'തീം',
    notifications: 'അറിയിപ്പുകൾ',
    preferences: 'മുൻഗണനകൾ',

    // Resource sharing
    category: 'വിഭാഗം',
    location: 'സ്ഥലം',
    available: 'ലഭ്യമാണ്',
    nearMe: 'എന്റെ അടുത്ത്',

    // Issue reporting
    reportIssue: 'പ്രശ്നം റിപ്പോർട്ട് ചെയ്യുക',
    issueTitle: 'പ്രശ്ന തലക്കെട്ട്',
    issueDescription: 'പ്രശ്ന വിവരണം',
    issueCategory: 'പ്രശ്ന വിഭാഗം',
    issueLocation: 'പ്രശ്ന സ്ഥലം',
    issueStatus: 'പ്രശ്ന സ്റ്റാറ്റസ്',

    // Feedback
    feedbackTitle: 'ഫീഡ്ബാക്ക് തലക്കെട്ട്',
    feedbackDescription: 'ഫീഡ്ബാക്ക് വിവരണം',
    feedbackCategory: 'ഫീഡ്ബാക്ക് വിഭാഗം',
  }
};

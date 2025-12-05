/**
 * Content module for the Resource Sharing page
 * Contains all translatable content for the Resource Sharing feature
 */

export const resourceSharingContent = {
  // English content
  en: {
    // Mock data for user's shared resources
    userResources: [
      {
        id: '101',
        title: 'Pressure Washer',
        category: 'Tools',
        description: 'Electric pressure washer, good for cleaning patios and driveways.',
        location: 'Eastside',
        postedDate: '2023-03-20',
        requests: 3,
        status: 'Active'
      },
      {
        id: '102',
        title: 'Camping Tent (4-Person)',
        category: 'Sports',
        description: 'Four-person camping tent, waterproof and easy to set up.',
        location: 'Eastside',
        postedDate: '2023-04-01',
        requests: 1,
        status: 'Active'
      }
    ],

    // Mock data for user's borrowed resources
    borrowedResources: [
      {
        id: '201',
        title: 'Food Processor',
        category: 'Kitchen',
        owner: 'Jane S.',
        borrowDate: '2023-04-05',
        returnDate: '2023-04-12',
        status: 'Returned'
      },
      {
        id: '202',
        title: 'Ladder',
        category: 'Tools',
        owner: 'Mark L.',
        borrowDate: '2023-04-15',
        returnDate: '2023-04-22',
        status: 'Active'
      }
    ],

    // UI messages
    gettingLocation: 'Getting your location...',
    locationError: 'Unable to access your location. "Near Me" functionality will be disabled.',
    availableResources: 'Available Resources',
    shareResource: 'Share a Resource',
    mySharedItems: 'My Shared Items',
    myBorrowedItems: 'My Borrowed Items',
    noItemsShared: 'You haven\'t shared any items yet.',
    noItemsBorrowed: 'You haven\'t borrowed any items yet.',
    startSharing: 'Start sharing your unused items with the community.',
    shareNow: 'Share Now',

    // Categories
    categories: {
      tools: 'Tools',
      kitchen: 'Kitchen',
      sports: 'Sports',
      books: 'Books',
      electronics: 'Electronics',
      furniture: 'Furniture',
      garden: 'Garden',
      toys: 'Toys',
      other: 'Other'
    },

    // Locations
    locations: {
      downtown: 'Downtown',
      northside: 'Northside',
      eastside: 'Eastside',
      westside: 'Westside',
      southside: 'Southside'
    },

    // Status labels
    status: {
      active: 'Active',
      borrowed: 'Borrowed',
      returned: 'Returned',
      unavailable: 'Unavailable'
    }
  },

  // Hindi content
  hi: {
    // Mock data for user's shared resources
    userResources: [
      {
        id: '101',
        title: 'प्रेशर वॉशर',
        category: 'उपकरण',
        description: 'इलेक्ट्रिक प्रेशर वॉशर, पेटियो और ड्राइववे की सफाई के लिए अच्छा है।',
        location: 'पूर्वी क्षेत्र',
        postedDate: '2023-03-20',
        requests: 3,
        status: 'सक्रिय'
      },
      {
        id: '102',
        title: 'कैंपिंग टेंट (4-व्यक्ति)',
        category: 'खेल',
        description: 'चार-व्यक्ति कैंपिंग टेंट, जलरोधक और आसानी से स्थापित करने योग्य।',
        location: 'पूर्वी क्षेत्र',
        postedDate: '2023-04-01',
        requests: 1,
        status: 'सक्रिय'
      }
    ],

    // Mock data for user's borrowed resources
    borrowedResources: [
      {
        id: '201',
        title: 'फूड प्रोसेसर',
        category: 'रसोई',
        owner: 'जेन एस.',
        borrowDate: '2023-04-05',
        returnDate: '2023-04-12',
        status: 'वापस किया गया'
      },
      {
        id: '202',
        title: 'सीढ़ी',
        category: 'उपकरण',
        owner: 'मार्क एल.',
        borrowDate: '2023-04-15',
        returnDate: '2023-04-22',
        status: 'सक्रिय'
      }
    ],

    // UI messages
    gettingLocation: 'आपका स्थान प्राप्त कर रहे हैं...',
    locationError: 'आपके स्थान तक पहुंचने में असमर्थ। "मेरे पास" कार्यक्षमता अक्षम हो जाएगी।',
    availableResources: 'उपलब्ध संसाधन',
    shareResource: 'संसाधन साझा करें',
    mySharedItems: 'मेरे साझा किए गए आइटम',
    myBorrowedItems: 'मेरे उधार लिए गए आइटम',
    noItemsShared: 'आपने अभी तक कोई आइटम साझा नहीं किया है।',
    noItemsBorrowed: 'आपने अभी तक कोई आइटम उधार नहीं लिया है।',
    startSharing: 'समुदाय के साथ अपनी अप्रयुक्त वस्तुओं को साझा करना शुरू करें।',
    shareNow: 'अभी साझा करें',

    // Categories
    categories: {
      tools: 'उपकरण',
      kitchen: 'रसोई',
      sports: 'खेल',
      books: 'किताबें',
      electronics: 'इलेक्ट्रॉनिक्स',
      furniture: 'फर्नीचर',
      garden: 'बगीचा',
      toys: 'खिलौने',
      other: 'अन्य'
    },

    // Locations
    locations: {
      downtown: 'शहर का केंद्र',
      northside: 'उत्तरी क्षेत्र',
      eastside: 'पूर्वी क्षेत्र',
      westside: 'पश्चिमी क्षेत्र',
      southside: 'दक्षिणी क्षेत्र'
    },

    // Status labels
    status: {
      active: 'सक्रिय',
      borrowed: 'उधार लिया गया',
      returned: 'वापस किया गया',
      unavailable: 'अनुपलब्ध'
    }
  },

  // Kannada content
  kn: {
    // Mock data for user's shared resources
    userResources: [
      {
        id: '101',
        title: 'ಪ್ರೆಶರ್ ವಾಷರ್',
        category: 'ಉಪಕರಣಗಳು',
        description: 'ವಿದ್ಯುತ್ ಪ್ರೆಶರ್ ವಾಷರ್, ಪೇಟಿಯೋ ಮತ್ತು ಡ್ರೈವ್‌ವೇಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಲು ಉತ್ತಮ.',
        location: 'ಪೂರ್ವ ಭಾಗ',
        postedDate: '2023-03-20',
        requests: 3,
        status: 'ಸಕ್ರಿಯ'
      },
      {
        id: '102',
        title: 'ಕ್ಯಾಂಪಿಂಗ್ ಟೆಂಟ್ (4-ವ್ಯಕ್ತಿ)',
        category: 'ಕ್ರೀಡೆಗಳು',
        description: 'ನಾಲ್ಕು-ವ್ಯಕ್ತಿಯ ಕ್ಯಾಂಪಿಂಗ್ ಟೆಂಟ್, ನೀರು ನಿರೋಧಕ ಮತ್ತು ಸುಲಭವಾಗಿ ಸ್ಥಾಪಿಸಬಹುದು.',
        location: 'ಪೂರ್ವ ಭಾಗ',
        postedDate: '2023-04-01',
        requests: 1,
        status: 'ಸಕ್ರಿಯ'
      }
    ],

    // Mock data for user's borrowed resources
    borrowedResources: [
      {
        id: '201',
        title: 'ಫುಡ್ ಪ್ರೊಸೆಸರ್',
        category: 'ಅಡುಗೆಮನೆ',
        owner: 'ಜೇನ್ ಎಸ್.',
        borrowDate: '2023-04-05',
        returnDate: '2023-04-12',
        status: 'ಮರಳಿಸಲಾಗಿದೆ'
      },
      {
        id: '202',
        title: 'ಏಣಿ',
        category: 'ಉಪಕರಣಗಳು',
        owner: 'ಮಾರ್ಕ್ ಎಲ್.',
        borrowDate: '2023-04-15',
        returnDate: '2023-04-22',
        status: 'ಸಕ್ರಿಯ'
      }
    ],

    // UI messages
    gettingLocation: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
    locationError: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪ್ರವೇಶಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. "ನನ್ನ ಹತ್ತಿರ" ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗುವುದು.',
    availableResources: 'ಲಭ್ಯವಿರುವ ಸಂಪನ್ಮೂಲಗಳು',
    shareResource: 'ಸಂಪನ್ಮೂಲವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
    mySharedItems: 'ನನ್ನ ಹಂಚಿಕೊಂಡ ವಸ್ತುಗಳು',
    myBorrowedItems: 'ನನ್ನ ಎರವಲು ಪಡೆದ ವಸ್ತುಗಳು',
    noItemsShared: 'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ವಸ್ತುಗಳನ್ನು ಹಂಚಿಕೊಂಡಿಲ್ಲ.',
    noItemsBorrowed: 'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ವಸ್ತುಗಳನ್ನು ಎರವಲು ಪಡೆದಿಲ್ಲ.',
    startSharing: 'ಸಮುದಾಯದೊಂದಿಗೆ ನಿಮ್ಮ ಬಳಸದ ವಸ್ತುಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಪ್ರಾರಂಭಿಸಿ.',
    shareNow: 'ಈಗ ಹಂಚಿಕೊಳ್ಳಿ',

    // Categories
    categories: {
      tools: 'ಉಪಕರಣಗಳು',
      kitchen: 'ಅಡುಗೆಮನೆ',
      sports: 'ಕ್ರೀಡೆಗಳು',
      books: 'ಪುಸ್ತಕಗಳು',
      electronics: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್',
      furniture: 'ಪೀಠೋಪಕರಣಗಳು',
      garden: 'ತೋಟ',
      toys: 'ಆಟಿಕೆಗಳು',
      other: 'ಇತರೆ'
    },

    // Locations
    locations: {
      downtown: 'ನಗರ ಕೇಂದ್ರ',
      northside: 'ಉತ್ತರ ಭಾಗ',
      eastside: 'ಪೂರ್ವ ಭಾಗ',
      westside: 'ಪಶ್ಚಿಮ ಭಾಗ',
      southside: 'ದಕ್ಷಿಣ ಭಾಗ'
    },

    // Status labels
    status: {
      active: 'ಸಕ್ರಿಯ',
      borrowed: 'ಎರವಲು ಪಡೆದಿದೆ',
      returned: 'ಮರಳಿಸಲಾಗಿದೆ',
      unavailable: 'ಲಭ್ಯವಿಲ್ಲ'
    }
  },

  // Tamil content
  ta: {
    // Mock data for user's shared resources
    userResources: [
      {
        id: '101',
        title: 'அழுத்த கழுவி',
        category: 'கருவிகள்',
        description: 'மின் அழுத்த கழுவி, பேட்டியோக்கள் மற்றும் வழிகளை சுத்தம் செய்ய நல்லது.',
        location: 'கிழக்குப் பகுதி',
        postedDate: '2023-03-20',
        requests: 3,
        status: 'செயலில்'
      },
      {
        id: '102',
        title: 'கேம்பிங் டென்ட் (4-நபர்)',
        category: 'விளையாட்டு',
        description: 'நான்கு நபர் கேம்பிங் டென்ட், நீர்ப்புகா மற்றும் எளிதாக அமைக்கக்கூடியது.',
        location: 'கிழக்குப் பகுதி',
        postedDate: '2023-04-01',
        requests: 1,
        status: 'செயலில்'
      }
    ],

    // Mock data for user's borrowed resources
    borrowedResources: [
      {
        id: '201',
        title: 'உணவு செயலி',
        category: 'சமையலறை',
        owner: 'ஜேன் எஸ்.',
        borrowDate: '2023-04-05',
        returnDate: '2023-04-12',
        status: 'திருப்பி அளிக்கப்பட்டது'
      },
      {
        id: '202',
        title: 'ஏணி',
        category: 'கருவிகள்',
        owner: 'மார்க் எல்.',
        borrowDate: '2023-04-15',
        returnDate: '2023-04-22',
        status: 'செயலில்'
      }
    ],

    // UI messages
    gettingLocation: 'உங்கள் இருப்பிடத்தைப் பெறுகிறது...',
    locationError: 'உங்கள் இருப்பிடத்தை அணுக முடியவில்லை. "என் அருகில்" செயல்பாடு முடக்கப்படும்.',
    availableResources: 'கிடைக்கக்கூடிய வளங்கள்',
    shareResource: 'ஒரு வளத்தைப் பகிரவும்',
    mySharedItems: 'எனது பகிரப்பட்ட பொருட்கள்',
    myBorrowedItems: 'எனது கடன் வாங்கிய பொருட்கள்',
    noItemsShared: 'நீங்கள் இன்னும் எந்த பொருட்களையும் பகிரவில்லை.',
    noItemsBorrowed: 'நீங்கள் இன்னும் எந்த பொருட்களையும் கடன் வாங்கவில்லை.',
    startSharing: 'சமூகத்துடன் உங்கள் பயன்படுத்தப்படாத பொருட்களைப் பகிரத் தொடங்குங்கள்.',
    shareNow: 'இப்போது பகிரவும்',

    // Categories
    categories: {
      tools: 'கருவிகள்',
      kitchen: 'சமையலறை',
      sports: 'விளையாட்டு',
      books: 'புத்தகங்கள்',
      electronics: 'மின்னணுவியல்',
      furniture: 'தளபாடங்கள்',
      garden: 'தோட்டம்',
      toys: 'பொம்மைகள்',
      other: 'மற்றவை'
    },

    // Locations
    locations: {
      downtown: 'நகர மையம்',
      northside: 'வடக்குப் பகுதி',
      eastside: 'கிழக்குப் பகுதி',
      westside: 'மேற்குப் பகுதி',
      southside: 'தெற்குப் பகுதி'
    },

    // Status labels
    status: {
      active: 'செயலில்',
      borrowed: 'கடன் வாங்கப்பட்டது',
      returned: 'திருப்பி அளிக்கப்பட்டது',
      unavailable: 'கிடைக்கவில்லை'
    }
  },

  // Telugu content
  te: {
    // Mock data for user's shared resources
    userResources: [
      {
        id: '101',
        title: 'ప్రెషర్ వాషర్',
        category: 'పనిముట్లు',
        description: 'ఎలక్ట్రిక్ ప్రెషర్ వాషర్, పేటియోలు మరియు డ్రైవ్‌వేలను శుభ్రం చేయడానికి మంచిది.',
        location: 'తూర్పు వైపు',
        postedDate: '2023-03-20',
        requests: 3,
        status: 'యాక్టివ్'
      },
      {
        id: '102',
        title: 'క్యాంపింగ్ టెంట్ (4-వ్యక్తి)',
        category: 'క్రీడలు',
        description: 'నలుగురు వ్యక్తుల క్యాంపింగ్ టెంట్, వాటర్‌ప్రూఫ్ మరియు సెటప్ చేయడం సులభం.',
        location: 'తూర్పు వైపు',
        postedDate: '2023-04-01',
        requests: 1,
        status: 'యాక్టివ్'
      }
    ],

    // Mock data for user's borrowed resources
    borrowedResources: [
      {
        id: '201',
        title: 'ఫుడ్ ప్రాసెసర్',
        category: 'వంటగది',
        owner: 'జేన్ ఎస్.',
        borrowDate: '2023-04-05',
        returnDate: '2023-04-12',
        status: 'తిరిగి ఇవ్వబడింది'
      },
      {
        id: '202',
        title: 'నిచ్చెన',
        category: 'పనిముట్లు',
        owner: 'మార్క్ ఎల్.',
        borrowDate: '2023-04-15',
        returnDate: '2023-04-22',
        status: 'యాక్టివ్'
      }
    ],

    // UI messages
    gettingLocation: 'మీ స్థానాన్ని పొందుతోంది...',
    locationError: 'మీ స్థానాన్ని యాక్సెస్ చేయలేకపోయింది. "నా దగ్గర" ఫంక్షనాలిటీ నిలిపివేయబడుతుంది.',
    availableResources: 'అందుబాటులో ఉన్న వనరులు',
    shareResource: 'వనరును షేర్ చేయండి',
    mySharedItems: 'నా షేర్ చేసిన వస్తువులు',
    myBorrowedItems: 'నా అప్పుగా తీసుకున్న వస్తువులు',
    noItemsShared: 'మీరు ఇంకా ఏ వస్తువులను షేర్ చేయలేదు.',
    noItemsBorrowed: 'మీరు ఇంకా ఏ వస్తువులను అప్పుగా తీసుకోలేదు.',
    startSharing: 'సమాజంతో మీ ఉపయోగించని వస్తువులను షేర్ చేయడం ప్రారంభించండి.',
    shareNow: 'ఇప్పుడే షేర్ చేయండి',

    // Categories
    categories: {
      tools: 'పనిముట్లు',
      kitchen: 'వంటగది',
      sports: 'క్రీడలు',
      books: 'పుస్తకాలు',
      electronics: 'ఎలక్ట్రానిక్స్',
      furniture: 'ఫర్నిచర్',
      garden: 'తోట',
      toys: 'బొమ్మలు',
      other: 'ఇతరులు'
    },

    // Locations
    locations: {
      downtown: 'నగర కేంద్రం',
      northside: 'ఉత్తర వైపు',
      eastside: 'తూర్పు వైపు',
      westside: 'పశ్చిమ వైపు',
      southside: 'దక్షిణ వైపు'
    },

    // Status labels
    status: {
      active: 'యాక్టివ్',
      borrowed: 'అప్పుగా తీసుకున్నారు',
      returned: 'తిరిగి ఇవ్వబడింది',
      unavailable: 'అందుబాటులో లేదు'
    }
  },

  // Malayalam content
  ml: {
    // Mock data for user's shared resources
    userResources: [
      {
        id: '101',
        title: 'പ്രഷർ വാഷർ',
        category: 'ഉപകരണങ്ങൾ',
        description: 'ഇലക്ട്രിക് പ്രഷർ വാഷർ, പാറ്റിയോകളും ഡ്രൈവ്‌വേകളും വൃത്തിയാക്കാൻ നല്ലതാണ്.',
        location: 'കിഴക്കൻ ഭാഗം',
        postedDate: '2023-03-20',
        requests: 3,
        status: 'സജീവം'
      },
      {
        id: '102',
        title: 'ക്യാമ്പിംഗ് ടെന്റ് (4-പേർക്ക്)',
        category: 'കായികം',
        description: 'നാല് പേർക്കുള്ള ക്യാമ്പിംഗ് ടെന്റ്, വാട്ടർപ്രൂഫ് ആണ്, സജ്ജീകരിക്കാൻ എളുപ്പമാണ്.',
        location: 'കിഴക്കൻ ഭാഗം',
        postedDate: '2023-04-01',
        requests: 1,
        status: 'സജീവം'
      }
    ],

    // Mock data for user's borrowed resources
    borrowedResources: [
      {
        id: '201',
        title: 'ഫുഡ് പ്രോസസ്സർ',
        category: 'അടുക്കള',
        owner: 'ജെയ്ൻ എസ്.',
        borrowDate: '2023-04-05',
        returnDate: '2023-04-12',
        status: 'തിരികെ നൽകി'
      },
      {
        id: '202',
        title: 'ഏണി',
        category: 'ഉപകരണങ്ങൾ',
        owner: 'മാർക്ക് എൽ.',
        borrowDate: '2023-04-15',
        returnDate: '2023-04-22',
        status: 'സജീവം'
      }
    ],

    // UI messages
    gettingLocation: 'നിങ്ങളുടെ സ്ഥാനം ലഭിക്കുന്നു...',
    locationError: 'നിങ്ങളുടെ സ്ഥാനം ആക്സസ് ചെയ്യാൻ കഴിയുന്നില്ല. "എന്റെ അടുത്ത്" പ്രവർത്തനം പ്രവർത്തനരഹിതമാക്കും.',
    availableResources: 'ലഭ്യമായ വിഭവങ്ങൾ',
    shareResource: 'ഒരു വിഭവം പങ്കിടുക',
    mySharedItems: 'എന്റെ പങ്കിട്ട ഇനങ്ങൾ',
    myBorrowedItems: 'എന്റെ വായ്പയെടുത്ത ഇനങ്ങൾ',
    noItemsShared: 'നിങ്ങൾ ഇതുവരെ ഒരു ഇനങ്ങളും പങ്കിട്ടിട്ടില്ല.',
    noItemsBorrowed: 'നിങ്ങൾ ഇതുവരെ ഒരു ഇനങ്ങളും വായ്പയെടുത്തിട്ടില്ല.',
    startSharing: 'സമൂഹവുമായി നിങ്ങളുടെ ഉപയോഗിക്കാത്ത ഇനങ്ങൾ പങ്കിടാൻ തുടങ്ങുക.',
    shareNow: 'ഇപ്പോൾ പങ്കിടുക',

    // Categories
    categories: {
      tools: 'ഉപകരണങ്ങൾ',
      kitchen: 'അടുക്കള',
      sports: 'കായികം',
      books: 'പുസ്തകങ്ങൾ',
      electronics: 'ഇലക്ട്രോണിക്സ്',
      furniture: 'ഫർണിച്ചർ',
      garden: 'തോട്ടം',
      toys: 'കളിപ്പാട്ടങ്ങൾ',
      other: 'മറ്റുള്ളവ'
    },

    // Locations
    locations: {
      downtown: 'നഗര കേന്ദ്രം',
      northside: 'വടക്കൻ ഭാഗം',
      eastside: 'കിഴക്കൻ ഭാഗം',
      westside: 'പടിഞ്ഞാറൻ ഭാഗം',
      southside: 'തെക്കൻ ഭാഗം'
    },

    // Status labels
    status: {
      active: 'സജീവം',
      borrowed: 'വായ്പയെടുത്തു',
      returned: 'തിരികെ നൽകി',
      unavailable: 'ലഭ്യമല്ല'
    }
  }
};

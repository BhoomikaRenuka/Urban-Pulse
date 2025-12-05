// Initial mock items that will be used if no items are found in localStorage
const initialMockItems = [
  {
    id: '1',
    title: 'Power Drill',
    category: 'Tools',
    description: 'A powerful cordless drill, perfect for DIY projects. Battery included.',
    imageUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    availability: 'Available',
    transactionType: 'Exchange',
    ownerId: '123', // This is our test user
    ownerName: 'Test User',
    location: 'Downtown',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Harry Potter Collection',
    category: 'Books',
    description: 'Complete set of all 7 Harry Potter books in excellent condition.',
    imageUrl: 'https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    availability: 'Available',
    transactionType: 'Both',
    price: 50,
    ownerId: 'user2',
    ownerName: 'Emma Wilson',
    location: 'Riverside',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Stand Mixer',
    category: 'Kitchen',
    description: 'Professional stand mixer, great for baking. Includes whisk, beater, and dough hook.',
    imageUrl: 'https://images.unsplash.com/photo-1594762484484-460e256b2427?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    availability: 'Borrowed',
    transactionType: 'Exchange',
    ownerId: 'user3',
    ownerName: 'Michael Brown',
    location: 'Northside',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    title: 'Tent (4-person)',
    category: 'Sports',
    description: 'Spacious 4-person tent, waterproof and easy to set up. Perfect for weekend camping.',
    imageUrl: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    availability: 'Available',
    transactionType: 'Exchange',
    ownerId: '123', // This is our test user
    ownerName: 'Test User',
    location: 'Downtown',
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    title: 'Digital Camera',
    category: 'Electronics',
    description: 'DSLR Camera with 18-55mm lens. Great for photography enthusiasts.',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    availability: 'Available',
    transactionType: 'Sell',
    price: 350,
    ownerId: 'user4',
    ownerName: 'Sarah Johnson',
    location: 'Eastside',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    title: 'Garden Pruners',
    category: 'Garden',
    description: 'High-quality pruning shears, perfect for gardening tasks.',
    imageUrl: 'https://images.unsplash.com/photo-1620944862897-9c78b3d94ae8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    availability: 'Available',
    transactionType: 'Both',
    price: 15,
    ownerId: 'user3',
    ownerName: 'Michael Brown',
    location: 'Westside',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '7',
    title: 'Board Game Collection',
    category: 'Toys',
    description: 'Collection of popular board games including Catan, Ticket to Ride, and Pandemic.',
    imageUrl: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    availability: 'Available',
    transactionType: 'Exchange',
    ownerId: 'user2',
    ownerName: 'Emma Wilson',
    location: 'Riverside',
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '8',
    title: 'Electric Guitar',
    category: 'Music',
    description: 'Fender Stratocaster electric guitar with amp and accessories.',
    imageUrl: 'https://images.unsplash.com/photo-1550291652-6ea9114a47b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    availability: 'Available',
    transactionType: 'Sell',
    price: 450,
    ownerId: 'user4',
    ownerName: 'Sarah Johnson',
    location: 'Downtown',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  }
];

// Function to load items from localStorage or use initialMockItems if none exist
const loadItems = () => {
  try {
    const savedItems = localStorage.getItem('shared_items');
    if (savedItems) {
      const parsedItems = JSON.parse(savedItems);
      // Convert string timestamps back to Date objects if needed
      return parsedItems.map((item) => ({
        ...item,
        // Ensure createdAt is properly formatted
        createdAt: item.createdAt || new Date().toISOString()
      }));
    }
  } catch (error) {
    console.error('Error loading items from localStorage:', error);
  }

  // If no items in localStorage or error occurred, use initial mock items
  return [...initialMockItems];
};

// Export the items array that will be used throughout the app
export const mockItems = loadItems();

// Function to save items to localStorage
export const saveItems = (items) => {
  try {
    localStorage.setItem('shared_items', JSON.stringify(items));
  } catch (error) {
    console.error('Error saving items to localStorage:', error);
  }
};

export const allCategories = [
  'Tools',
  'Books',
  'Kitchen',
  'Electronics',
  'Sports',
  'Garden',
  'Toys',
  'Music',
  'Other'
];

export const allLocations = [
  'Downtown',
  'Riverside',
  'Northside',
  'Eastside',
  'Westside'
];

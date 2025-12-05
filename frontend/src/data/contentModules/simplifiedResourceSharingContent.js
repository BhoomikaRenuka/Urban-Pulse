/**
 * Simplified content module for the Resource Sharing page
 * Contains only English content
 */

export const resourceSharingContent = {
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
};

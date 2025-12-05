import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Nav, Tab, Alert, Spinner, Modal, Form } from 'react-bootstrap';
import { FaUsers, FaExclamationTriangle, FaBus, FaLeaf, FaStar, FaExchangeAlt, FaTree, FaGraduationCap, FaHandsHelping, FaFileAlt, FaDownload, FaUserCheck } from 'react-icons/fa';
import { getAllIssues, getAllTransportFeedback, getAllUsers, getDashboardStats, updateIssueStatus, getAllVolunteers, assignIssueToVolunteer } from '../services/adminService';
import socketService from '../services/socketService';
import notificationService from '../services/notificationService';
import { useLanguage } from '../contexts/SimplifiedLanguageContext';
import { updateDocumentTitle } from '../utils/simplifiedLanguageUtils';
import { karnatakaDistricts, districtTaluks } from '../data/karnatakaLocations';
import NotificationDropdown from '../components/notifications/NotificationDropdown';

const AdminDashboardPage = () => {
  const { t } = useLanguage();

  // Update document title when language changes
  useEffect(() => {
    updateDocumentTitle('adminDashboard', t);
  }, [t]);

  const [stats, setStats] = useState({
    users: 0,
    volunteers: 0,
    issues: 0,
    unresolvedIssues: 0,
    feedbacks: 0,
    challenges: 0,
    reviews: 0,
    resources: 0,
    events: 0,
    courses: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // State for status update modal
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusComment, setStatusComment] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusUpdateError, setStatusUpdateError] = useState('');

  // State for report generation
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportType, setReportType] = useState('unresolved');
  const [reportDateRange, setReportDateRange] = useState('last15');
  const [reportStartDate, setReportStartDate] = useState('');
  const [reportEndDate, setReportEndDate] = useState('');
  const [generatingReport, setGeneratingReport] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [reportError, setReportError] = useState('');

  // State for volunteer assignment
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [volunteers, setVolunteers] = useState([]);
  const [filteredVolunteers, setFilteredVolunteers] = useState([]);
  const [volunteersLoading, setVolunteersLoading] = useState(false);
  const [selectedVolunteerId, setSelectedVolunteerId] = useState('');
  const [selectedVolunteerIds, setSelectedVolunteerIds] = useState([]);
  const [assignmentNote, setAssignmentNote] = useState('');
  const [assigningIssue, setAssigningIssue] = useState(false);
  const [assignmentError, setAssignmentError] = useState('');
  const [assignmentWarning, setAssignmentWarning] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [availableLocations, setAvailableLocations] = useState([]);
  const [assignmentMode, setAssignmentMode] = useState('single'); // 'single' or 'group'

  // State for Karnataka location filtering
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedTaluk, setSelectedTaluk] = useState('');
  const [availableTaluks, setAvailableTaluks] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await getDashboardStats();

        // Check if the response was successful
        if (response.success) {
          setStats(response.data);

          // If there's a warning, show it as a console warning but don't display an error
          if (response.warning) {
            console.warn('Dashboard stats warning:', response.warning);
          }
        } else {
          // This should never happen with our improved service, but just in case
          console.error('Unexpected response format from dashboard stats API');
          setError('Failed to load dashboard statistics. Using default values.');
        }
      } catch (error) {
        // This should never happen with our improved service, but just in case
        console.error('Error fetching dashboard stats:', error);
        setError('Failed to load dashboard statistics. Using default values.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

    // Set up socket connection for issue updates
    if (!socketService.isConnected) {
      socketService.connect();
    }

    // Listen for new issues
    socketService.on('new-issue', handleNewIssue);

    // Listen for issue updates
    const unsubscribe = socketService.onIssueUpdate((data) => {
      console.log('Admin received issue update:', data);

      // Handle "Issue Taken Up" notifications specifically
      if (data.action === 'take-up') {
        notificationService.showNotification(
          'Issue Taken Up',
          {
            body: 'Volunteer has taken up the particular issue',
            type: 'info'
          }
        );
      }

      // Handle new issue notifications
      if (data.action === 'new-issue') {
        handleNewIssueUpdate(data);
      }
    });

    // Clean up when component unmounts
    return () => {
      socketService.off('new-issue', handleNewIssue);
      unsubscribe();
    };
  }, []);

  // Handle new issues received via socket
  const handleNewIssue = (issue) => {
    console.log('Admin dashboard received new issue:', issue);

    // Make sure the issue has a valid ID
    const issueId = issue._id || issue.id;
    if (!issueId) {
      console.error('New issue has no ID:', issue);
      return;
    }

    // Check if the issue already exists in the list
    const issueExists = recentIssues.some(i =>
      (i._id === issueId || i.id === issueId)
    );

    if (!issueExists) {
      // Add new issue to the list of recent issues
      console.log('Adding new issue to admin dashboard:', issue.title);
      setRecentIssues(prev => [{
        ...issue,
        status: issue.status || 'Open'
      }, ...prev]);

      // Update stats
      setStats(prev => ({
        ...prev,
        issues: (prev.issues || 0) + 1,
        unresolvedIssues: (prev.unresolvedIssues || 0) + 1
      }));

      // Show notification
      notificationService.showNotification(
        'New Issue Reported',
        {
          body: `A new issue "${issue.title}" has been reported.`,
          type: 'info'
        }
      );
    } else {
      console.log('Issue already exists in admin dashboard:', issue.title);
    }
  };

  // Handle new issue updates received via socket
  const handleNewIssueUpdate = (data) => {
    console.log('Admin dashboard received new issue update:', data);

    // Create an issue object from the update data
    const newIssue = {
      _id: data.issueId,
      id: data.issueId,
      title: data.title,
      description: data.description,
      category: data.category,
      location: data.location,
      status: 'Open',
      createdAt: new Date().toISOString(),
      user: typeof data.user === 'string'
        ? { id: data.user, _id: data.user }
        : data.user
    };

    // Use the handleNewIssue method to process the new issue
    handleNewIssue(newIssue);
  };

  // State for issues, transport feedback, and users
  const [recentIssues, setRecentIssues] = useState([]);
  const [transportFeedback, setTransportFeedback] = useState([]);
  const [users, setUsers] = useState([]);

  const [issuesLoading, setIssuesLoading] = useState(true);
  const [transportLoading, setTransportLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(true);

  const [issuesError, setIssuesError] = useState('');
  const [transportError, setTransportError] = useState('');
  const [usersError, setUsersError] = useState('');

  // Fetch issues
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        setIssuesLoading(true);
        const response = await getAllIssues();

        // Check if the response was successful
        if (response.success) {
          // Set the issues data
          setRecentIssues(response.data.slice(0, 5));

          // Set report data for unresolved issues
          const unresolvedIssues = response.data.filter(issue => issue.status === 'Open');
          setReportData(unresolvedIssues);

          // If there's a warning, log it but don't show an error
          if (response.warning) {
            console.warn('Issues warning:', response.warning);
          }

          // Clear any previous error
          setIssuesError('');
        } else {
          // This should never happen with our improved service, but just in case
          console.error('Unexpected response format from issues API');
          setIssuesError('Failed to load issues. Using default values.');
        }
      } catch (error) {
        // This should never happen with our improved service, but just in case
        console.error('Error fetching issues:', error);
        setIssuesError('Failed to load issues. Using default values.');
      } finally {
        setIssuesLoading(false);
      }
    };

    fetchIssues();
  }, []);

  // Fetch transport feedback
  useEffect(() => {
    const fetchTransportFeedback = async () => {
      try {
        setTransportLoading(true);
        const response = await getAllTransportFeedback();

        // Check if the response was successful
        if (response.success) {
          // Set the transport feedback data
          setTransportFeedback(response.data.slice(0, 5));

          // If there's a warning, log it but don't show an error
          if (response.warning) {
            console.warn('Transport feedback warning:', response.warning);
          }

          // Clear any previous error
          setTransportError('');
        } else {
          // This should never happen with our improved service, but just in case
          console.error('Unexpected response format from transport feedback API');
          setTransportError('Failed to load transport feedback. Using default values.');
        }
      } catch (error) {
        // This should never happen with our improved service, but just in case
        console.error('Error fetching transport feedback:', error);
        setTransportError('Failed to load transport feedback. Using default values.');
      } finally {
        setTransportLoading(false);
      }
    };

    fetchTransportFeedback();
  }, []);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setUsersLoading(true);
        const response = await getAllUsers();

        // Check if the response was successful
        if (response.success) {
          // Set the users data
          setUsers(response.data.slice(0, 5));

          // If there's a warning, log it but don't show an error
          if (response.warning) {
            console.warn('Users warning:', response.warning);
          }

          // Clear any previous error
          setUsersError('');
        } else {
          // This should never happen with our improved service, but just in case
          console.error('Unexpected response format from users API');
          setUsersError('Failed to load users. Using default values.');
        }
      } catch (error) {
        // This should never happen with our improved service, but just in case
        console.error('Error fetching users:', error);
        setUsersError('Failed to load users. Using default values.');
      } finally {
        setUsersLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Handle opening the status update modal
  const handleUpdateStatus = (issue) => {
    setSelectedIssue(issue);
    setNewStatus(issue.status);
    setStatusComment('');
    setStatusUpdateError('');
    setShowStatusModal(true);
  };

  // Handle opening the assignment modal
  const handleAssignIssue = async (issue) => {
    console.log('Opening assignment modal for issue:', issue);

    setSelectedIssue(issue);
    setSelectedVolunteerId('');
    setSelectedVolunteerIds([]);
    setAssignmentNote('');
    setAssignmentError('');
    setLocationFilter('');
    setSelectedDistrict('');
    setSelectedTaluk('');
    setAvailableTaluks([]);
    setAssignmentMode('single');
    setShowAssignModal(true);

    // Fetch volunteers
    try {
      setVolunteersLoading(true);
      console.log('Fetching volunteers for issue assignment from database...');

      // Get the issue location if available
      let issueLocation = '';
      let issueDistrict = '';
      let issueTaluk = '';

      if (issue.location) {
        console.log('Issue has location:', issue.location);

        if (typeof issue.location === 'string') {
          // If location is a string, try to extract the city and district
          const locationParts = issue.location.split(',');
          if (locationParts.length > 0) {
            issueTaluk = locationParts[0].trim();
            issueLocation = issueTaluk;
          }
          if (locationParts.length > 1) {
            issueDistrict = locationParts[1].trim();
          }
          console.log(`Parsed location string: Taluk=${issueTaluk}, District=${issueDistrict}`);
        } else if (issue.location.city) {
          // If location is an object with city property
          issueLocation = issue.location.city;
          issueTaluk = issue.location.city;
          issueDistrict = issue.location.district || '';
          console.log(`Location object: City=${issueLocation}, District=${issueDistrict}`);
        }
      }

      // Fetch volunteers
      console.log('Fetching volunteers...');
      const response = await getAllVolunteers();

      console.log(`Volunteer response - Success: ${response?.success}, Count: ${response?.data?.length || 0}`);

      if (response && response.success) {
        // Use the volunteer data from the response
        const volunteerData = Array.isArray(response.data) ? response.data : [];

        // Log the results
        console.log(`Received ${volunteerData.length} volunteers`);

        // Log volunteer data for debugging
        if (volunteerData.length > 0) {
          console.log('Sample volunteer data:', {
            name: volunteerData[0].name,
            isVolunteer: volunteerData[0].isVolunteer,
            location: volunteerData[0].location
          });

          // Log all volunteer locations
          console.log('All volunteer locations:');
          volunteerData.forEach(volunteer => {
            console.log(`- ${volunteer.name}: ${JSON.stringify(volunteer.location || {})}`);
          });
        } else {
          console.warn('No volunteers found');
          // Don't show any warning to the user
        }

        // Store all volunteers
        setVolunteers(volunteerData);

        // Initially show all volunteers
        setFilteredVolunteers(volunteerData);

        // Extract unique locations for filtering from volunteers
        const locations = new Set();
        volunteerData.forEach(volunteer => {
          if (volunteer.location && volunteer.location.city) {
            locations.add(volunteer.location.city);
          }
        });
        setAvailableLocations(Array.from(locations).sort());
        console.log(`Available locations: ${Array.from(locations).join(', ')}`);

        // If the issue has a district and taluk, try to set them as initial filters
        if (issueDistrict && issueTaluk) {
          console.log(`Setting initial district=${issueDistrict} and taluk=${issueTaluk}`);

          // Check if the district is in our Karnataka districts list
          if (karnatakaDistricts.includes(issueDistrict)) {
            setSelectedDistrict(issueDistrict);
            setAvailableTaluks(districtTaluks[issueDistrict] || []);

            // Check if the taluk is in the district's taluks
            if (districtTaluks[issueDistrict]?.includes(issueTaluk)) {
              setSelectedTaluk(issueTaluk);
              setLocationFilter(`${issueTaluk}, ${issueDistrict}`);

              // Filter volunteers by district and taluk
              filterVolunteersByLocation(issueDistrict, issueTaluk);
            } else {
              // Just filter by district
              filterVolunteersByLocation(issueDistrict, '');
            }
          } else if (locations.has(issueTaluk)) {
            // Fall back to just using the location filter
            setLocationFilter(issueTaluk);
            handleLocationFilterChange(issueTaluk);
          }
        }
        // If just the issue location is available and it's in our locations list
        else if (issueLocation && locations.has(issueLocation)) {
          console.log(`Setting initial location filter to ${issueLocation}`);
          setLocationFilter(issueLocation);
          handleLocationFilterChange(issueLocation);
        } else {
          console.log('No matching location found for the issue, showing all volunteers from database');
        }

        // If there's a warning, log it but don't show an error
        if (response.warning) {
          console.warn('Volunteers warning:', response.warning);
        }
      } else if (response && response.error) {
        console.error('API error:', response.error);
        setAssignmentError(response.error || 'Failed to fetch volunteers from database. Please try again.');
      } else {
        console.error('Unexpected response format from volunteers API');
        setAssignmentError('Failed to load volunteers from database. Please try again.');
      }
    } catch (error) {
      console.error('Error fetching volunteers from database:', error);
      setAssignmentError('Failed to load volunteers from database. Please try again.');
    } finally {
      setVolunteersLoading(false);
    }
  };

  // Handle district selection
  const handleDistrictChange = (district) => {
    setSelectedDistrict(district);
    setSelectedTaluk('');

    if (district) {
      // Update available taluks based on selected district
      setAvailableTaluks(districtTaluks[district] || []);
    } else {
      setAvailableTaluks([]);
    }

    // Reset selected volunteers
    setSelectedVolunteerId('');
    setSelectedVolunteerIds([]);

    // Filter volunteers by district
    filterVolunteersByLocation(district, '');
  };

  // Handle taluk selection
  const handleTalukChange = (taluk) => {
    setSelectedTaluk(taluk);

    // Reset selected volunteers
    setSelectedVolunteerId('');
    setSelectedVolunteerIds([]);

    // Filter volunteers by district and taluk
    filterVolunteersByLocation(selectedDistrict, taluk);
  };

  // Filter volunteers by location (district and/or taluk)
  const filterVolunteersByLocation = async (district, taluk) => {
    try {
      setVolunteersLoading(true);
      // Clear any previous errors
      setAssignmentError('');

      // Create location string for display purposes
      let location = '';
      if (district && taluk) {
        location = `${taluk}, ${district}`;
      } else if (district) {
        location = district;
      } else if (taluk) {
        location = taluk;
      }

      console.log(`Filtering volunteers by location - District: ${district}, Taluk: ${taluk}, Display: ${location}`);
      setLocationFilter(location);

      // Fetch volunteers with the district and taluk filters
      const response = await getAllVolunteers('', district, taluk);

      console.log(`Volunteer response - Success: ${response?.success}, Count: ${response?.data?.length || 0}`);

      if (response && response.success) {
        // Use the volunteer data from the response
        const volunteerData = Array.isArray(response.data) ? response.data : [];

        // Log the results
        console.log(`Received ${volunteerData.length} volunteers`);

        // Set the filtered volunteers from the response
        setFilteredVolunteers(volunteerData);

        // Log the volunteers found for debugging
        if (volunteerData.length > 0) {
          console.log(`Found ${volunteerData.length} volunteers:`);
          volunteerData.forEach(volunteer => {
            console.log(`- ${volunteer.name}: ${JSON.stringify(volunteer.location || {})}`);
          });
        } else {
          console.warn(`No volunteers found for ${district ? 'district ' + district : ''}${district && taluk ? ', ' : ''}${taluk ? 'taluk ' + taluk : ''}`);
        }

        // If there's a message from the response, log it
        if (response.message) {
          console.log('Response message:', response.message);
        }
      } else {
        console.error('Unexpected response format');

        // Use client-side filtering as a fallback
        performClientSideFiltering(district, taluk);
      }
    } catch (error) {
      console.error('Error filtering volunteers:', error);

      // Use client-side filtering as a fallback
      performClientSideFiltering(district, taluk);
    } finally {
      setVolunteersLoading(false);
    }
  };

  // Helper function for client-side volunteer filtering
  const performClientSideFiltering = (district, taluk) => {
    console.log('Performing client-side filtering as fallback');

    if (!district && !taluk) {
      // If no location is selected, show all volunteers
      setFilteredVolunteers(volunteers);
      return;
    }

    // Filter volunteers by the selected location with more flexible matching
    const filtered = volunteers.filter(volunteer => {
      if (!volunteer.location) return false;

      const volunteerCity = (volunteer.location.city || '').toLowerCase();
      const volunteerDistrict = (volunteer.location.district || '').toLowerCase();

      // Log for debugging
      console.log(`Filtering volunteer: ${volunteer.name}, City: ${volunteerCity}, District: ${volunteerDistrict}`);
      console.log(`Filters - District: ${district}, Taluk: ${taluk}`);

      if (district && taluk) {
        const districtLower = district.toLowerCase();
        const talukLower = taluk.toLowerCase();

        // More flexible matching for district and taluk
        const matchesDistrict =
          volunteerDistrict.includes(districtLower) ||
          volunteerCity.includes(districtLower);

        const matchesTaluk =
          volunteerCity.includes(talukLower) ||
          volunteerDistrict.includes(talukLower);

        // Combined location string for additional matching
        const combinedLocation = `${volunteerCity} ${volunteerDistrict}`.toLowerCase();
        const matchesCombined =
          combinedLocation.includes(talukLower) &&
          combinedLocation.includes(districtLower);

        // Special case for Chikkamagaluru and Mudigere
        const isChikkamagaluruMudigere =
          (volunteerDistrict.includes('chikkamagaluru') && volunteerCity.includes('mudigere')) ||
          (districtLower.includes('chikkamagaluru') && talukLower.includes('mudigere'));

        // Log detailed matching information
        console.log(`Fallback matching details for ${volunteer.name}:`, {
          matchesDistrict,
          matchesTaluk,
          matchesCombined,
          isChikkamagaluruMudigere
        });

        const result = matchesDistrict && matchesTaluk || matchesCombined || isChikkamagaluruMudigere;
        console.log(`Volunteer ${volunteer.name} matches ${district}, ${taluk}: ${result}`);
        return result;
      } else if (district) {
        const districtLower = district.toLowerCase();
        const matches =
          volunteerDistrict.includes(districtLower) ||
          volunteerCity.includes(districtLower);
        console.log(`Volunteer ${volunteer.name} matches district ${district}: ${matches}`);
        return matches;
      } else if (taluk) {
        const talukLower = taluk.toLowerCase();
        const matches = volunteerCity.includes(talukLower);
        console.log(`Volunteer ${volunteer.name} matches taluk ${taluk}: ${matches}`);
        return matches;
      }

      return true;
    });

    setFilteredVolunteers(filtered);
  };

  // Handle location filter change
  const handleLocationFilterChange = async (location) => {
    setLocationFilter(location);
    setSelectedDistrict('');
    setSelectedTaluk('');
    setAvailableTaluks([]);
    // Clear any previous errors
    setAssignmentError('');

    // Reset selected volunteers when changing location
    setSelectedVolunteerId('');
    setSelectedVolunteerIds([]);

    try {
      setVolunteersLoading(true);

      // Fetch volunteers with the location filter
      console.log(`Fetching volunteers with location filter: ${location}`);
      const response = await getAllVolunteers(location);

      console.log(`Volunteer response - Success: ${response?.success}, Count: ${response?.data?.length || 0}`);

      if (response && response.success) {
        // Use the volunteer data from the response
        const volunteerData = Array.isArray(response.data) ? response.data : [];

        // Log the results
        console.log(`Received ${volunteerData.length} volunteers for location ${location}`);

        // Set the filtered volunteers from the response
        setFilteredVolunteers(volunteerData);

        // Log the volunteers found for debugging
        if (volunteerData.length > 0) {
          console.log(`Found ${volunteerData.length} volunteers for location ${location}:`);

          // Log all volunteer locations
          console.log('All volunteer locations:');
          volunteerData.forEach(volunteer => {
            console.log(`- ${volunteer.name}: ${JSON.stringify(volunteer.location || {})}`);
          });
        } else {
          console.warn(`No volunteers found for location ${location}`);
        }

        // If there's a message from the response, log it
        if (response.message) {
          console.log('Response message:', response.message);
        }
      } else {
        console.error('Unexpected response format');

        // Use client-side filtering as a fallback
        if (location) {
          // Filter volunteers by location (case-insensitive)
          const filteredResults = volunteers.filter(v =>
            v.location && v.location.city &&
            v.location.city.toLowerCase().includes(location.toLowerCase())
          );
          setFilteredVolunteers(filteredResults);
          console.log(`Filtered to ${filteredResults.length} volunteers using client-side filtering`);
        } else {
          // If no location filter, show all volunteers
          setFilteredVolunteers(volunteers);
        }
      }
    } catch (error) {
      console.error('Error filtering volunteers by location:', error);

      // Use client-side filtering as a fallback
      if (location) {
        // Filter volunteers by location (case-insensitive)
        const filteredResults = volunteers.filter(v =>
          v.location && v.location.city &&
          v.location.city.toLowerCase().includes(location.toLowerCase())
        );
        setFilteredVolunteers(filteredResults);
        console.log(`Filtered to ${filteredResults.length} volunteers using client-side filtering`);
      } else {
        // If no location filter, show all volunteers
        setFilteredVolunteers(volunteers);
      }
    } finally {
      setVolunteersLoading(false);
    }
  };

  // Helper function for legacy client-side location filtering
  const performLegacyClientSideFiltering = (location) => {
    console.log('Performing legacy client-side filtering as fallback');

    if (!location) {
      // If no location is selected, show all volunteers
      setFilteredVolunteers(volunteers);
      return;
    }

    // Filter volunteers by the selected location with more flexible matching
    const filtered = volunteers.filter(volunteer => {
      if (!volunteer.location) return false;

      const volunteerCity = (volunteer.location.city || '').toLowerCase();
      const volunteerDistrict = (volunteer.location.district || '').toLowerCase();
      const locationLower = location.toLowerCase();

      // More flexible matching - check if location is in city or district
      const matchesCity = volunteerCity.includes(locationLower);
      const matchesDistrict = volunteerDistrict.includes(locationLower);

      // Log for debugging
      console.log(`Legacy filtering volunteer: ${volunteer.name}, City: ${volunteerCity}, District: ${volunteerDistrict}, Location: ${locationLower}, Matches: ${matchesCity || matchesDistrict}`);

      return matchesCity || matchesDistrict;
    });

    setFilteredVolunteers(filtered);
  };

  // Handle closing the assignment modal
  const handleCloseAssignModal = () => {
    setShowAssignModal(false);
    setSelectedIssue(null);
    setSelectedVolunteerId('');
    setAssignmentNote('');
    setAssignmentError('');
    setSelectedDistrict('');
    setSelectedTaluk('');
    setAvailableTaluks([]);
  };

  // Handle submitting the assignment
  const handleSubmitAssignment = async (e) => {
    e.preventDefault();

    // Validate based on assignment mode
    if (assignmentMode === 'single' && !selectedVolunteerId) {
      setAssignmentError('Please select a volunteer');
      return;
    }

    if (assignmentMode === 'group' && (!selectedVolunteerIds || selectedVolunteerIds.length === 0)) {
      setAssignmentError('Please select at least one volunteer');
      return;
    }

    if (!selectedIssue) {
      setAssignmentError('No issue selected');
      return;
    }

    try {
      setAssigningIssue(true);
      setAssignmentError('');

      // Get the issue ID
      let issueId;
      if (selectedIssue._id) {
        issueId = selectedIssue._id;
      } else if (selectedIssue.id) {
        issueId = selectedIssue.id;
      } else {
        throw new Error('Issue ID not found');
      }

      console.log('Assigning issue with ID:', issueId);
      console.log('Selected issue:', selectedIssue);

      let response;
      let volunteerIdsToAssign = [];

      if (assignmentMode === 'single') {
        console.log('Single assignment mode - Selected volunteer:', selectedVolunteerId);
        volunteerIdsToAssign = [selectedVolunteerId];

        // Call the assignIssueToVolunteer function
        response = await assignIssueToVolunteer(issueId, selectedVolunteerId, assignmentNote);
      } else {
        console.log('Group assignment mode - Selected volunteers:', selectedVolunteerIds);
        volunteerIdsToAssign = selectedVolunteerIds;

        // For group assignment, we'll make multiple API calls
        // First, create a promise for each volunteer assignment
        const assignmentPromises = selectedVolunteerIds.map(volunteerId =>
          assignIssueToVolunteer(issueId, volunteerId, assignmentNote)
        );

        // Execute all assignments in parallel
        const responses = await Promise.all(assignmentPromises);

        // Use the first response for UI updates
        response = responses[0];

        // Check if any responses had warnings
        const hasWarnings = responses.some(r => r.warning);
        if (hasWarnings) {
          response.warning = 'Some assignments were stored locally due to network issues.';
        }
      }

      console.log('Assignment response:', response);

      // Update the issue in the local state
      setRecentIssues(prevIssues =>
        prevIssues.map(issue => {
          // Check both _id and id to handle both MongoDB and mock data
          const currentIssueId = issue._id || issue.id;
          const selectedId = selectedIssue._id || selectedIssue.id;

          if (String(currentIssueId) === String(selectedId)) {
            // For UI purposes, we'll just show the first volunteer if it's a group assignment
            const volunteerId = volunteerIdsToAssign[0];
            const volunteer = volunteers.find(v => (v.id || v._id) === volunteerId);
            const volunteerName = volunteer ? volunteer.name : 'Unknown Volunteer';

            // If it's a group assignment, add "(+ X more)" to the name
            const displayName = assignmentMode === 'group' && volunteerIdsToAssign.length > 1
              ? `${volunteerName} (+ ${volunteerIdsToAssign.length - 1} more)`
              : volunteerName;

            return {
              ...issue,
              volunteer: {
                id: volunteerId,
                name: displayName
              },
              status: 'In Progress',
              assignedVolunteers: volunteerIdsToAssign.map(id => {
                const vol = volunteers.find(v => (v.id || v._id) === id);
                return {
                  id,
                  name: vol ? vol.name : 'Unknown Volunteer',
                  status: 'Pending'
                };
              })
            };
          }
          return issue;
        })
      );

      // Show a notification
      let notificationType = 'success';
      let notificationMessage = assignmentMode === 'single'
        ? `Issue assigned to volunteer successfully`
        : `Issue assigned to ${volunteerIdsToAssign.length} volunteers successfully`;

      // Check if there's a warning (which means it was a partial success with local update only)
      if (response.warning) {
        notificationType = 'warning';
        notificationMessage = `${notificationMessage} (locally only due to network issue)`;
      }

      notificationService.showNotification(
        `Issue Assigned`,
        {
          body: notificationMessage,
          type: notificationType
        }
      );

      // Close the modal
      handleCloseAssignModal();
    } catch (error) {
      console.error('Error assigning issue:', error);

      // Handle different types of errors with more specific messages
      if (error.response && error.response.data && error.response.data.error) {
        // API error with specific message
        setAssignmentError(error.response.data.error);
      } else if (error.error) {
        // Custom error object with error property
        setAssignmentError(error.error);
      } else if (error.message) {
        // Error with message property
        setAssignmentError(error.message);
      } else {
        // Generic error
        setAssignmentError('Failed to assign issue. Please try again.');
      }

      // If it's a network error, close the modal immediately and show a notification
      if (error.isNetworkError || (error.originalError && error.originalError.isNetworkError)) {
        // Update the UI anyway to provide better user experience
        setRecentIssues(prevIssues =>
          prevIssues.map(issue => {
            const currentIssueId = issue._id || issue.id;
            const selectedId = selectedIssue._id || selectedIssue.id;

            if (String(currentIssueId) === String(selectedId)) {
              // Find the volunteer name
              const volunteer = volunteers.find(v => (v.id || v._id) === selectedVolunteerId);
              const volunteerName = volunteer ? volunteer.name : 'Unknown Volunteer';

              return {
                ...issue,
                volunteer: {
                  id: selectedVolunteerId,
                  name: volunteerName
                },
                status: 'In Progress'
              };
            }
            return issue;
          })
        );

        // Show a notification about the local update
        notificationService.showNotification(
          `Issue Assigned Locally`,
          {
            body: `Changes will sync when connection is restored.`,
            type: 'warning'
          }
        );

        // Close the modal immediately
        handleCloseAssignModal();
      }
    } finally {
      setAssigningIssue(false);
    }
  };

  // Handle closing the status update modal
  const handleCloseStatusModal = () => {
    setShowStatusModal(false);
    setSelectedIssue(null);
    setNewStatus('');
    setStatusComment('');
    setStatusUpdateError('');
  };

  // Handle submitting the status update
  const handleSubmitStatusUpdate = async (e) => {
    e.preventDefault();

    if (!selectedIssue || !newStatus) {
      setStatusUpdateError('Please select a status');
      return;
    }

    try {
      setUpdatingStatus(true);
      setStatusUpdateError('');

      // Get the issue ID - ensure we're using the correct property
      // MongoDB uses _id, but we might have id in some cases
      let issueId;
      if (selectedIssue._id) {
        issueId = selectedIssue._id;
      } else if (selectedIssue.id) {
        issueId = selectedIssue.id;
      } else {
        throw new Error('Issue ID not found');
      }

      console.log('Updating issue with ID:', issueId);
      console.log('Selected issue:', selectedIssue);

      // Call the updateIssueStatus function with the correct parameters
      const response = await updateIssueStatus(issueId, {
        status: newStatus,
        comment: statusComment
      });

      console.log('Update response:', response);

      // Update the issue in the local state
      setRecentIssues(prevIssues =>
        prevIssues.map(issue => {
          // Check both _id and id to handle both MongoDB and mock data
          const currentIssueId = issue._id || issue.id;
          const selectedId = selectedIssue._id || selectedIssue.id;

          return String(currentIssueId) === String(selectedId)
            ? { ...issue, status: newStatus }
            : issue;
        })
      );

      // Emit the status update via socket
      socketService.emitIssueStatusUpdate(issueId, newStatus, statusComment);

      // Show a notification with admin-specific message - exactly matching the required format
      let notificationType = 'success';
      let notificationMessage = `You have updated the issue to ${newStatus}`;

      // Check if there's a warning (which means it was a partial success with local update only)
      if (response.warning) {
        notificationType = 'warning';
        notificationMessage = `${notificationMessage} (locally only due to network issue)`;
      }

      notificationService.showNotification(
        `Issue Status Updated`,
        {
          body: notificationMessage,
          type: notificationType
        }
      );

      // Close the modal
      handleCloseStatusModal();
    } catch (error) {
      console.error('Error updating issue status:', error);

      // Handle different types of errors with more specific messages
      if (error.response && error.response.data && error.response.data.error) {
        // API error with specific message
        setStatusUpdateError(error.response.data.error);
      } else if (error.error) {
        // Custom error object with error property
        setStatusUpdateError(error.error);
      } else if (error.message) {
        // Error with message property
        setStatusUpdateError(error.message);
      } else {
        // Generic error
        setStatusUpdateError('Failed to update status. Please try again.');
      }

      // If it's a network error, close the modal immediately and show a notification
      if (error.isNetworkError || (error.originalError && error.originalError.isNetworkError)) {
        // Update the UI anyway to provide better user experience
        setRecentIssues(prevIssues =>
          prevIssues.map(issue => {
            const currentIssueId = issue._id || issue.id;
            const selectedId = selectedIssue._id || selectedIssue.id;

            return String(currentIssueId) === String(selectedId)
              ? { ...issue, status: newStatus }
              : issue;
          })
        );

        // Show a notification about the local update
        notificationService.showNotification(
          `Issue Status Updated Locally`,
          {
            body: `Changes will sync when connection is restored.`,
            type: 'warning'
          }
        );

        // Close the modal immediately
        handleCloseStatusModal();
      }
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Handle opening the report modal
  const handleGenerateReport = () => {
    setReportType('unresolved');
    setReportError('');
    setShowReportModal(true);
  };

  // Handle closing the report modal
  const handleCloseReportModal = () => {
    setShowReportModal(false);
    setReportType('unresolved');
    setReportError('');
  };

  // Handle generating the report
  const handleSubmitReport = async (e) => {
    e.preventDefault();

    try {
      setGeneratingReport(true);
      setReportError('');

      // In a real app, this would make an API call to generate the report
      // For demo purposes, we'll use the mock data we already have

      // First, filter by status
      let filteredData = [];
      if (reportType === 'unresolved') {
        // Filter for unresolved issues (Open status)
        filteredData = recentIssues.filter(issue => issue.status === 'Open');
      } else if (reportType === 'inprogress') {
        // Filter for in-progress issues
        filteredData = recentIssues.filter(issue => issue.status === 'In Progress');
      } else if (reportType === 'resolved') {
        // Filter for resolved issues
        filteredData = recentIssues.filter(issue => issue.status === 'Resolved');
      } else if (reportType === 'notresolved') {
        // Filter for not resolved issues (Open or In Progress)
        filteredData = recentIssues.filter(issue =>
          issue.status === 'Open' || issue.status === 'In Progress'
        );
      } else if (reportType === 'all') {
        // Include all issues
        filteredData = [...recentIssues];
      }

      // Then, filter by date range
      if (reportDateRange !== 'all') {
        let startDate, endDate = new Date();

        // Calculate start date based on selected range
        switch (reportDateRange) {
          case 'last15':
            startDate = new Date();
            startDate.setDate(startDate.getDate() - 15);
            break;
          case 'last30':
            startDate = new Date();
            startDate.setDate(startDate.getDate() - 30);
            break;
          case 'last90':
            startDate = new Date();
            startDate.setDate(startDate.getDate() - 90);
            break;
          case 'custom':
            if (!reportStartDate) {
              throw new Error('Please select a start date');
            }
            startDate = new Date(reportStartDate);
            if (reportEndDate) {
              endDate = new Date(reportEndDate);
              // Set to end of day
              endDate.setHours(23, 59, 59, 999);
            }
            break;
          default:
            // Default to last 15 days
            startDate = new Date();
            startDate.setDate(startDate.getDate() - 15);
        }

        // Filter issues by date
        filteredData = filteredData.filter(issue => {
          const issueDate = new Date(issue.date);
          return issueDate >= startDate && issueDate <= endDate;
        });
      }

      setReportData(filteredData);

      // Create a descriptive message about the report
      let statusText = '';
      switch (reportType) {
        case 'unresolved':
          statusText = 'unresolved';
          break;
        case 'inprogress':
          statusText = 'in progress';
          break;
        case 'resolved':
          statusText = 'resolved';
          break;
        case 'notresolved':
          statusText = 'not resolved';
          break;
        case 'all':
          statusText = '';
          break;
      }

      let dateRangeText = '';
      switch (reportDateRange) {
        case 'last15':
          dateRangeText = 'in the last 15 days';
          break;
        case 'last30':
          dateRangeText = 'in the last 30 days';
          break;
        case 'last90':
          dateRangeText = 'in the last 90 days';
          break;
        case 'custom':
          const start = new Date(reportStartDate).toLocaleDateString();
          const end = reportEndDate ? new Date(reportEndDate).toLocaleDateString() : 'today';
          dateRangeText = `from ${start} to ${end}`;
          break;
        case 'all':
          dateRangeText = 'across all time';
          break;
      }

      const notificationMessage = `${filteredData.length} ${statusText} issues found ${dateRangeText}`;

      // Show a notification
      notificationService.showNotification(
        `Report Generated`,
        {
          body: notificationMessage,
          type: 'success'
        }
      );

      // Close the modal
      handleCloseReportModal();
    } catch (error) {
      console.error('Error generating report:', error);
      setReportError(error.message || 'Failed to generate report. Please try again.');
    } finally {
      setGeneratingReport(false);
    }
  };

  // Export report to CSV
  const handleExportReport = () => {
    if (!reportData.length) {
      notificationService.showNotification(
        'No Data to Export',
        {
          body: 'There is no data to export. Please generate a report first.',
          type: 'warning'
        }
      );
      return;
    }

    // Create CSV content
    const headers = ['ID', 'Title', 'Category', 'Status', 'Date', 'Reporter', 'Volunteer', 'Location', 'Urgency'];
    const csvRows = [
      headers.join(','),
      ...reportData.map(issue => [
        issue.id,
        `"${issue.title}"`,
        issue.category,
        issue.status,
        issue.date,
        `"${issue.reporter}"`,
        issue.volunteer ? `"${issue.volunteer.name}"` : 'None',
        `"${issue.location || 'Unknown'}"`,
        issue.urgency || 'Medium'
      ].join(','))
    ];

    const csvContent = csvRows.join('\n');

    // Create a blob and download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    // Create a descriptive filename
    let statusText = '';
    switch (reportType) {
      case 'unresolved':
        statusText = 'unresolved';
        break;
      case 'inprogress':
        statusText = 'inprogress';
        break;
      case 'resolved':
        statusText = 'resolved';
        break;
      case 'notresolved':
        statusText = 'notresolved';
        break;
      case 'all':
        statusText = 'all';
        break;
      default:
        statusText = reportType;
    }

    let dateRangeText = '';
    switch (reportDateRange) {
      case 'last15':
        dateRangeText = 'last15days';
        break;
      case 'last30':
        dateRangeText = 'last30days';
        break;
      case 'last90':
        dateRangeText = 'last90days';
        break;
      case 'custom':
        if (reportStartDate) {
          const start = reportStartDate.replace(/-/g, '');
          const end = reportEndDate ? reportEndDate.replace(/-/g, '') : 'today';
          dateRangeText = `${start}_to_${end}`;
        } else {
          dateRangeText = 'custom';
        }
        break;
      case 'all':
        dateRangeText = 'alltime';
        break;
      default:
        dateRangeText = reportDateRange;
    }

    // Create a temporary link and trigger download
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `issues-report-${statusText}-${dateRangeText}-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Show notification
    notificationService.showNotification(
      'Report Exported',
      {
        body: `${reportData.length} issues exported to CSV successfully.`,
        type: 'success'
      }
    );
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Open':
        return <Badge bg="danger">Open</Badge>;
      case 'In Progress':
        return <Badge bg="warning">In Progress</Badge>;
      case 'Resolved':
        return <Badge bg="success">Resolved</Badge>;
      case 'Under Review':
        return <Badge bg="info">Under Review</Badge>;
      case 'Approved':
        return <Badge bg="primary">Approved</Badge>;
      case 'Implemented':
        return <Badge bg="success">Implemented</Badge>;
      case 'Active':
        return <Badge bg="success">Active</Badge>;
      case 'Inactive':
        return <Badge bg="secondary">Inactive</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Container fluid>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Admin Dashboard</h1>
        <div className="notification-wrapper">
          <NotificationDropdown />
        </div>
      </div>

      {error && <Alert variant="warning" dismissible onClose={() => setError('')}>{error}</Alert>}

      {/* Stats Cards */}
      <Row className="g-4 mb-4">
        {loading ? (
          <Col className="text-center py-5">
            <Spinner animation="border" role="status" variant="primary">
              <span className="visually-hidden">{t('loading')}</span>
            </Spinner>
            <p className="mt-2">{t('loading')}</p>
          </Col>
        ) : (
          <>
            <Col md={3}>
              <Card className="border-0 shadow-sm">
                <Card.Body className="d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 p-3 rounded me-3">
                    <FaUsers className="text-primary fs-3" />
                  </div>
                  <div>
                    <h6 className="mb-0">Total Users</h6>
                    <h3 className="mb-0">{stats.users}</h3>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="border-0 shadow-sm">
                <Card.Body className="d-flex align-items-center">
                  <div className="bg-danger bg-opacity-10 p-3 rounded me-3">
                    <FaExclamationTriangle className="text-danger fs-3" />
                  </div>
                  <div>
                    <h6 className="mb-0">Issues Reported</h6>
                    <h3 className="mb-0">{stats.issues}</h3>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="border-0 shadow-sm">
                <Card.Body className="d-flex align-items-center">
                  <div className="bg-info bg-opacity-10 p-3 rounded me-3">
                    <FaBus className="text-info fs-3" />
                  </div>
                  <div>
                    <h6 className="mb-0">Transport Feedback</h6>
                    <h3 className="mb-0">{stats.feedbacks}</h3>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="border-0 shadow-sm">
                <Card.Body className="d-flex align-items-center">
                  <div className="bg-success bg-opacity-10 p-3 rounded me-3">
                    <FaLeaf className="text-success fs-3" />
                  </div>
                  <div>
                    <h6 className="mb-0">Active Challenges</h6>
                    <h3 className="mb-0">{stats.challenges}</h3>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </>
        )}
      </Row>

      <Tab.Container defaultActiveKey="issues">
        <Row>
          <Col md={2} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-0">
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="issues" className="rounded-0 px-4 py-3">Issues</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="transport" className="rounded-0 px-4 py-3">Transport Feedback</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="users" className="rounded-0 px-4 py-3">Users</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="challenges" className="rounded-0 px-4 py-3">Challenges</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="reviews" className="rounded-0 px-4 py-3">Reviews</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="resources" className="rounded-0 px-4 py-3">Resources</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="events" className="rounded-0 px-4 py-3">Events</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="courses" className="rounded-0 px-4 py-3">Courses</Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Body>
            </Card>
          </Col>

          <Col md={10}>
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <Tab.Content>
                  <Tab.Pane eventKey="issues">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">Recent Issues</h4>
                      <div>
                        <Button variant="outline-primary" className="me-2" onClick={handleGenerateReport}>
                          <FaFileAlt className="me-2" />
                          Generate Report
                        </Button>
                        <Button variant="outline-success" onClick={handleExportReport}>
                          <FaDownload className="me-2" />
                          Export Report
                        </Button>
                      </div>
                    </div>

                    {issuesError && <Alert variant="danger">{issuesError}</Alert>}

                    {issuesLoading ? (
                      <div className="text-center py-5">
                        <Spinner animation="border" role="status" variant="primary">
                          <span className="visually-hidden">Loading...</span>
                        </Spinner>
                        <p className="mt-2">Loading issues...</p>
                      </div>
                    ) : (
                      <Table responsive hover>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Reporter</th>
                            <th>Volunteer</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentIssues.map((issue) => (
                            <tr key={issue.id}>
                              <td>#{issue.id}</td>
                              <td>{issue.title}</td>
                              <td>{issue.category}</td>
                              <td>{getStatusBadge(issue.status)}</td>
                              <td>{issue.date}</td>
                              <td>{issue.reporter}</td>
                              <td>
                                {issue.volunteer ? (
                                  <Badge bg="info" className="d-flex align-items-center">
                                    <FaHandsHelping className="me-1" />
                                    {issue.volunteer.name}
                                  </Badge>
                                ) : (
                                  <Badge bg="secondary">None</Badge>
                                )}
                              </td>
                              <td>
                                <Button variant="outline-primary" size="sm" className="me-2">View</Button>
                                <Button
                                  variant="outline-success"
                                  size="sm"
                                  className="me-2"
                                  onClick={() => handleUpdateStatus(issue)}
                                >
                                  Update Status
                                </Button>
                                {!issue.volunteer && (
                                  <Button
                                    variant="outline-info"
                                    size="sm"
                                    onClick={() => handleAssignIssue(issue)}
                                  >
                                    <FaUserCheck className="me-1" />
                                    Assign
                                  </Button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    )}

                    {reportData.length > 0 && (
                      <div className="mt-4">
                        <h5>Report Results ({reportData.length} issues)</h5>
                        <Table responsive hover className="mt-3">
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Title</th>
                              <th>Category</th>
                              <th>Status</th>
                              <th>Date</th>
                              <th>Reporter</th>
                              <th>Volunteer</th>
                            </tr>
                          </thead>
                          <tbody>
                            {reportData.map((issue) => (
                              <tr key={issue.id}>
                                <td>#{issue.id}</td>
                                <td>{issue.title}</td>
                                <td>{issue.category}</td>
                                <td>{getStatusBadge(issue.status)}</td>
                                <td>{issue.date}</td>
                                <td>{issue.reporter}</td>
                                <td>
                                  {issue.volunteer ? (
                                    <Badge bg="info" className="d-flex align-items-center">
                                      <FaHandsHelping className="me-1" />
                                      {issue.volunteer.name}
                                    </Badge>
                                  ) : (
                                    <Badge bg="secondary">None</Badge>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </div>
                    )}
                  </Tab.Pane>

                  <Tab.Pane eventKey="transport">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">Transport Feedback</h4>
                      <Button variant="outline-primary">View All Feedback</Button>
                    </div>

                    {transportError && <Alert variant="danger">{transportError}</Alert>}

                    {transportLoading ? (
                      <div className="text-center py-5">
                        <Spinner animation="border" role="status" variant="primary">
                          <span className="visually-hidden">Loading...</span>
                        </Spinner>
                        <p className="mt-2">Loading transport feedback...</p>
                      </div>
                    ) : (
                      <Table responsive hover>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Votes</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {transportFeedback.map((feedback) => (
                            <tr key={feedback.id}>
                              <td>#{feedback.id}</td>
                              <td>{feedback.title}</td>
                              <td>{feedback.category}</td>
                              <td>{feedback.votes}</td>
                              <td>{getStatusBadge(feedback.status)}</td>
                              <td>{feedback.date}</td>
                              <td>
                                <Button variant="outline-primary" size="sm" className="me-2">View</Button>
                                <Button variant="outline-success" size="sm">Update</Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    )}
                  </Tab.Pane>

                  <Tab.Pane eventKey="users">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">User Management</h4>
                      <Button variant="outline-primary">Add New User</Button>
                    </div>

                    {usersError && <Alert variant="danger">{usersError}</Alert>}

                    {usersLoading ? (
                      <div className="text-center py-5">
                        <Spinner animation="border" role="status" variant="primary">
                          <span className="visually-hidden">Loading...</span>
                        </Spinner>
                        <p className="mt-2">Loading users...</p>
                      </div>
                    ) : (
                      <Table responsive hover>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Joined</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.map((user) => (
                            <tr key={user._id || user.id}>
                              <td>#{user._id || user.id}</td>
                              <td>
                                {user.name}
                                {user.isVolunteer && (
                                  <Badge bg="info" className="ms-2">
                                    <FaHandsHelping className="me-1" />
                                    Volunteer
                                  </Badge>
                                )}
                              </td>
                              <td>{user.email}</td>
                              <td>{new Date(user.createdAt || user.joined).toLocaleDateString()}</td>
                              <td>
                                {user.isAdmin ? 'Admin' : user.isVolunteer ? 'Volunteer' : 'User'}
                              </td>
                              <td>{getStatusBadge('Active')}</td>
                              <td>
                                <Button variant="outline-primary" size="sm" className="me-2">Edit</Button>
                                <Button variant="outline-danger" size="sm">Deactivate</Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    )}
                  </Tab.Pane>

                  <Tab.Pane eventKey="challenges">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">Sustainable Living Challenges</h4>
                      <Button variant="outline-primary">Create New Challenge</Button>
                    </div>

                    <p className="text-muted">Manage sustainable living challenges here.</p>
                  </Tab.Pane>

                  <Tab.Pane eventKey="reviews">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">Public Service Reviews</h4>
                      <Button variant="outline-primary">View All Reviews</Button>
                    </div>

                    <p className="text-muted">Manage public service reviews here.</p>
                  </Tab.Pane>

                  <Tab.Pane eventKey="resources">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">Resource Sharing</h4>
                      <Button variant="outline-primary">View All Resources</Button>
                    </div>

                    <p className="text-muted">Manage shared resources here.</p>
                  </Tab.Pane>

                  <Tab.Pane eventKey="events">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">Community Events</h4>
                      <Button variant="outline-primary">Create New Event</Button>
                    </div>

                    <p className="text-muted">Manage community events here.</p>
                  </Tab.Pane>

                  <Tab.Pane eventKey="courses">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">Learning Hub Courses</h4>
                      <Button variant="outline-primary">Create New Course</Button>
                    </div>

                    <p className="text-muted">Manage learning hub courses here.</p>
                  </Tab.Pane>
                </Tab.Content>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Tab.Container>

      {/* Status Update Modal */}
      <Modal show={showStatusModal} onHide={handleCloseStatusModal}>
        <Modal.Header closeButton>
          <Modal.Title>Update Issue Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedIssue && (
            <Form onSubmit={handleSubmitStatusUpdate}>
              <Form.Group className="mb-3">
                <Form.Label>Issue</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedIssue.title}
                  disabled
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Current Status</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedIssue.status}
                  disabled
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>New Status</Form.Label>
                <Form.Select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  required
                >
                  <option value="">Select Status</option>
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Comment (Optional)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={statusComment}
                  onChange={(e) => setStatusComment(e.target.value)}
                  placeholder="Add a comment about this status update"
                />
              </Form.Group>

              {statusUpdateError && (
                <Alert variant="danger">{statusUpdateError}</Alert>
              )}

              <div className="d-flex justify-content-end">
                <Button variant="secondary" className="me-2" onClick={handleCloseStatusModal}>
                  Cancel
                </Button>
                <Button
                  variant="success"
                  type="submit"
                  disabled={updatingStatus || !newStatus}
                >
                  {updatingStatus ? 'Updating...' : 'Update Status'}
                </Button>
              </div>
            </Form>
          )}
        </Modal.Body>
      </Modal>

      {/* Report Generation Modal */}
      <Modal show={showReportModal} onHide={handleCloseReportModal}>
        <Modal.Header closeButton>
          <Modal.Title>Generate Issue Report</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {reportError && <Alert variant="danger">{reportError}</Alert>}

          <Form onSubmit={handleSubmitReport}>
            <Form.Group className="mb-3">
              <Form.Label>Report Type</Form.Label>
              <Form.Select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="unresolved">Unresolved Issues (Open)</option>
                <option value="inprogress">In Progress Issues</option>
                <option value="resolved">Resolved Issues</option>
                <option value="notresolved">Not Resolved Issues</option>
                <option value="all">All Issues</option>
              </Form.Select>
              <Form.Text className="text-muted">
                Select the type of report you want to generate.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Date Range</Form.Label>
              <Form.Select
                value={reportDateRange}
                onChange={(e) => setReportDateRange(e.target.value)}
              >
                <option value="last15">Last 15 Days</option>
                <option value="last30">Last 30 Days</option>
                <option value="last90">Last 90 Days</option>
                <option value="custom">Custom Date Range</option>
                <option value="all">All Time</option>
              </Form.Select>
              <Form.Text className="text-muted">
                Select the date range for the report.
              </Form.Text>
            </Form.Group>

            {reportDateRange === 'custom' && (
              <Row className="mb-3">
                <Col>
                  <Form.Group>
                    <Form.Label>Start Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={reportStartDate}
                      onChange={(e) => setReportStartDate(e.target.value)}
                      required={reportDateRange === 'custom'}
                    />
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Group>
                    <Form.Label>End Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={reportEndDate}
                      onChange={(e) => setReportEndDate(e.target.value)}
                    />
                    <Form.Text className="text-muted">
                      Leave blank for current date
                    </Form.Text>
                  </Form.Group>
                </Col>
              </Row>
            )}

            <div className="d-grid gap-2 mt-4">
              <Button
                variant="primary"
                type="submit"
                disabled={generatingReport || (reportDateRange === 'custom' && !reportStartDate)}
              >
                {generatingReport ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                      className="me-2"
                    />
                    Generating...
                  </>
                ) : (
                  <>
                    <FaFileAlt className="me-2" />
                    Generate Report
                  </>
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Volunteer Assignment Modal */}
      <Modal show={showAssignModal} onHide={handleCloseAssignModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {assignmentMode === 'single' ? 'Assign Issue to Volunteer' : 'Assign Issue to Volunteer Group'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedIssue && (
            <Form onSubmit={handleSubmitAssignment}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Issue</Form.Label>
                    <Form.Control
                      type="text"
                      value={selectedIssue.title}
                      disabled
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Category</Form.Label>
                    <Form.Control
                      type="text"
                      value={selectedIssue.category}
                      disabled
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Location</Form.Label>
                    <Form.Control
                      type="text"
                      value={selectedIssue.location}
                      disabled
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Urgency</Form.Label>
                    <Form.Control
                      type="text"
                      value={selectedIssue.urgency || 'Medium'}
                      disabled
                    />
                  </Form.Group>
                </Col>
              </Row>

              <hr className="my-4" />

              <Row className="mb-3">
                <Col>
                  <h5>Volunteer Assignment</h5>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Assignment Mode</Form.Label>
                    <div>
                      <Form.Check
                        inline
                        type="radio"
                        id="single-volunteer"
                        label="Single Volunteer"
                        name="assignmentMode"
                        checked={assignmentMode === 'single'}
                        onChange={() => setAssignmentMode('single')}
                      />
                      <Form.Check
                        inline
                        type="radio"
                        id="volunteer-group"
                        label="Volunteer Group"
                        name="assignmentMode"
                        checked={assignmentMode === 'group'}
                        onChange={() => setAssignmentMode('group')}
                      />
                    </div>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Filter by Location</Form.Label>
                    <Form.Select
                      value={locationFilter}
                      onChange={(e) => handleLocationFilterChange(e.target.value)}
                    >
                      <option value="">All Locations</option>
                      {availableLocations.map((location, index) => (
                        <option key={index} value={location}>{location}</option>
                      ))}
                    </Form.Select>
                    <Form.Text className="text-muted">
                      {locationFilter ?
                        `Showing volunteers in ${locationFilter}` :
                        'Showing volunteers from all locations'}
                    </Form.Text>
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={12}>
                  <h6>Filter by Karnataka Districts and Taluks</h6>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>District</Form.Label>
                    <Form.Select
                      value={selectedDistrict}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                    >
                      <option value="">Select District</option>
                      {karnatakaDistricts.map((district, index) => (
                        <option key={index} value={district}>{district}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Taluk</Form.Label>
                    <Form.Select
                      value={selectedTaluk}
                      onChange={(e) => handleTalukChange(e.target.value)}
                      disabled={!selectedDistrict}
                    >
                      <option value="">Select Taluk</option>
                      {availableTaluks.map((taluk, index) => (
                        <option key={index} value={taluk}>{taluk}</option>
                      ))}
                    </Form.Select>
                    <Form.Text className="text-muted">
                      {selectedDistrict && selectedTaluk ?
                        `Showing volunteers in ${selectedTaluk}, ${selectedDistrict}` :
                        selectedDistrict ?
                          `Showing volunteers in ${selectedDistrict}` :
                          'Select a district to see available taluks'}
                    </Form.Text>
                  </Form.Group>
                </Col>
              </Row>

              {volunteersLoading ? (
                <div className="text-center py-3">
                  <Spinner animation="border" role="status" variant="primary">
                    <span className="visually-hidden">Loading volunteers...</span>
                  </Spinner>
                  <p className="mt-2">Loading volunteers...</p>
                </div>
              ) : assignmentMode === 'single' ? (
                <Form.Group className="mb-3">
                  <Form.Label>Select Volunteer</Form.Label>
                  <Form.Select
                    value={selectedVolunteerId}
                    onChange={(e) => setSelectedVolunteerId(e.target.value)}
                    required={assignmentMode === 'single'}
                  >
                    <option value="">Select a Volunteer</option>
                    {filteredVolunteers.map((volunteer) => (
                      <option key={volunteer.id || volunteer._id} value={volunteer.id || volunteer._id}>
                        {volunteer.name} {volunteer.location?.city ? `(${volunteer.location.city})` : ''}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              ) : (
                <Form.Group className="mb-3">
                  <Form.Label>Select Volunteers</Form.Label>
                  <div className="border rounded p-3" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                    {filteredVolunteers.map((volunteer) => (
                      <Form.Check
                        key={volunteer.id || volunteer._id}
                        type="checkbox"
                        id={`volunteer-${volunteer.id || volunteer._id}`}
                        label={`${volunteer.name} ${volunteer.location?.city ? `(${volunteer.location.city})` : ''}`}
                        checked={selectedVolunteerIds.includes(volunteer.id || volunteer._id)}
                        onChange={(e) => {
                          const volunteerId = volunteer.id || volunteer._id;
                          if (e.target.checked) {
                            setSelectedVolunteerIds([...selectedVolunteerIds, volunteerId]);
                          } else {
                            setSelectedVolunteerIds(selectedVolunteerIds.filter(id => id !== volunteerId));
                          }
                        }}
                      />
                    ))}
                  </div>
                  <Form.Text className="text-muted">
                    {selectedVolunteerIds.length} volunteer{selectedVolunteerIds.length !== 1 ? 's' : ''} selected
                  </Form.Text>
                </Form.Group>
              )}

              <Form.Group className="mb-3">
                <Form.Label>Note for Volunteer{assignmentMode === 'group' ? 's' : ''} (Optional)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={assignmentNote}
                  onChange={(e) => setAssignmentNote(e.target.value)}
                  placeholder={`Add a note for the volunteer${assignmentMode === 'group' ? 's' : ''} about this assignment`}
                />
              </Form.Group>

              {assignmentError && (
                <Alert variant="danger">{assignmentError}</Alert>
              )}

              <div className="d-flex justify-content-end">
                <Button variant="secondary" className="me-2" onClick={handleCloseAssignModal}>
                  Cancel
                </Button>
                <Button
                  variant="success"
                  type="submit"
                  disabled={
                    assigningIssue ||
                    (assignmentMode === 'single' && !selectedVolunteerId) ||
                    (assignmentMode === 'group' && selectedVolunteerIds.length === 0)
                  }
                >
                  {assigningIssue ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                        className="me-2"
                      />
                      Assigning...
                    </>
                  ) : (
                    <>
                      <FaUserCheck className="me-2" />
                      Assign Issue to {assignmentMode === 'group' ? 'Group' : 'Volunteer'}
                    </>
                  )}
                </Button>
              </div>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default AdminDashboardPage;

# Urban Pulse - Urban Issue Reporting Platform UI Concept

This document presents a comprehensive UI concept for the Urban Pulse platform's issue reporting and resolution workflow, focusing on the interaction between users, volunteers, and administrators.

## 1. Issue Reporting Flow

### 1.1 User Reports an Issue

![Issue Reporting Interface](https://i.imgur.com/placeholder1.png)

**Key Features:**
- Clean, intuitive form with fields for:
  - Issue title
  - Category (dropdown: Roads, Lighting, Waste, Parks, Graffiti, Public Transport, Other)
  - Description (with character counter)
  - Location (with map integration)
  - Photo upload
  - Urgency level (Low, Medium, High)
- Real-time validation
- Preview of submission
- Success confirmation with notification that the issue is visible to volunteers and admin

**Technical Implementation:**
- Enhance the existing `IssueReportingPage.jsx` component
- Add urgency field to the `Issue` model
- Ensure real-time updates via socket.io to all dashboards

## 2. Volunteer Management

### 2.1 Volunteer Sign-Up with Location

![Volunteer Sign-Up Interface](https://i.imgur.com/placeholder2.png)

**Key Features:**
- Standard registration form with additional fields:
  - Name, Email, Password
  - **Location field** (mandatory)
    - City dropdown
    - District/Area text field
  - Skills/expertise (optional)
  - Availability preferences (optional)
- Terms of service agreement
- Success confirmation with next steps

**Technical Implementation:**
- Enhance the existing User model to include location and volunteer-specific fields
- Update the registration form for volunteers
- Add validation for the location field

### 2.2 Volunteer Dashboard

![Volunteer Dashboard Interface](https://i.imgur.com/placeholder3.png)

**Key Features:**
- Overview statistics (issues resolved, in progress, etc.)
- Two main tabs:
  1. **Available Issues** - All open issues that can be self-assigned
     - Filterable by category, location, and urgency
     - "Take Up" button for self-assignment
  2. **My Issues** - Issues assigned to or taken up by the volunteer
     - Grouped by status (In Progress, Resolved)
     - Update buttons for each issue
- Notification center with real-time updates
- Map view toggle to see issues geographically

**Technical Implementation:**
- Enhance the existing `VolunteerDashboardPage.jsx`
- Add filtering capabilities based on location
- Implement the self-assignment functionality

## 3. Admin Assignment and Management

### 3.1 Admin Dashboard with Location-Based Assignment

![Admin Dashboard Interface](https://i.imgur.com/placeholder4.png)

**Key Features:**
- Comprehensive overview with statistics and charts
- Issues management section with:
  - Filterable list of all issues
  - Detailed view of each issue
  - **Location-based volunteer assignment**:
    - Select an issue
    - Choose location from dropdown
    - View list of volunteers in that location
    - Select one or multiple volunteers
    - Assign with notification
- Volunteer management section
- Reporting tools

**Technical Implementation:**
- Enhance the existing `AdminDashboardPage.jsx`
- Add location-based filtering of volunteers
- Implement multi-volunteer assignment functionality

### 3.2 Volunteer Notification and Response

![Volunteer Notification Interface](https://i.imgur.com/placeholder5.png)

**Key Features:**
- Push notification for new assignments
- Inbox message with all issue details
- Clear response options:
  - **Accept** button with thumbs up icon
  - **Reject** button with thumbs down icon
- Reason field for rejection (optional)
- Confirmation of response

**Technical Implementation:**
- Enhance the notification system to support assignment notifications
- Add acceptance/rejection functionality to the volunteer dashboard
- Implement real-time updates to the admin dashboard

## 4. Issue Status Updates

### 4.1 Volunteer Status Update Interface

![Volunteer Status Update Interface](https://i.imgur.com/placeholder6.png)

**Key Features:**
- Issue details view
- Status update options:
  - **Resolved** - Issue is fixed (with optional comment and photo)
  - **In Progress** - Actively working (with optional comment)
  - **Not Resolved** - Unable to fix (with required reason)
- Confirmation of update
- History of previous updates

**Technical Implementation:**
- Add "Not Resolved" status to the Issue model
- Enhance the status update functionality in the volunteer dashboard
- Implement real-time updates to all dashboards

### 4.2 Admin Status Update Interface

![Admin Status Update Interface](https://i.imgur.com/placeholder7.png)

**Key Features:**
- Similar to volunteer interface but with additional options:
  - **Open** - Initial or reopened status
  - **In Progress** - Being worked on
  - **Resolved** - Issue is fixed
- Ability to reassign to different volunteers
- Option to add internal notes

**Technical Implementation:**
- Enhance the status update functionality in the admin dashboard
- Add internal notes field to the Issue model
- Implement reassignment functionality

## 5. Reporting (Admin Dashboard)

### 5.1 Report Generation Interface

![Admin Reporting Interface](https://i.imgur.com/placeholder8.png)

**Key Features:**
- Flexible report generation with:
  - **Status filtering** (Open, In Progress, Resolved, Not Resolved)
  - **Date range selection** with preset options:
    - Last 7 days
    - Last 15 days (default/mandatory option)
    - Last 30 days
    - Custom range
  - Location filtering
  - Category filtering
- Visual representation with:
  - Bar charts for status distribution
  - Line charts for trends over time
  - Pie charts for category distribution
  - Map view for geographical distribution
- Export options (CSV, PDF)
- Scheduled report generation

**Technical Implementation:**
- Create a new reporting component for the admin dashboard
- Implement filtering and visualization functionality
- Add export capabilities

## 6. Real-Time Updates

All status changes and assignments will be immediately reflected across all relevant dashboards:
- User who reported the issue
- Volunteer(s) assigned to the issue
- Admin dashboard

**Technical Implementation:**
- Leverage the existing socket.io implementation
- Enhance the notification system to support all required notification types
- Ensure all dashboards subscribe to relevant events

## 7. Mobile Responsiveness

All interfaces will be fully responsive, providing an optimal experience on:
- Desktop computers
- Tablets
- Mobile phones

**Technical Implementation:**
- Use responsive design principles throughout
- Test on multiple device sizes
- Optimize critical workflows for mobile use

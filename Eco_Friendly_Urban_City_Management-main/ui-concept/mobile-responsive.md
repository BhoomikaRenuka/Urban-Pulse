# Mobile Responsive Design

All interfaces in the Urban Pulse platform are designed to be fully responsive, providing an optimal experience across desktop, tablet, and mobile devices. Below are examples of how key interfaces adapt to mobile screens.

## Mobile Issue Reporting

```
┌─────────────────────────┐
│                         │
│  Urban Pulse    🔔 👤   │
│                         │
│  ⚠️ Urban Issue         │
│  Reporting              │
│                         │
│  Report issues like     │
│  potholes, streetlights,│
│  trash problems, and    │
│  more to help improve   │
│  our city.              │
│                         │
│  Report an Issue        │
│                         │
│  Issue Title*           │
│  ┌───────────────────┐  │
│  │Broken Streetlight │  │
│  └───────────────────┘  │
│                         │
│  Category*              │
│  ┌───────────────────┐  │
│  │Lighting        ▼  │  │
│  └───────────────────┘  │
│                         │
│  Description*           │
│  ┌───────────────────┐  │
│  │Streetlight at     │  │
│  │corner of Oak and  │  │
│  │Main is not working│  │
│  │It's been out for 3│  │
│  │days and creates a │  │
│  │safety hazard at   │  │
│  │night.             │  │
│  └───────────────────┘  │
│                         │
│  Location*              │
│  ┌───────────────────┐  │
│  │Corner of Oak      │  │
│  │Street and Main    │  │
│  │Avenue             │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │    🗺️ Map View    │  │
│  │                   │  │
│  │  [Map with        │  │
│  │ draggable marker] │  │
│  │                   │  │
│  └───────────────────┘  │
│                         │
│  Urgency Level*         │
│  ○ Low  ● Medium  ○ High│
│                         │
│  Upload Photo (Optional)│
│  ┌───────────────────┐  │
│  │ 📷 Choose File    │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │  Submit Report    │  │
│  └───────────────────┘  │
│                         │
└─────────────────────────┘
```

## Mobile Volunteer Dashboard

```
┌─────────────────────────┐
│                         │
│  Urban Pulse    🔔 👤   │
│                         │
│  🤝 Volunteer Dashboard │
│                         │
│  ┌─────┐┌─────┐┌─────┐  │
│  │     ││     ││     │  │
│  │Over-││Avail││ My  │  │
│  │view ││Issues││Issue│  │
│  │     ││ (5) ││ (2) │  │
│  └─────┘└─────┘└─────┘  │
│                         │
│  Available Issues       │
│                         │
│  Filters:               │
│  ┌──────────┐           │
│  │Category▼ │           │
│  └──────────┘           │
│  ┌──────────┐           │
│  │Urgency ▼ │           │
│  └──────────┘           │
│  ┌──────────────┐       │
│  │My Location ☑ │       │
│  └──────────────┘       │
│                         │
│  ┌───────────────────┐  │
│  │ ⚠️ Broken         │  │
│  │ Streetlight  HIGH │  │
│  │                   │  │
│  │ Category: Lighting│  │
│  │ Location: Corner  │  │
│  │ of Oak Street and │  │
│  │ Main Avenue       │  │
│  │ Distance: 0.5 km  │  │
│  │ Reported: 2h ago  │  │
│  │                   │  │
│  │ ┌────────┐┌─────┐ │  │
│  │ │View    ││Take │ │  │
│  │ │Details ││ Up  │ │  │
│  │ └────────┘└─────┘ │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │ 🗑️ Overflowing   │  │
│  │ Trash Bin  MEDIUM │  │
│  │                   │  │
│  │ Category: Waste   │  │
│  │ Location: City    │  │
│  │ Park, North       │  │
│  │ Entrance          │  │
│  │ Distance: 1.2 km  │  │
│  │ Reported: 5h ago  │  │
│  │                   │  │
│  │ ┌────────┐┌─────┐ │  │
│  │ │View    ││Take │ │  │
│  │ │Details ││ Up  │ │  │
│  │ └────────┘└─────┘ │  │
│  └───────────────────┘  │
│                         │
│  Load more issues...    │
│                         │
└─────────────────────────┘
```

## Mobile Admin Assignment

```
┌─────────────────────────┐
│                         │
│  Urban Pulse    🔔 👤   │
│                         │
│  Assign Issue:          │
│  Broken Streetlight     │
│                         │
│  Issue Details:         │
│  • Category: Lighting   │
│  • Location: Corner of  │
│    Oak St & Main Ave    │
│  • Reported: 2h ago     │
│  • Status: Open         │
│  • Urgency: High        │
│                         │
│  Select Location:       │
│                         │
│  City                   │
│  ┌───────────────────┐  │
│  │Bangalore       ▼  │  │
│  └───────────────────┘  │
│                         │
│  District/Area          │
│  ┌───────────────────┐  │
│  │Indiranagar     ▼  │  │
│  └───────────────────┘  │
│                         │
│  Available Volunteers:  │
│                         │
│  ☑ John Smith          │
│    0.5 km away         │
│    Skills: Electrical   │
│                         │
│  ☐ Maria Garcia        │
│    1.2 km away         │
│    Skills: Maintenance  │
│                         │
│  ☑ David Wilson        │
│    1.8 km away         │
│    Skills: Electrical,  │
│    plumbing            │
│                         │
│  ☐ Lisa Chen           │
│    2.3 km away         │
│    Skills: Maintenance  │
│                         │
│  ☑ Robert Johnson      │
│    3.1 km away         │
│    Skills: Electrical   │
│                         │
│  Add a note:            │
│  ┌───────────────────┐  │
│  │This is a high     │  │
│  │priority issue     │  │
│  │affecting safety in│  │
│  │a residential area.│  │
│  │Please respond as  │  │
│  │soon as possible.  │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │ Assign to 3       │  │
│  │ Volunteers        │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │      Cancel       │  │
│  └───────────────────┘  │
│                         │
└─────────────────────────┘
```

## Mobile Volunteer Notification

```
┌─────────────────────────┐
│                         │
│  Urban Pulse    🔔 👤   │
│                         │
│  🔔 New Issue           │
│  Assignment             │
│                         │
│  You have been assigned │
│  to an issue by Admin   │
│  User                   │
│                         │
│  Issue: Broken          │
│  Streetlight            │
│                         │
│  Category: Lighting     │
│                         │
│  Location: Corner of    │
│  Oak Street and Main    │
│  Avenue                 │
│                         │
│  Distance: 0.5 km       │
│                         │
│  Reported: 2 hours ago  │
│                         │
│  Urgency: High          │
│                         │
│  Admin Note: This is a  │
│  high priority issue    │
│  affecting safety in a  │
│  residential area.      │
│  Please respond as soon │
│  as possible.           │
│                         │
│  Would you like to      │
│  accept this assignment?│
│                         │
│  ┌───────────────────┐  │
│  │   👍 Accept       │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │   👎 Decline      │  │
│  └───────────────────┘  │
│                         │
│  If you decline, please │
│  provide a reason:      │
│  ┌───────────────────┐  │
│  │                   │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │ View Issue Details│  │
│  └───────────────────┘  │
│                         │
└─────────────────────────┘
```

## Mobile Status Update

```
┌─────────────────────────┐
│                         │
│  Urban Pulse    🔔 👤   │
│                         │
│  Update Issue Status    │
│                         │
│  Issue: Broken          │
│  Streetlight            │
│                         │
│  Category: Lighting     │
│                         │
│  Location: Corner of    │
│  Oak Street and Main    │
│  Avenue                 │
│                         │
│  Reported by: Sarah     │
│  Thompson (2 hours ago) │
│                         │
│  Current Status:        │
│  In Progress            │
│                         │
│  Select New Status:     │
│                         │
│  ○ In Progress          │
│    Still working        │
│                         │
│  ● Resolved             │
│    Issue has been fixed │
│                         │
│  ○ Not Resolved         │
│    Unable to fix        │
│                         │
│  Add a comment:         │
│  ┌───────────────────┐  │
│  │Replaced the broken│  │
│  │bulb and fixed the │  │
│  │wiring issue.      │  │
│  │Streetlight is now │  │
│  │functioning        │  │
│  │properly.          │  │
│  └───────────────────┘  │
│                         │
│  Upload photo:          │
│  ┌───────────────────┐  │
│  │ 📷 Choose File    │  │
│  └───────────────────┘  │
│                         │
│  [Photo preview]        │
│                         │
│  ┌───────────────────┐  │
│  │   Update Status   │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │      Cancel       │  │
│  └───────────────────┘  │
│                         │
└─────────────────────────┘
```

## Mobile Report Generation

```
┌─────────────────────────┐
│                         │
│  Urban Pulse    🔔 👤   │
│                         │
│  Generate Report        │
│                         │
│  Report Type:           │
│  ● Issue Status Report  │
│  ○ Volunteer Performance│
│  ○ Response Time        │
│                         │
│  Filters:               │
│                         │
│  Status:                │
│  ☑ Open                 │
│  ☑ In Progress          │
│  ☑ Resolved             │
│  ☑ Not Resolved         │
│                         │
│  Date Range:            │
│  ○ Last 7 days          │
│  ● Last 15 days         │
│  ○ Last 30 days         │
│  ○ Custom range:        │
│    From:                │
│    ┌──────────┐         │
│    │2023-06-01│         │
│    └──────────┘         │
│    To:                  │
│    ┌──────────┐         │
│    │2023-06-15│         │
│    └──────────┘         │
│                         │
│  Location:              │
│  ┌───────────────────┐  │
│  │All Locations   ▼  │  │
│  └───────────────────┘  │
│                         │
│  Category:              │
│  ┌───────────────────┐  │
│  │All Categories  ▼  │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │  Generate Report  │  │
│  └───────────────────┘  │
│                         │
└─────────────────────────┘
```

## Mobile Report Results

```
┌─────────────────────────┐
│                         │
│  Urban Pulse    🔔 👤   │
│                         │
│  Issue Status Report    │
│  Last 15 days           │
│  (Jun 1-15, 2023)       │
│                         │
│  Summary:               │
│  • Total Issues: 28     │
│  • Open: 5 (18%)        │
│  • In Progress: 8 (29%) │
│  • Resolved: 12 (43%)   │
│  • Not Resolved: 3 (10%)│
│  • Avg Resolution:      │
│    2.3 days             │
│                         │
│  ┌───────────────────┐  │
│  │                   │  │
│  │ [Bar Chart:       │  │
│  │  Issues by Status]│  │
│  │                   │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │                   │  │
│  │ [Line Chart:      │  │
│  │  Issues Over Time]│  │
│  │                   │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │                   │  │
│  │ [Pie Chart:       │  │
│  │  Issues by        │  │
│  │  Category]        │  │
│  │                   │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │                   │  │
│  │ [Map: Geographic  │  │
│  │  Distribution]    │  │
│  │                   │  │
│  └───────────────────┘  │
│                         │
│  Top Volunteers:        │
│  1. John Smith - 5      │
│  2. Maria Garcia - 3    │
│  3. David Wilson - 2    │
│                         │
│  ┌───────────────────┐  │
│  │  Export as CSV    │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │  Export as PDF    │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │  Print Report     │  │
│  └───────────────────┘  │
│                         │
└─────────────────────────┘
```

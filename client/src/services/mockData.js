// High-fidelity mock complaints database for CiviQ

export const MOCK_COMPLAINTS = [
  {
    id: "CIV-8921",
    title: "Severe Road Pothole & Damaged Asphalt",
    description: "A large, deep pothole has formed in the center of the lane. It is about 2 feet wide and 6 inches deep, causing cars to swerve dangerously into the oncoming lane. Several drivers have reported tire damage. Needs immediate resurfacing.",
    category: "Infrastructure",
    status: "in_progress",
    priority: "critical",
    location: {
      lat: 37.7845,
      lng: -122.4082,
      address: "850 Mission St, San Francisco, CA 94103",
      district: "District 5"
    },
    reporter: {
      name: "Marcus Aurelius",
      email: "marcus@rome.org",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
    },
    officer: {
      name: "Inspector Evelyn Carter",
      department: "Road Maintenance & Public Works",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
    },
    dateReported: "2026-07-06T08:15:00Z",
    dateUpdated: "2026-07-07T11:45:00Z",
    images: [
      "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=800&q=80"
    ],
    aiAnalysis: {
      confidence: 0.97,
      class: "Major Pothole / Asphalt Failure",
      suggestedDepartment: "Road Maintenance Division",
      urgencyRating: 92,
      autoTags: ["Road Hazard", "Traffic Safety", "Asphalt Repair", "Suspension Risk"],
      suggestedAction: "Assign road crew for emergency cold patch repair within 12 hours.",
      autoDraftResponse: "CiviQ's AI has verified this report as an Infrastructure Hazard. Based on size and traffic risk, priority has been escalated to Critical. The Road Maintenance Division has been notified, and Inspector Evelyn Carter has been dispatched to supervise the repairs."
    },
    timeline: [
      {
        id: "t1",
        title: "Report Created",
        description: "Citizen reported the pothole via the CiviQ mobile app.",
        timestamp: "2026-07-06T08:15:00Z",
        status: "reported"
      },
      {
        id: "t2",
        title: "AI Triage Completed",
        description: "CiviQ AI scanned the photo, extracted location tags, classified the category as Infrastructure, and escalated priority to Critical.",
        timestamp: "2026-07-06T08:16:00Z",
        status: "triaged"
      },
      {
        id: "t3",
        title: "Officer Dispatched",
        description: "Road Maintenance Division approved the AI suggestion and assigned Evelyn Carter.",
        timestamp: "2026-07-06T10:30:00Z",
        status: "in_progress"
      },
      {
        id: "t4",
        title: "Site Inspection",
        description: "Inspector Carter marked the hazard with cones and scheduled patching crew for July 7.",
        timestamp: "2026-07-07T11:45:00Z",
        status: "in_progress"
      }
    ],
    comments: [
      {
        id: "c1",
        sender: "Marcus Aurelius",
        role: "citizen",
        message: "Almost popped a tire this morning! Thank you for the quick response.",
        timestamp: "2026-07-06T08:20:00Z",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
      },
      {
        id: "c2",
        sender: "CiviQ AI",
        role: "ai",
        message: "Emergency notice generated. Due to high speed swerving risks on Mission St, this ticket has been routed straight to the priority maintenance queue.",
        timestamp: "2026-07-06T08:16:10Z",
        avatar: null
      },
      {
        id: "c3",
        sender: "Inspector Evelyn Carter",
        role: "officer",
        message: "I've inspected the site. The potholes are deep and run across two lanes. We've placed warning signs. Patching truck is arriving tomorrow morning at 8:00 AM.",
        timestamp: "2026-07-07T11:50:00Z",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
      }
    ],
    officerNotes: "Private Log: Asphalt core integrity seems compromised. Requires temporary asphalt patch tomorrow, but should be listed for complete lane resurfacing in the Q3 municipal budget."
  },
  {
    id: "CIV-1042",
    title: "Overflowing Garbage and Illegal Dumping",
    description: "Several large bags of trash, broken furniture, and construction waste have been dumped on the sidewalk next to the public park. It is blocking pedestrian access and attracting stray animals.",
    category: "Sanitation",
    status: "reported",
    priority: "medium",
    location: {
      lat: 37.7712,
      lng: -122.4285,
      address: "Duboce Park, 54 Duboce Ave, San Francisco, CA 94102",
      district: "District 8"
    },
    reporter: {
      name: "Chloe Vance",
      email: "chloe@vance.io",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
    },
    officer: null,
    dateReported: "2026-07-07T09:00:00Z",
    dateUpdated: "2026-07-07T09:05:00Z",
    images: [
      "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80"
    ],
    aiAnalysis: {
      confidence: 0.94,
      class: "Illegal Waste Dumping / Public Litter",
      suggestedDepartment: "Sanitation & Waste Management",
      urgencyRating: 58,
      autoTags: ["Litter", "Sanitation", "Obstruction", "Public Health"],
      suggestedAction: "Dispatch a bulk debris collection truck to Duboce Park sidewalk.",
      autoDraftResponse: "CiviQ's AI has triaged your report. The issue is classified as Sanitation (Illegal Dumping). A request has been forwarded to the Environmental Health Department to dispatch a clearance team. Estimated pickup time: 24 hours."
    },
    timeline: [
      {
        id: "t1",
        title: "Report Created",
        description: "Citizen reported dumping adjacent to Duboce Park.",
        timestamp: "2026-07-07T09:00:00Z",
        status: "reported"
      },
      {
        id: "t2",
        title: "AI Triage Completed",
        description: "AI classified image as rubbish dumping, assigned Sanitation category, and set priority to Medium.",
        timestamp: "2026-07-07T09:02:00Z",
        status: "triaged"
      }
    ],
    comments: [
      {
        id: "c1",
        sender: "Chloe Vance",
        role: "citizen",
        message: "This is right next to the children's playground. Hope it gets cleared soon.",
        timestamp: "2026-07-07T09:05:00Z",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
      }
    ],
    officerNotes: ""
  },
  {
    id: "CIV-3345",
    title: "Broken Traffic Signal at Busy Intersection",
    description: "The traffic light at the corner of Broadway and Columbus Ave is completely dead. This is a highly populated pedestrian intersection and is causing severe gridlock and near-miss accidents.",
    category: "Safety",
    status: "in_progress",
    priority: "critical",
    location: {
      lat: 37.7978,
      lng: -122.4069,
      address: "Broadway & Columbus Ave, San Francisco, CA 94133",
      district: "District 3"
    },
    reporter: {
      name: "David Chen",
      email: "david@chen.cc",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
    },
    officer: {
      name: "Sgt. Robert Vance",
      department: "Traffic Operations & Transit Police",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
    },
    dateReported: "2026-07-07T12:00:00Z",
    dateUpdated: "2026-07-07T12:30:00Z",
    images: [
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=800&q=80"
    ],
    aiAnalysis: {
      confidence: 0.99,
      class: "Traffic Signal Outage",
      suggestedDepartment: "Municipal Transportation Agency (SFMTA)",
      urgencyRating: 98,
      autoTags: ["Traffic Hazard", "Signal Failure", "Accident Risk", "Transit Delay"],
      suggestedAction: "Alert SFMTA Emergency Signal Operations & Dispatch police officer for traffic control.",
      autoDraftResponse: "CiviQ AI has classified this as an Emergency Safety Outage. Urgency rating is 98/100. Transit police and SFMTA engineering crews have been dispatched to manage traffic and replace the control panel."
    },
    timeline: [
      {
        id: "t1",
        title: "Report Created",
        description: "Citizen reported dead signal on Broadway.",
        timestamp: "2026-07-07T12:00:00Z",
        status: "reported"
      },
      {
        id: "t2",
        title: "AI Urgent Triage",
        description: "AI identified total signal blackout. Flagged as Critical Priority. Triggered immediate agency webhook.",
        timestamp: "2026-07-07T12:01:00Z",
        status: "triaged"
      },
      {
        id: "t3",
        title: "Transit Police Deployed",
        description: "Sgt. Robert Vance assigned to intersection for active manual traffic direction.",
        timestamp: "2026-07-07T12:15:00Z",
        status: "in_progress"
      },
      {
        id: "t4",
        title: "Engineering Team Dispatched",
        description: "SFMTA signal repair truck on route.",
        timestamp: "2026-07-07T12:30:00Z",
        status: "in_progress"
      }
    ],
    comments: [
      {
        id: "c1",
        sender: "David Chen",
        role: "citizen",
        message: "Traffic is backing up all the way into the tunnel. Need transit control here ASAP before a crash happens.",
        timestamp: "2026-07-07T12:03:00Z",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
      },
      {
        id: "c2",
        sender: "CiviQ AI",
        role: "ai",
        message: "Emergency Response Notification: Local dispatch has confirmed officers are on the way. Please stay alert if driving through the intersection.",
        timestamp: "2026-07-07T12:04:00Z",
        avatar: null
      }
    ],
    officerNotes: "Private Log: Signal box has experienced a local grid surge, blowing out the main switch relays. Signal crew is installing backup relays. Vance directing traffic until repairs are complete."
  },
  {
    id: "CIV-2415",
    title: "Broken Streetlight on 18th Street",
    description: "The streetlight in front of the community center is dark, leaving the entire stretch of road and sidewalk in pitch darkness. Residents feel unsafe walking home from the bus stop at night.",
    category: "Utilities",
    status: "resolved",
    priority: "low",
    location: {
      lat: 37.7618,
      lng: -122.4215,
      address: "3555 18th St, San Francisco, CA 94110",
      district: "District 9"
    },
    reporter: {
      name: "Elena Rostova",
      email: "elena@rostova.com",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80"
    },
    officer: {
      name: "Inspector Alex Mercer",
      department: "Municipal Lighting",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80"
    },
    dateReported: "2026-07-04T21:40:00Z",
    dateUpdated: "2026-07-05T16:20:00Z",
    images: [
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80"
    ],
    aiAnalysis: {
      confidence: 0.91,
      class: "Streetlight Outage",
      suggestedDepartment: "Bureau of Street Lighting",
      urgencyRating: 35,
      autoTags: ["Lighting", "Dark Spot", "Public Safety", "Utility Repair"],
      suggestedAction: "Schedule bulb replacement and sensor diagnostic.",
      autoDraftResponse: "CiviQ AI has classified your issue as Utilities (Streetlight Outage). It has been added to the lighting maintenance queue. Estimated resolution: 48 hours."
    },
    timeline: [
      {
        id: "t1",
        title: "Report Created",
        description: "Citizen reported dark streetlight.",
        timestamp: "2026-07-04T21:40:00Z",
        status: "reported"
      },
      {
        id: "t2",
        title: "AI Triage Completed",
        description: "Classified as utility streetlight outage, prioritized Low.",
        timestamp: "2026-07-04T21:42:00Z",
        status: "triaged"
      },
      {
        id: "t3",
        title: "Work Order Issued",
        description: "Bureau of Street Lighting assigned Alex Mercer to replace the fixture bulb.",
        timestamp: "2026-07-05T08:00:00Z",
        status: "in_progress"
      },
      {
        id: "t4",
        title: "Resolved",
        description: "Streetlight bulb replaced with high-efficiency LED fixture. Checked and verified functional.",
        timestamp: "2026-07-05T16:20:00Z",
        status: "resolved"
      }
    ],
    comments: [
      {
        id: "c1",
        sender: "Elena Rostova",
        role: "citizen",
        message: "Thank you, it's so much brighter and safer now!",
        timestamp: "2026-07-05T17:00:00Z",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80"
      }
    ],
    officerNotes: "Private Log: Bulb replaced with standard municipal 150W LED array. Photocell sensor cleaned and confirmed responsive."
  },
  {
    id: "CIV-5091",
    title: "Burst Water Main Flooding Street",
    description: "Clean water is gushing out of the sidewalk on Guerrero St, creating a fast-running stream down the gutter. Water pressure in neighboring residential buildings has dropped completely.",
    category: "Utilities",
    status: "in_progress",
    priority: "critical",
    location: {
      lat: 37.7542,
      lng: -122.4241,
      address: "1025 Guerrero St, San Francisco, CA 94110",
      district: "District 9"
    },
    reporter: {
      name: "Arthur Pendragon",
      email: "arthur@camelot.net",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80"
    },
    officer: {
      name: "Inspector Evelyn Carter",
      department: "Water & Sewer Operations",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
    },
    dateReported: "2026-07-07T14:10:00Z",
    dateUpdated: "2026-07-07T14:40:00Z",
    images: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
    ],
    aiAnalysis: {
      confidence: 0.98,
      class: "Water Main Break / Severe Flooding",
      suggestedDepartment: "San Francisco Public Utilities Commission (SFPUC)",
      urgencyRating: 95,
      autoTags: ["Water Main", "Flooding", "Resource Waste", "Low Pressure"],
      suggestedAction: "Alert water operations crew for emergency valve isolation.",
      autoDraftResponse: "CiviQ AI has classified this as a Critical Utilities Emergency. Main water operations are dispatched to isolate the leaking main on Guerrero St. Local service disruptions are expected."
    },
    timeline: [
      {
        id: "t1",
        title: "Report Created",
        description: "Citizen reported severe water leak on Guerrero St.",
        timestamp: "2026-07-07T14:10:00Z",
        status: "reported"
      },
      {
        id: "t2",
        title: "AI Triage Completed",
        description: "Urgent classification: Water Main Break. Routed directly to SFPUC Emergency Desk.",
        timestamp: "2026-07-07T14:11:00Z",
        status: "triaged"
      },
      {
        id: "t3",
        title: "Emergency Dispatch",
        description: "Inspector Evelyn Carter and repair crew assigned. Dispatched to isolate control valves.",
        timestamp: "2026-07-07T14:30:00Z",
        status: "in_progress"
      }
    ],
    comments: [],
    officerNotes: "Private Log: Crew is closing the local 12-inch isolation valves to stop flow. Water services will be shut off for Guerrero St blocks 20 to 24 during excavation and clamp fitting."
  }
];

// Helper functions for complaint manipulation
export const getComplaints = () => {
  const localData = localStorage.getItem("civiq-complaints");
  if (!localData) {
    localStorage.setItem("civiq-complaints", JSON.stringify(MOCK_COMPLAINTS));
    return MOCK_COMPLAINTS;
  }
  return JSON.parse(localData);
};

export const getComplaintById = (id) => {
  const complaints = getComplaints();
  return complaints.find(c => c.id === id);
};

export const addComplaint = (newComplaint) => {
  const complaints = getComplaints();
  const complaint = {
    id: `CIV-${Math.floor(1000 + Math.random() * 9000)}`,
    dateReported: new Date().toISOString(),
    dateUpdated: new Date().toISOString(),
    timeline: [
      {
        id: "t1",
        title: "Report Created",
        description: "Citizen reported the issue via the CiviQ web portal.",
        timestamp: new Date().toISOString(),
        status: "reported"
      }
    ],
    comments: [],
    officerNotes: "",
    officer: null,
    ...newComplaint
  };

  // Simulate AI Scan Triage if not present
  if (!complaint.aiAnalysis) {
    const categoriesMap = {
      "Infrastructure": { class: "General Asphalt Damage", department: "Road Maintenance", urgency: 45, tags: ["Pothole", "Street Maintenance"] },
      "Safety": { class: "Pedestrian Hazard", department: "Public Safety Division", urgency: 75, tags: ["Safety", "Urgent Concern"] },
      "Sanitation": { class: "Sidewalk Waste Obstruction", department: "Sanitation Division", urgency: 50, tags: ["Rubbish", "Sanitation"] },
      "Utilities": { class: "Utility Grid Concern", department: "Utilities Commission", urgency: 60, tags: ["Utilities", "Service Interruption"] },
      "Traffic": { class: "Traffic Sign/Flow Obstruction", department: "Transit Operations", urgency: 55, tags: ["Traffic", "Congestion"] }
    };
    const details = categoriesMap[complaint.category] || { class: "General Inquiry", department: "General Operations", urgency: 20, tags: ["General"] };

    complaint.aiAnalysis = {
      confidence: 0.88,
      class: details.class,
      suggestedDepartment: details.department,
      urgencyRating: details.urgency,
      autoTags: details.tags,
      suggestedAction: "Triage ticket and assign to field inspector.",
      autoDraftResponse: `CiviQ AI has classified this issue under ${complaint.category}. A ticket has been created and is awaiting departmental supervisor dispatch.`
    };

    complaint.timeline.push({
      id: "t2",
      title: "AI Triage Completed",
      description: `AI classified image and description as ${details.class}. Priority set to ${complaint.priority || 'medium'}.`,
      timestamp: new Date().toISOString(),
      status: "triaged"
    });
    complaint.status = "triaged";
  }

  complaints.unshift(complaint);
  localStorage.setItem("civiq-complaints", JSON.stringify(complaints));
  return complaint;
};

export const updateComplaint = (id, updates) => {
  const complaints = getComplaints();
  const index = complaints.findIndex(c => c.id === id);
  if (index !== -1) {
    const updated = {
      ...complaints[index],
      ...updates,
      dateUpdated: new Date().toISOString()
    };
    
    // Check if status changed, add to timeline
    if (updates.status && updates.status !== complaints[index].status) {
      const statusMap = {
        "triaged": "AI Triaged & Categorized",
        "in_progress": "Officer Dispatched / Action Underway",
        "resolved": "Issue Resolved & Closed"
      };
      
      updated.timeline.push({
        id: `t-${Date.now()}`,
        title: statusMap[updates.status] || `Status updated to ${updates.status}`,
        description: updates.statusDescription || `Officer updated the complaint status.`,
        timestamp: new Date().toISOString(),
        status: updates.status
      });
    }

    complaints[index] = updated;
    localStorage.setItem("civiq-complaints", JSON.stringify(complaints));
    return updated;
  }
  return null;
};

export const addComment = (complaintId, commentText, senderName = "Citizen", role = "citizen", avatar = null) => {
  const complaints = getComplaints();
  const index = complaints.findIndex(c => c.id === complaintId);
  if (index !== -1) {
    const newComment = {
      id: `c-${Date.now()}`,
      sender: senderName,
      role: role,
      message: commentText,
      timestamp: new Date().toISOString(),
      avatar: avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"
    };
    complaints[index].comments.push(newComment);
    localStorage.setItem("civiq-complaints", JSON.stringify(complaints));
    return newComment;
  }
  return null;
};

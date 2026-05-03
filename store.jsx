const { createContext, useContext, useState, useEffect } = React;

// --- MOCK INITIAL DATA ---
const initialInventory = [
  { id: 'p1', name: 'Zolo Liberty', area: 'Koramangala', priceMin: 8000, priceMax: 15000, availableBeds: 12, roomTypes: ['single', 'double'] },
  { id: 'p2', name: 'Stanza Living', area: 'HSR', priceMin: 10000, priceMax: 18000, availableBeds: 5, roomTypes: ['single'] },
  { id: 'p3', name: 'Colive Sunrise', area: 'HSR', priceMin: 6000, priceMax: 12000, availableBeds: 20, roomTypes: ['double', 'triple'] },
  { id: 'p4', name: 'Nestaway Heights', area: 'Koramangala', priceMin: 12000, priceMax: 22000, availableBeds: 2, roomTypes: ['single'] },
];

const initialUsers = [
  { id: 'u1', name: 'Alice (Flow Ops - HSR)', role: 'Flow Ops', assignedArea: 'HSR' },
  { id: 'u2', name: 'Bob (Flow Ops - Koramangala)', role: 'Flow Ops', assignedArea: 'Koramangala' },
  { id: 'u3', name: 'Charlie (TCM - HSR)', role: 'TCM', assignedArea: 'HSR' },
  { id: 'u4', name: 'Diana (TCM - Koramangala)', role: 'TCM', assignedArea: 'Koramangala' },
  { id: 'u5', name: 'Eve (HR/Admin)', role: 'HR', assignedArea: 'All' },
  { id: 'u6', name: 'Frank (Owner)', role: 'Owner', assignedArea: 'All' }
];

const pipelineStages = [
  'New Lead', 'Parsed', 'Inventory Matched', 'Tour Scheduled', 'Tour Done', 'Booked', 'Lost'
];

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

// --- MATCHING ENGINE ---
export const calculateMatchScore = (lead, property) => {
  let score = 0;
  let reasons = [];

  // Area Match
  if (lead.preferredArea && lead.preferredArea.toLowerCase() === property.area.toLowerCase()) {
    score += 50;
    reasons.push('Exact Area Match');
  } else if (lead.preferredArea) {
    // Basic nearby logic (mock)
    score += 10;
    reasons.push('Different Area');
  }

  // Budget Fit
  if (lead.budget) {
    if (lead.budget >= property.priceMin && lead.budget <= property.priceMax) {
      score += 30;
      reasons.push('Within Budget');
    } else if (lead.budget >= property.priceMin * 0.8) {
      score += 15; // Slightly above budget but manageable
      reasons.push('Slightly Over Budget');
    }
  }

  // Room Type Fit
  if (lead.roomType && property.roomTypes.includes(lead.roomType.toLowerCase())) {
    score += 20;
    reasons.push(`${lead.roomType} room available`);
  }

  return { score, reasons };
};

export const StoreProvider = ({ children }) => {
  const [inventory, setInventory] = useState(initialInventory);
  const [leads, setLeads] = useState([]);
  const [tours, setTours] = useState([]);
  const [activeUser, setActiveUser] = useState(initialUsers[0]);

  // Actions
  const addLead = (leadData) => {
    // 3. DUPLICATE LEAD HANDLING
    const existingLead = leads.find(l => l.phone === leadData.phone);
    if (existingLead) {
      return { duplicate: true, lead: existingLead };
    }

    const newLead = {
      id: `L-${Date.now()}`,
      ...leadData,
      status: 'New Lead',
      createdAt: new Date().toISOString()
    };
    
    setLeads([...leads, newLead]);
    return { duplicate: false, lead: newLead };
  };

  const updateLeadStatus = (leadId, newStatus) => {
    setLeads(leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const scheduleTour = (leadId, propertyId, date, time) => {
    const newTour = {
      id: `T-${Date.now()}`,
      leadId,
      propertyId,
      date,
      time,
      status: 'scheduled',
      outcome: null
    };
    setTours([...tours, newTour]);
    
    // 4. PIPELINE AUTOMATION
    updateLeadStatus(leadId, 'Tour Scheduled');
  };

  const completeTour = (tourId, outcome, notes) => {
    setTours(tours.map(t => t.id === tourId ? { ...t, status: 'done', outcome, notes } : t));
    
    // Auto pipeline update
    const tour = tours.find(t => t.id === tourId);
    if (tour) {
      if (outcome === 'Booked') updateLeadStatus(tour.leadId, 'Booked');
      else if (outcome === 'Lost') updateLeadStatus(tour.leadId, 'Lost');
      else updateLeadStatus(tour.leadId, 'Tour Done'); // Follow up
    }
  };

  const getMatchedInventory = (lead) => {
    const scored = inventory.map(prop => {
      const { score, reasons } = calculateMatchScore(lead, prop);
      return { ...prop, matchScore: score, matchReasons: reasons };
    }).filter(p => p.matchScore > 0);
    
    // Sort descending
    return scored.sort((a, b) => b.matchScore - a.matchScore);
  };

  const store = {
    inventory, setInventory,
    leads, setLeads, addLead, updateLeadStatus,
    tours, setTours, scheduleTour, completeTour,
    users: initialUsers,
    activeUser, setActiveUser,
    getMatchedInventory,
    pipelineStages
  };

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
};

const { useEffect, useState } = React;

const Coach = () => {
  const { leads, inventory, tours, activeUser } = useStore();
  const [suggestion, setSuggestion] = useState('');

  useEffect(() => {
    // Generate smart suggestion based on state
    const actionRequiredLeads = leads.filter(l => 
      ['New Lead', 'Parsed', 'Inventory Matched'].includes(l.status) &&
      (activeUser.assignedArea === 'All' || l.preferredArea === activeUser.assignedArea)
    );

    const pendingTours = tours.filter(t => t.status === 'scheduled');

    let newSuggestion = '';

    if (activeUser.role === 'Flow Ops') {
      if (actionRequiredLeads.length > 0) {
        newSuggestion = `🎯 You have ${actionRequiredLeads.length} leads waiting. Schedule tours to clear your pipeline!`;
      } else {
        newSuggestion = `✨ Pipeline is clear! Great job handling all leads.`;
      }
    } else if (activeUser.role === 'TCM') {
      if (pendingTours.length > 0) {
        newSuggestion = `🚀 You have ${pendingTours.length} high-intent tours today. Focus on the closing checklist!`;
      } else {
        newSuggestion = `☕ No tours scheduled for you yet.`;
      }
    } else if (activeUser.role === 'HR') {
      const unusedBeds = inventory.reduce((acc, p) => acc + p.availableBeds, 0);
      newSuggestion = `⚠️ System shows ${unusedBeds} unused beds across inventory. Run marketing campaigns for top-of-funnel leads.`;
    }

    setSuggestion(newSuggestion);
  }, [leads, inventory, tours, activeUser]);

  if (!suggestion || activeUser.role === 'Owner') return null;

  return (
    <div className="coach-panel">
      <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px'}}>
        <div style={{width: '8px', height: '8px', backgroundColor: 'var(--primary-color)', borderRadius: '50%', animation: 'pulse 2s infinite'}}></div>
        <strong style={{fontSize: '12px', textTransform: 'uppercase', color: 'var(--primary-color)'}}>Ops Coach</strong>
      </div>
      <p style={{fontSize: '13px', margin: 0}}>{suggestion}</p>
      
      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.4); }
          70% { box-shadow: 0 0 0 6px rgba(79, 70, 229, 0); }
          100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
        }
      `}</style>
    </div>
  );
};

const { useState } = React;

const TcmDashboard = () => {
  const { tours, leads, inventory, activeUser, completeTour, getMatchedInventory } = useStore();
  const [checklist, setChecklist] = useState({});

  // Filter tours assigned to my area (infer via property area)
  const myTours = tours.filter(t => {
    if (activeUser.assignedArea === 'All') return true;
    const prop = inventory.find(p => p.id === t.propertyId);
    return prop && prop.area === activeUser.assignedArea;
  });

  const pendingTours = myTours.filter(t => t.status === 'scheduled');
  const completedTours = myTours.filter(t => t.status === 'done');

  const handleToggleCheck = (tourId, step) => {
    setChecklist(prev => ({
      ...prev,
      [tourId]: { ...(prev[tourId] || {}), [step]: !prev[tourId]?.[step] }
    }));
  };

  const handleOutcome = (tourId, outcome) => {
    completeTour(tourId, outcome, 'Marked by TCM');
  };

  return (
    <div className="grid gap-4">
      <div className="flex justify-between items-center">
        <h2>TCM Dashboard <span className="badge badge-blue">{activeUser.assignedArea}</span></h2>
      </div>

      <div className="card">
        <h3>Today's Scheduled Tours ({pendingTours.length})</h3>
        {pendingTours.length === 0 && <p className="text-muted">No pending tours for your area.</p>}

        <div className="grid gap-4" style={{marginTop: '16px'}}>
          {pendingTours.map(tour => {
            const lead = leads.find(l => l.id === tour.leadId);
            const property = inventory.find(p => p.id === tour.propertyId);
            
            // Re-run match to show WHY it fits
            const matchDetails = lead && property ? calculateMatchScore(lead, property) : { score: 0, reasons: [] };

            if (!lead || !property) return null;

            return (
              <div key={tour.id} style={{padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px'}}>
                <div className="flex justify-between" style={{marginBottom: '16px'}}>
                  <div>
                    <h4 style={{marginBottom: '4px'}}>{lead.name} • <span className="text-muted">{lead.phone}</span></h4>
                    <div className="text-muted" style={{fontSize: '14px'}}>
                      Visiting <strong>{property.name}</strong> at {tour.time}
                    </div>
                  </div>
                  <div>
                    <span className="badge badge-yellow">High Intent</span>
                  </div>
                </div>

                <div className="grid grid-2" style={{gap: '24px'}}>
                  {/* Property Fit Summary */}
                  <div style={{backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px'}}>
                    <div className="text-muted" style={{fontSize: '11px', textTransform: 'uppercase', marginBottom: '8px'}}>Pitching Guide</div>
                    <ul style={{paddingLeft: '20px', fontSize: '13px'}}>
                      {matchDetails.reasons.map((r, i) => (
                        <li key={i} style={{marginBottom: '4px'}}><strong>{r}</strong></li>
                      ))}
                      <li>Budget: {lead.budget ? `₹${lead.budget}` : 'Any'} vs Prop: ₹{property.priceMin}</li>
                    </ul>
                  </div>

                  {/* Closing Checklist */}
                  <div>
                    <div className="text-muted" style={{fontSize: '11px', textTransform: 'uppercase', marginBottom: '8px'}}>Closing Checklist</div>
                    <label style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '14px'}}>
                      <input type="checkbox" checked={checklist[tour.id]?.arrived || false} onChange={() => handleToggleCheck(tour.id, 'arrived')} />
                      Client Arrived
                    </label>
                    <label style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '14px'}}>
                      <input type="checkbox" checked={checklist[tour.id]?.shown || false} onChange={() => handleToggleCheck(tour.id, 'shown')} />
                      Shown {property.roomTypes.join('/')} Room
                    </label>
                    <label style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', fontSize: '14px'}}>
                      <input type="checkbox" checked={checklist[tour.id]?.objections || false} onChange={() => handleToggleCheck(tour.id, 'objections')} />
                      Handled Price Objections
                    </label>

                    <div className="flex gap-2">
                      <button className="btn btn-primary" style={{backgroundColor: 'var(--success-color)'}} onClick={() => handleOutcome(tour.id, 'Booked')}>Booked</button>
                      <button className="btn btn-outline" onClick={() => handleOutcome(tour.id, 'Follow-up')}>Follow Up</button>
                      <button className="btn btn-outline" style={{color: 'var(--danger-color)', borderColor: 'var(--danger-color)'}} onClick={() => handleOutcome(tour.id, 'Lost')}>Lost</button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="card">
        <h3>Completed Tours</h3>
        {completedTours.length === 0 && <p className="text-muted" style={{fontSize: '14px'}}>No completed tours yet.</p>}
        <div className="grid gap-2">
          {completedTours.map(t => {
            const lead = leads.find(l => l.id === t.leadId);
            return (
              <div key={t.id} className="flex justify-between items-center" style={{padding: '12px', borderBottom: '1px solid var(--border-color)'}}>
                <span>{lead?.name || 'Unknown Lead'}</span>
                <span className={`badge ${t.outcome === 'Booked' ? 'badge-green' : t.outcome === 'Lost' ? 'badge-red' : 'badge-yellow'}`}>
                  {t.outcome}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

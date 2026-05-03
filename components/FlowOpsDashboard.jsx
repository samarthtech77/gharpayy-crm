const FlowOpsDashboard = () => {
  const { leads, inventory, activeUser, getMatchedInventory, scheduleTour, users } = useStore();

  // Filter leads based on active user's assigned area (or 'All')
  const myLeads = leads.filter(l => 
    activeUser.assignedArea === 'All' || l.preferredArea === activeUser.assignedArea
  );

  // Group leads by status
  const actionRequiredLeads = myLeads.filter(l => ['New Lead', 'Parsed', 'Inventory Matched'].includes(l.status));
  const scheduledLeads = myLeads.filter(l => l.status === 'Tour Scheduled');

  // Inventory Pressure Calc
  const myInventory = inventory.filter(p => 
    activeUser.assignedArea === 'All' || p.area === activeUser.assignedArea
  );
  const totalBeds = myInventory.reduce((acc, p) => acc + p.availableBeds, 0);
  const totalLeads = myLeads.length;

  const getNextAction = (lead) => {
    if (lead.status === 'New Lead') return 'Parse Data';
    if (lead.status === 'Parsed') return 'Review Matches';
    if (lead.status === 'Inventory Matched') return 'Schedule Tour';
    return 'Follow Up';
  };

  const handleScheduleAction = (lead) => {
    const matches = getMatchedInventory(lead);
    if (matches.length > 0) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      scheduleTour(lead.id, matches[0].id, tomorrow.toISOString().split('T')[0], '14:00');
    } else {
      alert('No matching inventory to schedule tour.');
    }
  };

  return (
    <div className="grid gap-4">
      <div className="flex justify-between items-center">
        <h2>Flow Ops Dashboard <span className="badge badge-blue">{activeUser.assignedArea}</span></h2>
      </div>

      <div className="grid grid-3">
        <div className="card">
          <div className="text-muted">Total Active Leads</div>
          <h1 style={{marginBottom: 0, marginTop: '8px'}}>{totalLeads}</h1>
        </div>
        <div className="card">
          <div className="text-muted">Available Beds</div>
          <h1 style={{marginBottom: 0, marginTop: '8px'}}>{totalBeds}</h1>
        </div>
        <div className="card" style={{border: totalLeads > totalBeds ? '2px solid var(--warning-color)' : ''}}>
          <div className="text-muted">Inventory Pressure</div>
          <h1 style={{marginBottom: 0, marginTop: '8px'}}>
            {totalLeads > totalBeds ? 'High Demand' : 'High Supply'}
          </h1>
        </div>
      </div>

      <div className="card">
        <h3>Action Required ({actionRequiredLeads.length})</h3>
        {actionRequiredLeads.length === 0 && <p className="text-muted">No pending leads.</p>}
        
        <div className="grid gap-4" style={{marginTop: '16px'}}>
          {actionRequiredLeads.map(lead => {
            const matches = getMatchedInventory(lead);
            const bestMatch = matches[0];

            return (
              <div key={lead.id} style={{padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <h4 style={{marginBottom: '4px'}}>{lead.name}</h4>
                  <div className="text-muted" style={{fontSize: '12px'}}>
                    {lead.phone} • {lead.budget ? `₹${lead.budget}` : 'No Budget'} • {lead.preferredArea}
                  </div>
                  <div style={{marginTop: '8px'}}>
                    <span className="badge badge-yellow">{lead.status}</span>
                  </div>
                </div>

                <div style={{flex: 1, margin: '0 24px', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px'}}>
                  <div className="text-muted" style={{fontSize: '11px', textTransform: 'uppercase', marginBottom: '4px'}}>Best Match</div>
                  {bestMatch ? (
                    <>
                      <strong>{bestMatch.name}</strong> (Score: {bestMatch.matchScore})
                      <div style={{fontSize: '12px', color: 'var(--success-color)'}}>Fits: {bestMatch.matchReasons[0]}</div>
                    </>
                  ) : (
                    <div className="text-muted" style={{fontSize: '12px'}}>No direct matches</div>
                  )}
                </div>

                <div>
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleScheduleAction(lead)}
                    disabled={!bestMatch}
                  >
                    {getNextAction(lead)}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="card">
        <h3>Pipeline: Tours Scheduled</h3>
        <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '16px'}}>
          <thead>
            <tr style={{borderBottom: '1px solid var(--border-color)', textAlign: 'left'}}>
              <th style={{padding: '12px'}}>Lead</th>
              <th style={{padding: '12px'}}>Status</th>
            </tr>
          </thead>
          <tbody>
            {scheduledLeads.map(lead => (
              <tr key={lead.id} style={{borderBottom: '1px solid var(--border-color)'}}>
                <td style={{padding: '12px'}}>
                  <strong>{lead.name}</strong> <br/>
                  <span className="text-muted" style={{fontSize: '12px'}}>{lead.preferredArea}</span>
                </td>
                <td style={{padding: '12px'}}>
                  <span className="badge badge-blue">Handed to TCM</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

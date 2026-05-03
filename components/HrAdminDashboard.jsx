const HrAdminDashboard = () => {
  const { leads, tours, inventory } = useStore();

  const totalLeads = leads.length;
  const totalTours = tours.length;
  const conversions = tours.filter(t => t.outcome === 'Booked').length;
  const conversionRate = totalTours > 0 ? ((conversions / totalTours) * 100).toFixed(1) : 0;

  // Area metrics calculation
  const areas = ['Koramangala', 'HSR'];
  const areaMetrics = areas.map(area => {
    const areaLeads = leads.filter(l => l.preferredArea === area).length;
    const areaBeds = inventory.filter(p => p.area === area).reduce((acc, p) => acc + p.availableBeds, 0);
    
    let status = 'Balanced';
    if (areaLeads > areaBeds * 1.5) status = 'High Demand';
    else if (areaBeds > areaLeads * 1.5) status = 'High Supply';

    return { area, leads: areaLeads, beds: areaBeds, status };
  });

  return (
    <div className="grid gap-4">
      <h2>War Room (HR / Admin)</h2>

      <div className="grid grid-3">
        <div className="card">
          <div className="text-muted">Total Leads</div>
          <h1 style={{marginBottom: 0, marginTop: '8px'}}>{totalLeads}</h1>
        </div>
        <div className="card">
          <div className="text-muted">Tours Scheduled</div>
          <h1 style={{marginBottom: 0, marginTop: '8px'}}>{totalTours}</h1>
        </div>
        <div className="card">
          <div className="text-muted">Conversion Rate</div>
          <h1 style={{marginBottom: 0, marginTop: '8px', color: 'var(--success-color)'}}>
            {conversionRate}%
          </h1>
        </div>
      </div>

      <div className="card">
        <h3>Area Performance & Bottlenecks</h3>
        <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '16px'}}>
          <thead>
            <tr style={{borderBottom: '1px solid var(--border-color)', textAlign: 'left', fontSize: '14px'}}>
              <th style={{padding: '12px'}}>Area</th>
              <th style={{padding: '12px'}}>Active Leads</th>
              <th style={{padding: '12px'}}>Available Beds</th>
              <th style={{padding: '12px'}}>Status Flag</th>
            </tr>
          </thead>
          <tbody>
            {areaMetrics.map(m => (
              <tr key={m.area} style={{borderBottom: '1px solid var(--border-color)'}}>
                <td style={{padding: '12px'}}><strong>{m.area}</strong></td>
                <td style={{padding: '12px'}}>{m.leads}</td>
                <td style={{padding: '12px'}}>{m.beds}</td>
                <td style={{padding: '12px'}}>
                  <span className={`badge ${
                    m.status === 'High Demand' ? 'badge-red' : 
                    m.status === 'High Supply' ? 'badge-yellow' : 'badge-green'
                  }`}>
                    {m.status}
                  </span>
                  {m.status === 'High Supply' && <div className="text-muted" style={{fontSize: '11px', marginTop: '4px'}}>Need more top-of-funnel leads</div>}
                  {m.status === 'High Demand' && <div className="text-muted" style={{fontSize: '11px', marginTop: '4px'}}>Need to acquire more properties</div>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="card">
        <h3>Pipeline Health</h3>
        <div className="flex" style={{gap: '2px', height: '32px', marginTop: '16px', borderRadius: '4px', overflow: 'hidden'}}>
          {/* Simple mock visual pipeline */}
          <div style={{flex: totalLeads || 1, background: '#cbd5e1'}} title="Total Leads"></div>
          <div style={{flex: tours.length || 0, background: '#60a5fa'}} title="Tours Scheduled"></div>
          <div style={{flex: conversions || 0, background: '#34d399'}} title="Conversions"></div>
        </div>
        <div className="flex justify-between text-muted" style={{fontSize: '12px', marginTop: '8px'}}>
          <span>Total Leads</span>
          <span>Tours</span>
          <span>Booked</span>
        </div>
      </div>
    </div>
  );
};

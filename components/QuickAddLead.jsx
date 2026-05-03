const { useState, useEffect } = React;

const QuickAddLead = () => {
  const { addLead, getMatchedInventory, scheduleTour } = useStore();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    rawInput: ''
  });
  
  const [parsedData, setParsedData] = useState({
    preferredArea: '',
    budget: '',
    roomType: 'single'
  });

  const [matches, setMatches] = useState([]);
  const [duplicateWarning, setDuplicateWarning] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  // Auto-parsing logic
  useEffect(() => {
    const text = formData.rawInput.toLowerCase();
    let area = parsedData.preferredArea;
    let budget = parsedData.budget;
    let roomType = parsedData.roomType;

    if (text.includes('hsr')) area = 'HSR';
    if (text.includes('koramangala')) area = 'Koramangala';
    
    // Extract numbers for budget
    const numbers = text.match(/\d+/g);
    if (numbers) {
      const potentials = numbers.filter(n => parseInt(n) > 3000 && parseInt(n) < 50000);
      if (potentials.length > 0) budget = parseInt(potentials[0]);
    }

    if (text.includes('double') || text.includes('sharing')) roomType = 'double';

    if (area !== parsedData.preferredArea || budget !== parsedData.budget || roomType !== parsedData.roomType) {
      setParsedData({ preferredArea: area, budget, roomType });
    }
  }, [formData.rawInput]);

  // Real-time matching
  useEffect(() => {
    if (parsedData.preferredArea || parsedData.budget) {
      const results = getMatchedInventory(parsedData);
      setMatches(results);
    } else {
      setMatches([]);
    }
  }, [parsedData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDuplicateWarning(null);
    setSuccessMsg('');

    const leadPayload = {
      name: formData.name,
      phone: formData.phone,
      ...parsedData
    };

    const result = addLead(leadPayload);

    if (result.duplicate) {
      setDuplicateWarning(result.lead);
    } else {
      setSuccessMsg('Lead Parsed & Added Successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
      // Reset form but keep last parsed if needed
      setFormData({ name: '', phone: '', rawInput: '' });
    }
  };

  const handleScheduleTour = (leadId, propertyId) => {
    // Generate dates for mock
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    scheduleTour(leadId, propertyId, tomorrow.toISOString().split('T')[0], '14:00');
    setSuccessMsg('Tour Scheduled Successfully!');
    setDuplicateWarning(null);
    
    setTimeout(() => {
      setSuccessMsg('');
      setFormData({ name: '', phone: '', rawInput: '' });
      setParsedData({ preferredArea: '', budget: '', roomType: 'single' });
    }, 2000);
  };

  const bestMatch = matches[0];

  return (
    <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
      <h2>Quick Add Lead</h2>
      <p className="text-muted" style={{marginBottom: '24px'}}>Paste unstructured notes or fill details manually. The system will auto-parse and match inventory instantly.</p>
      
      {successMsg && (
        <div className="badge badge-green" style={{marginBottom: '16px', padding: '12px', width: '100%'}}>
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-2" style={{alignItems: 'start'}}>
        <div className="grid gap-4">
          <div className="form-group">
            <label className="form-label">Client Name</label>
            <input required type="text" className="form-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. John Doe"/>
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input required type="tel" className="form-input" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="e.g. 9876543210"/>
          </div>
          <div className="form-group">
            <label className="form-label">Notes (Paste WhatsApp/Call notes here)</label>
            <textarea 
              className="form-textarea" 
              value={formData.rawInput}
              onChange={e => setFormData({...formData, rawInput: e.target.value})}
              placeholder="e.g. Looking for a single room in HSR around 12000"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Process Lead</button>
        </div>

        <div className="card" style={{backgroundColor: 'var(--bg-color)', border: 'none'}}>
          <h3>Live Parsing & Matching</h3>
          <div className="grid gap-2" style={{marginBottom: '16px'}}>
            <div className="flex justify-between">
              <span className="text-muted">Detected Area:</span>
              <strong>{parsedData.preferredArea || '---'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Detected Budget:</span>
              <strong>{parsedData.budget ? `₹${parsedData.budget}` : '---'}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Room Type:</span>
              <strong style={{textTransform: 'capitalize'}}>{parsedData.roomType}</strong>
            </div>
          </div>

          <hr style={{borderColor: 'var(--border-color)', marginBottom: '16px'}} />

          {duplicateWarning && (
            <div className="card" style={{borderColor: 'var(--warning-color)', backgroundColor: '#fffbeb', marginBottom: '16px'}}>
              <h4 style={{color: 'var(--warning-color)', fontSize: '14px', marginBottom: '8px'}}>⚠️ Duplicate Lead Detected</h4>
              <p className="text-muted" style={{fontSize: '12px', marginBottom: '12px'}}>
                Lead {duplicateWarning.name} exists in stage: <strong>{duplicateWarning.status}</strong>.
              </p>
              {bestMatch && (
                <button 
                  type="button" 
                  className="btn btn-primary" 
                  style={{width: '100%', fontSize: '12px'}}
                  onClick={() => handleScheduleTour(duplicateWarning.id, bestMatch.id)}
                >
                  Use existing lead & Schedule Tour
                </button>
              )}
            </div>
          )}

          {!duplicateWarning && bestMatch ? (
            <div className="best-match" style={{padding: '16px', borderRadius: '8px'}}>
              <div className="best-match-label">Best Match Score: {bestMatch.matchScore}</div>
              <h4 style={{marginBottom: '4px'}}>{bestMatch.name}</h4>
              <p className="text-muted" style={{fontSize: '12px', marginBottom: '8px'}}>
                ₹{bestMatch.priceMin} - ₹{bestMatch.priceMax} • {bestMatch.availableBeds} beds available
              </p>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '12px'}}>
                {bestMatch.matchReasons.map((r, i) => (
                  <span key={i} className="badge badge-green" style={{fontSize: '10px'}}>{r}</span>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-muted" style={{fontSize: '12px', textAlign: 'center', padding: '24px 0'}}>
              Enter details to see property matches
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

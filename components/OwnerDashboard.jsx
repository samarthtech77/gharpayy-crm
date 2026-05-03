const OwnerDashboard = () => {
  const { inventory, tours } = useStore();

  // Mock: Assume this owner owns "Zolo Liberty" and "Colive Sunrise"
  const ownerProperties = inventory.filter(p => ['p1', 'p3'].includes(p.id));

  return (
    <div className="grid gap-4">
      <h2>Owner Portal</h2>
      <p className="text-muted">Welcome back. Here is the real-time status of your inventory.</p>

      <div className="grid grid-2">
        {ownerProperties.map(property => {
          const propTours = tours.filter(t => t.propertyId === property.id);
          const booked = propTours.filter(t => t.outcome === 'Booked').length;

          return (
            <div key={property.id} className="card">
              <div className="flex justify-between items-center" style={{marginBottom: '16px'}}>
                <h3 style={{marginBottom: 0}}>{property.name}</h3>
                <span className="badge badge-blue">{property.area}</span>
              </div>
              
              <div className="grid grid-2" style={{gap: '16px', marginBottom: '16px'}}>
                <div>
                  <div className="text-muted" style={{fontSize: '12px'}}>Available Beds</div>
                  <div style={{fontSize: '24px', fontWeight: 'bold'}}>{property.availableBeds}</div>
                </div>
                <div>
                  <div className="text-muted" style={{fontSize: '12px'}}>Price Range</div>
                  <div style={{fontSize: '14px', fontWeight: 'bold', marginTop: '8px'}}>₹{property.priceMin} - ₹{property.priceMax}</div>
                </div>
              </div>

              <hr style={{borderColor: 'var(--border-color)', margin: '16px 0'}} />

              <div>
                <div className="text-muted" style={{fontSize: '12px', marginBottom: '8px'}}>Tours Generated</div>
                <div className="flex items-center gap-4">
                  <div><strong style={{fontSize: '18px'}}>{propTours.length}</strong> Total</div>
                  <div><strong style={{fontSize: '18px', color: 'var(--success-color)'}}>{booked}</strong> Conversions</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

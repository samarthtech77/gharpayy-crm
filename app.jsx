const { useState } = React;

const AppContent = () => {
  const { activeUser, users, setActiveUser } = useStore();
  const [currentView, setCurrentView] = useState('quickAdd');

  const getAvailableViews = () => {
    switch (activeUser.role) {
      case 'Flow Ops':
        return [
          { id: 'quickAdd', label: 'Quick Add Lead' },
          { id: 'flowOps', label: 'Ops Dashboard' }
        ];
      case 'TCM':
        return [{ id: 'tcm', label: 'TCM Dashboard' }];
      case 'HR':
        return [{ id: 'hr', label: 'War Room (HR)' }];
      case 'Owner':
        return [{ id: 'owner', label: 'Owner View' }];
      default:
        return [];
    }
  };

  const views = getAvailableViews();

  // Reset view when role changes
  React.useEffect(() => {
    const defaultView = getAvailableViews()[0]?.id;
    if (defaultView) setCurrentView(defaultView);
  }, [activeUser]);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div>
          <h1 style={{color: 'var(--primary-color)', fontSize: '20px', letterSpacing: '-0.5px'}}>
            PG Ops Engine
          </h1>
          <div className="form-group" style={{marginTop: '24px'}}>
            <label className="form-label text-muted" style={{fontSize: '12px', textTransform: 'uppercase'}}>Simulate User Role</label>
            <select 
              className="form-select"
              value={activeUser.id}
              onChange={(e) => setActiveUser(users.find(u => u.id === e.target.value))}
            >
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
        </div>

        <nav style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
          {views.map(view => (
            <div 
              key={view.id}
              className={`nav-item ${currentView === view.id ? 'active' : ''}`}
              onClick={() => setCurrentView(view.id)}
            >
              {view.label}
            </div>
          ))}
        </nav>
        
        <div style={{marginTop: 'auto'}}>
          <div className="text-muted" style={{fontSize: '12px'}}>
            Active Area: <strong>{activeUser.assignedArea}</strong>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {currentView === 'quickAdd' && <QuickAddLead />}
        {currentView === 'flowOps' && <FlowOpsDashboard />}
        {currentView === 'tcm' && <TcmDashboard />}
        {currentView === 'hr' && <HrAdminDashboard />}
        {currentView === 'owner' && <OwnerDashboard />}
        
        {/* Global Coach System */}
        <Coach />
      </div>
    </div>
  );
};

const App = () => (
  <StoreProvider>
    <AppContent />
  </StoreProvider>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

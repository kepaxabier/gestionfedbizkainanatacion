import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import RefereeList from './components/RefereeList';
import AssignmentGenerator from './components/AssignmentGenerator';
import { ViewState, Referee } from './types';
import { MOCK_EVENTS, MOCK_REFEREES } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  
  // State for data management
  const [events] = useState(MOCK_EVENTS);
  const [referees, setReferees] = useState<Referee[]>(MOCK_REFEREES);

  // Handlers for Referee Management
  const handleAddReferee = (newReferee: Referee) => {
    setReferees([...referees, newReferee]);
  };

  const handleUpdateReferee = (updatedReferee: Referee) => {
    setReferees(referees.map(r => r.id === updatedReferee.id ? updatedReferee : r));
  };

  const handleDeleteReferee = (id: string) => {
    setReferees(referees.filter(r => r.id !== id));
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard events={events} referees={referees} />;
      case ViewState.CALENDAR:
        return <CalendarView events={events} />;
      case ViewState.REFEREES:
        return (
          <RefereeList 
            referees={referees} 
            onAdd={handleAddReferee}
            onUpdate={handleUpdateReferee}
            onDelete={handleDeleteReferee}
          />
        );
      case ViewState.ASSIGNMENTS:
        return <AssignmentGenerator events={events} referees={referees} />;
      default:
        return <Dashboard events={events} referees={referees} />;
    }
  };

  return (
    <Layout currentView={currentView} setCurrentView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
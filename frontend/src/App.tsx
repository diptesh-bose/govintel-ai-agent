import React, { useState } from 'react';
import Layout from './components/Layout';
import Overview from './components/Overview';
import DepartmentView from './components/DepartmentView';
import Dashboard from './components/Dashboard'; // Keeping original for reference/fallback if needed

function App() {
    const [activeTab, setActiveTab] = useState('overview');

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return <Overview setActiveTab={setActiveTab} />;
            case 'finance':
            case 'mfg':
            case 'legal':
            case 'hr':
                return <DepartmentView departmentId={activeTab} />;
            default:
                return <Overview setActiveTab={setActiveTab} />;
        }
    };

    return (
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            {renderContent()}
        </Layout>
    );
}

export default App;

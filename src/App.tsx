import React, { useState } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import BehaviorPath from './components/BehaviorPath';
import ConversionFunnel from './components/ConversionFunnel';
import Heatmap from './components/Heatmap';
import mockData from './mock.json';

const App = () => {
  const [activeTab, setActiveTab] = useState('behavior');

  const tabs = [
    { id: 'behavior', label: '行为轨迹' },
    { id: 'funnel', label: '转化漏斗' },
    { id: 'heatmap', label: '热力图' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs 
          tabs={tabs} 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />
        
        <div className="mt-8">
          {activeTab === 'behavior' && (
            <BehaviorPath data={mockData.behaviorPaths} />
          )}
          
          {activeTab === 'funnel' && (
            <ConversionFunnel data={mockData.conversionFunnel} />
          )}
          
          {activeTab === 'heatmap' && (
            <Heatmap data={mockData.heatmapData} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
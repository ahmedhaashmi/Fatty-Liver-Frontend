
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Severity, ScanResult, UserStats } from '../types';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  const stats: UserStats = {
    totalScans: 142,
    detectionRate: '94.2%',
    pendingReviews: 3
  };

  const history: ScanResult[] = [
    { id: '1', date: 'Oct 24, 2023', severity: Severity.NORMAL, confidence: 98.4, thumbnail: 'https://picsum.photos/seed/liver1/100/100' },
    { id: '2', date: 'Oct 23, 2023', severity: Severity.MILD, confidence: 87.2, thumbnail: 'https://picsum.photos/seed/liver2/100/100' },
    { id: '3', date: 'Oct 21, 2023', severity: Severity.MODERATE, confidence: 91.0, thumbnail: 'https://picsum.photos/seed/liver3/100/100' },
    { id: '4', date: 'Oct 19, 2023', severity: Severity.SEVERE, confidence: 99.1, thumbnail: 'https://picsum.photos/seed/liver4/100/100' }
  ];

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case Severity.NORMAL: return 'text-green-600 bg-green-50';
      case Severity.MILD: return 'text-yellow-600 bg-yellow-50';
      case Severity.MODERATE: return 'text-orange-600 bg-orange-50';
      case Severity.SEVERE: return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white p-6 border-b border-slate-200 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Hello, Dr. Aleena</h2>
          <p className="text-sm text-slate-500">The University of Lahore</p>
        </div>
        <button 
          onClick={() => navigate('/login')}
          className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-red-500 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
            <span className="text-2xl font-bold text-blue-600">{stats.totalScans}</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Scans</span>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
            <span className="text-2xl font-bold text-green-600">{stats.detectionRate}</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Accuracy</span>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
            <span className="text-2xl font-bold text-orange-600">{stats.pendingReviews}</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pending</span>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-6 flex items-center justify-between shadow-lg shadow-blue-100 transition-all active:scale-95 group">
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-white/20 rounded-xl">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold">New Ultrasound Scan</h3>
              <p className="text-blue-100 text-sm">Upload or capture liver image</p>
            </div>
          </div>
          <svg className="w-6 h-6 text-white/50 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>

        {/* History List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">Recent History</h3>
            <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
          </div>

          <div className="space-y-4">
            {history.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:border-blue-200 transition-colors cursor-pointer">
                <img src={item.thumbnail} alt="liver scan" className="w-16 h-16 rounded-xl object-cover bg-slate-200" />
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-800">Case #{item.id.padStart(4, '0')}</h4>
                    <span className="text-xs text-slate-400 font-medium">{item.date}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${getSeverityColor(item.severity)}`}>
                      {item.severity}
                    </span>
                    <span className="text-xs text-slate-500">{item.confidence}% Conf.</span>
                  </div>
                </div>
                <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Tab Bar (Visual Only) */}
      <div className="mt-auto bg-white border-t border-slate-100 flex justify-around p-4">
        <button className="flex flex-col items-center gap-1 text-blue-600">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
          <span className="text-[10px] font-bold uppercase">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          <span className="text-[10px] font-bold uppercase">Archive</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span className="text-[10px] font-bold uppercase">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;

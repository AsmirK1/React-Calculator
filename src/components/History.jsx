import React from 'react';

const History = ({ history, showHistory }) => {
  if (!showHistory) return null;

  return (
    <div className="mb-6 bg-white/5 rounded-2xl p-4 max-h-40 overflow-y-auto">
      <h3 className="text-sm font-semibold text-white/70 mb-2">History</h3>
      {history.length === 0 ? (
        <p className="text-white/50 text-sm">No calculations yet</p>
      ) : (
        <div className="space-y-1">
          {history.map((calc, index) => (
            <div key={index} className="text-white/80 text-sm font-mono">
              {calc}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
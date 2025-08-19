import React from 'react';

const Display = ({ display, previousValue, operation }) => {
  return (
    <div className="bg-black/30 rounded-2xl p-6 mb-6 border border-white/10">
      <div className="text-right">
        <div className="text-white/60 text-sm mb-1 h-5">
          {previousValue !== null && operation && (
            <span>{previousValue} {operation}</span>
          )}
        </div>
        <div className="text-white text-4xl font-mono font-light break-all">
          {display}
        </div>
      </div>
    </div>
  );
};

export default Display;
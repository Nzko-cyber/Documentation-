import React from 'react';

export const OpenDataConnection: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Open the Data Connection Application</h2>
      <p>
        Learn how to access and open the Data Connection application in Phoenix.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Open Data Connection App</h3>
      <div className="my-6">
        <img src="../../assets/5.png" alt="Open Data Connection Application" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Create New Source</h3>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Click to <strong>New Source</strong></li>
        <li>Select <strong>MsSql</strong></li>
      </ol>

      <div className="my-6">
        <img src="../../assets/6.png" alt="Select MongoDB Source" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
    </div>
  );
};

import React from 'react';

export const CreateFolder: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Create a Course-Specific Training Folder</h2>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Create a Folder</h3>

      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Click on <strong>New</strong> in the top-right corner</li>
        <li>Select <strong>Folder</strong></li>
      </ol>
        <div className="my-6">
    <img src="../../assets/4.png" alt="Create a Phoenix Project" className="border border-gray-300 rounded-lg shadow-sm max-h-[300px]"/>
  </div>

      <p className="text-sm text-gray-500 italic my-4">
        (Tip: Right-click on the image and click "Open Image in New Tab" to see the full-size version)
      </p>

      <ol className="list-decimal list-inside space-y-2 mb-4" start={4}>
        <li>Create current folders - <strong>"Data, Model, Analysis"</strong></li>
      </ol>
          <div className="my-6">
        <img src="../../assets/3.png" alt="Create a Phoenix Project" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
    </div>
  );
};

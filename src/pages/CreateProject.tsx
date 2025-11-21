import React from 'react';

export const CreateProject: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Create a Phoenix Learning Project</h2>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Create a Project</h3>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Go to the <strong>Project explorer</strong> in the left sidebar</li>
        <li>Click on <strong>+ New Project</strong> in the top right</li>
      </ol>

     

      <div className="my-6">
        <img src="../../assets/pp2.png" alt="Create a Phoenix Project" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      
       <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4 italic">
        <strong>Note:</strong> If you do not have permissions to create a project, please select a project you feel comfortable using and continue with the next instructions to create a folder. Do not use "Your files" nor your home folder as certain tools cannot be accessed from your home folder.
      </p>

    
    </div>
  );
};

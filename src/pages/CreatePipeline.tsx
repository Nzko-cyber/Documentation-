import React from 'react';

export const CreatePipeline: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Create a new Pipeline and add data</h2>
      <p className="mb-4">
        Learn how to create a new Pipeline in Phoenix and add your data sources for transformation.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Open Pipeline Builder Application</h3>
      <p className="mb-4">Navigate to the Pipeline Builder application in Phoenix.</p>
      <div className="my-6">
        <img src="../../assets/p1.png" alt="Pipeline Builder Application" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Create New Pipeline</h3>
      <p className="mb-4">Click the <strong>New Pipeline</strong> button to start creating a new pipeline.</p>
      <div className="my-6">
        <img src="../../assets/p2.png" alt="New Pipeline Button" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Choose <strong>Batch process</strong> as the pipeline type</li>
        <li>Click <strong>Save location</strong> and save the pipeline into your project</li>
        <li>Click the <strong>Create Pipeline</strong> button to finalize creation</li>
      </ol>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Open Created Pipeline</h3>
      <p className="mb-4">Once created, open your new pipeline to begin configuring it.</p>
      <div className="my-6">
        <img src="../../assets/p3.png" alt="Open Created Pipeline" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 4: Add Phoenix Data</h3>
      <p className="mb-4">Click the <strong>Add Phoenix data</strong> button to add datasets to your pipeline.</p>
      <div className="my-6">
        <img src="../../assets/p4.png" alt="Add Phoenix Data Button" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        Select the datasets that you previously imported from your external database using the Data Connection setup.
      </p>
      <div className="my-6">
        <img src="../../assets/p5.png" alt="Select Datasets" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> You can add multiple datasets to your pipeline and transform them together.
      </p>
    </div>
  );
};

import React from 'react';

export const CleanBureau: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Clean Bureau SAS</h2>
      <p className="mb-4">
        Learn how to clean and transform the Bureau SAS dataset using the Pipeline Builder's transformation tools.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Open Transform Panel</h3>
      <p className="mb-4">After adding the dataset Click on the dataset node and select <strong>Transform</strong> to open the transformation options.</p>
      <div className="my-6">
        <img src="../../assets/p6.png" alt="Open Transform Panel" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Choose Transformation Type</h3>
      <p className="mb-4">
        You can choose from several transformation options. In this case, we will select <strong>Select Columns </strong>
        to choose only the columns we need for our analysis.
      </p>
      <div className="my-6">
        <img src="../../assets/p7.png" alt="Select Columns Option" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Select Required Columns</h3>
      <p className="mb-4">Choose the columns that are needed for your project.</p>
      <div className="my-6">
        <img src="../../assets/p8.png" alt="Choose Columns" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Click the <strong>Create Transform</strong> button to apply the transformation.</p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 4: Save Transformed Data</h3>
      <p className="mb-4">
        After creating the transform, you will see a new node labeled <strong>New transform</strong> on the screen.
        To save the output of the transformed data:
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Click on the <strong>New transform</strong> node</li>
        <li>Save the output into your project folder</li>
      </ol>
      <div className="my-6">
        <img src="../../assets/p9.png" alt="Save Transform Node" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 5: Review Transformed Dataset</h3>
      <p className="mb-4">You can now view the output of the transformed dataset to verify your changes.</p>
      <div className="my-6">
        <img src="../../assets/p10.png" alt="Transformed Dataset Output" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Click the <strong>Save</strong> button in the top right of the application header to save your pipeline.</p>

      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4 italic">
        <strong>Note:</strong> Make sure to save your pipeline regularly to avoid losing any transformation work.
      </p>
    </div>
  );
};

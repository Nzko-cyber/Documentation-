import React from 'react';

export const CleanOfficeGoods: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Clean Delivery dataset</h2>
      <p className="mb-4">
        Learn how to clean and transform the Delivery dataset, including renaming columns and filtering data.
      </p>
          
      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Rename Columns</h3>
      <p className="mb-4">Click on the Orders dataset node and choose <strong>Transform</strong>.</p>
      <img src='../../assets/q2.png'></img>
      <br/>
      <p className="mb-4">Select <strong>Rename Columns</strong> from the transformation options.</p>
      <div className="my-6">
        <img src="../../assets/p11.png" alt="Rename Columns Transform" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        You can click the <strong>Run</strong> button to test your transformation and preview the results before applying.
      </p>
      <p className="mb-4">After verifying the results, click the <strong>Create Transform</strong> button to apply the changes.</p>
      <div className="my-6">
        <img src="../../assets/p12.png" alt="Create Transform Button" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Filter Rows</h3>
      <p className="mb-4">Add another transformation and this time select <strong>Filter Rows</strong>.</p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Choose the <strong>New_category</strong> column from the available columns</li>
        <li>Add the value <strong>"Furniture"</strong> as the filter condition</li>
      </ol>
      <div className="my-6">
        <img src="../../assets/p13.png" alt="Filter Rows by Category" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Click the <strong>Create Transform</strong> button to apply the filter.</p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Run Pipeline</h3>
      <p className="mb-4">
        Once all transformations are configured, run the entire pipeline to process your data and generate the final output.
      </p>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> Always test your transformations using the Run button before creating them. This helps ensure
        the transformation produces the expected results.
      </p>
    </div>
  );
};

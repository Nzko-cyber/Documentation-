import React from 'react';

export const TransformingIntro: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Transforming the Data - Introduction</h2>

      <p className="mb-4">
        In this section, you will learn how to transform and clean your data using Phoenix's Pipeline Builder.
        The Pipeline Builder provides a visual interface for creating data transformation workflows.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You'll Learn</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>How to create a new Pipeline in Phoenix</li>
        <li>Adding datasets to your Pipeline for transformation</li>
        <li>Cleaning and transforming data from multiple sources</li>
        <li>Working with Pipeline Builder's visual interface</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Prerequisites</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Completed data connection setup from the previous section</li>
        <li>Data synced and available in Phoenix</li>
        <li>Access to the Pipeline Builder application</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> The Pipeline Builder uses a node-based flow interface where you connect transformation
        nodes together to build data pipelines, making data transformations intuitive and accessible without requiring coding knowledge.
      </p>
    </div>
  );
};

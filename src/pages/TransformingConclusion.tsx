import React from 'react';

export const TransformingConclusion: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Transforming the Data - Conclusion</h2>

      <p className="mb-4">
        Congratulations! You have successfully learned how to transform and clean data in Phoenix using the Pipeline Builder.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You've Accomplished</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Created a new Pipeline in Phoenix</li>
        <li>Added datasets from your Data Connection to the Pipeline</li>
        <li>Applied transformations to clean the Bureau SAS dataset</li>
        <li>Renamed columns and filtered data in the Office Goods Corp dataset</li>
        <li>Saved and reviewed transformed data outputs</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Key Takeaways</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Pipeline Builder provides a visual, drag-and-drop interface for data transformations</li>
        <li>Transformations can be tested before applying to ensure expected results</li>
        <li>Multiple transformations can be chained together to create complex data workflows</li>
        <li>Transformed data is saved as new datasets in your project folder</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Next Steps</h3>
      <p className="mb-4">
        Now that you have clean, transformed data, you're ready to move on to the next section where you'll learn
        how to create an Ontology to make your data more expressive and queryable.
      </p>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Well done!</strong> You now have the foundational skills to transform and prepare data for analysis in Phoenix.
        Continue to the next section to learn about creating an Ontology for your datasets.
      </p>
    </div>
  );
};

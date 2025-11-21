import React from 'react';

export const Overview: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Course Overview</h2>

      <p className="mb-4">
        This course will guide you through the complete process of building an end-to-end workflow in Phoenix.
        You'll learn how to ingest data from external sources, transform it using Pipeline Builder, create a structured
        Ontology, and configure Actions to make your data interactive.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You'll Build</h3>
      <p className="mb-4">
        By the end of this course, you will have created a complete e-commerce data management system with:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Real-time data synchronization from a relational database</li>
        <li>Clean, transformed datasets ready for analysis</li>
        <li>A structured Ontology with Orders and Delivery objects</li>
        <li>Function-backed Actions for custom business logic</li>
        <li>A foundation for building operational applications</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Course Modules</h3>
      <p className="mb-4">The course is divided into six main sections:</p>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">1. Course Overview (Current Section)</h4>
        <p className="text-gray-600 mb-2">Introduction to the course, use case, and setup instructions.</p>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">2. Setting up your Project and Folder</h4>
        <p className="text-gray-600 mb-2">Create your project and organize your workspace.</p>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">3. Data Connection: Relational Database</h4>
        <p className="text-gray-600 mb-2">Connect to external databases and configure data synchronization.</p>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">4. Transforming the Data</h4>
        <p className="text-gray-600 mb-2">Use Pipeline Builder to clean and transform your data.</p>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">5. Creating the Ontology</h4>
        <p className="text-gray-600 mb-2">Build a structured data model with Object Types and Link Types.</p>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">6. Configuring Actions</h4>
        <p className="text-gray-600 mb-2">Create custom actions using Python functions to implement business logic.</p>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Prerequisites</h3>
      <p className="mb-4">To get the most out of this course, you should have:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Access to a Phoenix instance</li>
        <li>Basic understanding of databases and SQL (helpful but not required)</li>
        <li>Familiarity with data transformation concepts</li>
        <li>Basic Python knowledge (for the Actions section)</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Estimated Time</h3>
      <p className="mb-4">
        This course is designed to be completed in approximately <strong>2-3 hours</strong>,
        depending on your familiarity with the platform. You can complete it all at once or
        work through it section by section at your own pace.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Learning Approach</h3>
      <p className="mb-4">
        This is a hands-on, practical course. You'll learn by doing, following step-by-step instructions
        with screenshots to guide you through each stage. Each section builds on the previous one,
        so it's recommended to complete them in order.
      </p>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> Keep the Phoenix application open in one window and this documentation
        in another so you can easily follow along with the instructions.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Support and Help</h3>
      <p className="mb-4">
        If you encounter issues or have questions while working through this course:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Check the troubleshooting sections throughout the course</li>
        <li>Refer to the official Phoenix documentation</li>
        <li>Contact your Phoenix administrator or support team</li>
      </ul>

      <p className="mb-4">
        Ready to begin? Start with the <strong>Introduction</strong> section to learn about the use case
        and what you'll build!
      </p>
    </div>
  );
};

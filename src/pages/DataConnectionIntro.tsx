import React from 'react';

export const DataConnectionIntro: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Data Connection: Relational Database - Introduction</h2>

      <p className="mb-4">
        In this section, you will learn how to connect Phoenix to external relational databases and import data for analysis and transformation.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What is Direct Connection?</h3>
      <p className="mb-4">
        <strong>Direct Connection</strong> allows Phoenix to connect directly to your relational databases
        in real-time, enabling seamless data integration without manual exports or file transfers.
        This powerful feature provides:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Live Data Access:</strong> Query and sync data directly from source databases</li>
        <li><strong>Automatic Synchronization:</strong> Schedule regular data updates to keep your Phoenix datasets current</li>
        <li><strong>Secure Connections:</strong> Encrypted connections with credential management</li>
        <li><strong>Multi-Database Support:</strong> Connect to MS SQL Server and PostgreSQL</li>
        <li><strong>Schema Discovery:</strong> Automatically detect tables, columns, and relationships</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Why Use Direct Connection?</strong> Instead of manually exporting CSV files or running ETL scripts,
        Direct Connection establishes a secure, automated pipeline from your operational databases to Phoenix.
        This ensures your analytics and applications always work with fresh data.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You'll Learn</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>How to access and configure the Data Connection application</li>
        <li>Setting up a direct connection to a relational database (MS SQL Server)</li>
        <li>Configuring connection details, credentials, and output folders</li>
        <li>Creating and scheduling automated data synchronization</li>
        <li>Testing and validating your database connection</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Prerequisites</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>A Phoenix project and folder created (completed in the previous section)</li>
        <li>Access to a relational database with appropriate credentials</li>
        <li>Necessary permissions to create data connections in Phoenix</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> The Data Connection application allows you to securely connect to various relational databases including MS SQL Server and PostgreSQL.
      </p>
    </div>
  );
};

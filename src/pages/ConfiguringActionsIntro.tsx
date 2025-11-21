import React from 'react';

export const ConfiguringActionsIntro: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Configuring Actions - Introduction</h2>

      <p className="mb-4">
        In this section, you will learn how to configure <strong>Actions</strong> in your Ontology. Actions allow users
        to interact with and modify your ontology objects directly from applications, making your data model truly interactive.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What are Actions?</h3>
      <p className="mb-4">
        Actions are operations that users can perform on ontology objects. They enable you to:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Modify data:</strong> Update object properties based on user input or business logic</li>
        <li><strong>Create objects:</strong> Add new instances to your Ontology</li>
        <li><strong>Delete objects:</strong> Remove objects when no longer needed</li>
        <li><strong>Execute workflows:</strong> Trigger complex business processes</li>
        <li><strong>Enforce rules:</strong> Validate data before making changes</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Types of Actions</h3>
      <p className="mb-4">There are two main types of actions you can create:</p>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">1. Auto-Generated Actions</h4>
        <p className="mb-2">
          These are automatically created when you define an Object Type. They provide basic CRUD operations:
        </p>
        <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
          <li><strong>Create:</strong> Add new objects to the Ontology</li>
          <li><strong>Modify:</strong> Update properties of existing objects</li>
          <li><strong>Delete:</strong> Remove objects from the Ontology</li>
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">2. Function-Backed Actions (Custom Actions)</h4>
        <p className="mb-2">
          These are powered by Python functions that you write, allowing you to implement complex business logic:
        </p>
        <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
          <li>Custom workflows (e.g., "Assign Order", "Process Delivery", "Calculate Shipping")</li>
          <li>Data validation and transformation</li>
          <li>Integration with external systems (APIs, databases)</li>
          <li>Multi-step operations that update multiple objects</li>
          <li>Conditional logic based on object state or user permissions</li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You'll Learn</h3>
      <p className="mb-4">In this section, we will cover:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>How to create a <strong>Function Code Repository</strong> for developing custom actions</li>
        <li>Setting up your Python development environment with <strong>OSDK</strong> and <strong>PSDK</strong></li>
        <li>Writing function-backed actions with custom business logic</li>
        <li>Creating a specific action example: <strong>"Assign Order"</strong></li>
        <li>Configuring action parameters, validation, and permissions</li>
        <li>Testing and deploying your actions to the Ontology</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Prerequisites</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Completed Ontology creation with Object Types (Orders ecom, Delivery ecom)</li>
        <li>Created Link Types to define relationships between objects</li>
        <li>Basic understanding of Python programming (for function-backed actions)</li>
        <li>Access to the <strong>Developer Console</strong> application</li>
        <li>Understanding of your business workflows and requirements</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Why Use Function-Backed Actions?</h3>
      <p className="mb-4">
        While auto-generated actions are great for simple operations, function-backed actions unlock powerful capabilities:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Business Logic:</strong> Enforce company-specific rules and workflows</li>
        <li><strong>Data Validation:</strong> Check constraints before allowing changes</li>
        <li><strong>Calculated Values:</strong> Automatically compute derived fields</li>
        <li><strong>External Integration:</strong> Call APIs, send emails, update CRM systems</li>
        <li><strong>Audit Trails:</strong> Log who made changes and when</li>
        <li><strong>Complex Workflows:</strong> Chain multiple operations together</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Example:</strong> Instead of manually updating an order status and separately creating a delivery record,
        a custom "Ship Order" action could automatically update the order status to "shipped", create a delivery object,
        assign a tracking number, and send a notification email to the customer—all in one operation.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">The Development Workflow</h3>
      <p className="mb-4">Creating function-backed actions follows this workflow:</p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Create a <strong>Function Code Repository</strong> in Developer Console</li>
        <li>Write Python functions using <strong>OSDK</strong> (Ontology SDK) or <strong>PSDK</strong> (Platform SDK)</li>
        <li>Test your functions locally with sample data</li>
        <li>Publish your functions to make them available in Phoenix</li>
        <li>Register your functions as <strong>Action Types</strong> in Ontology Management</li>
        <li>Configure parameters, permissions, and validation rules</li>
        <li>Test the actions in your applications</li>
        <li>Deploy to production and monitor usage</li>
      </ol>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Ready to get started?</strong> In the next section, you'll create your first Function Code Repository
        and learn how to develop custom actions that bring your Ontology to life!
      </p>
    </div>
  );
};

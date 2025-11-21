import React from 'react';

export const CreateOntologyConclusion: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Creating the Ontology - Conclusion</h2>

      <p className="mb-4">
        Congratulations! You have successfully created your first Ontology with Object Types and Link Types.
        This foundational data model will serve as the backbone for building powerful applications.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You've Accomplished</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Created <strong>Orders ecom</strong> object type with properties mapped from your dataset</li>
        <li>Created <strong>Delivery ecom</strong> object type for delivery information</li>
        <li>Established a <strong>Link Type</strong> defining the relationship between Orders and Deliveries</li>
        <li>Configured <strong>Action Types</strong> (Create, Modify, Delete) for object manipulation</li>
        <li>Set up primary keys and title properties for each object type</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">What We've Covered</h3>
      <p className="mb-4">
        In this section, we focused on the core fundamentals of Ontology creation. However, there are many
        advanced features available that you can explore as you become more comfortable with the platform:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Conditional Formatting:</strong> Customize how objects appear based on their property values</li>
        <li><strong>API Bindings:</strong> Create OSDK/PSDK integrations for external applications</li>
        <li><strong>Security Policies:</strong> Define fine-grained access control and permissions</li>
        <li><strong>Validation Rules:</strong> Enforce data quality and business constraints</li>
        <li><strong>Computed Properties:</strong> Create derived values based on other properties</li>
        <li><strong>Time-based Properties:</strong> Track historical changes and versioning</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Your Ontology is a Living Model</h3>
      <p className="mb-4">
        Remember that your Ontology is not a static structure. As your business evolves, you can:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Add new Object Types to represent additional business entities</li>
        <li>Create more Link Types to capture complex relationships</li>
        <li>Extend existing objects with new properties</li>
        <li>Define custom actions for specific business workflows</li>
        <li>Refine and optimize as you gain insights from usage</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Next Steps</h3>
      <p className="mb-4">
        Now that your Ontology is established, you're ready to make it interactive! In the next section,
        you'll learn how to:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Configure custom Actions beyond the basic Create/Modify/Delete</li>
        <li>Build function-backed actions with Python code for complex business logic</li>
        <li>Create Actions like "Assign Order", "Process Delivery", "Calculate Totals"</li>
        <li>Test and validate your Actions before deploying them</li>
      </ul>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Great work!</strong> You've built a solid foundation with your Ontology.
        The structured data model you've created can now be queried, visualized, and acted upon
        through applications and workflows.
      </p>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> As you continue building, document your Ontology design decisions.
        Include descriptions for Object Types, Properties, and Links to help future users (including yourself!)
        understand the business logic encoded in your data model.
      </p>
    </div>
  );
};

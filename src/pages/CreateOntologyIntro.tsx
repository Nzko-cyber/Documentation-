import React from 'react';

export const CreateOntologyIntro: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Creating the Ontology - Introduction</h2>

      <p className="mb-4">
        In this section, you will learn how to create and configure your Ontology in Phoenix.
        The Ontology transforms raw datasets into a structured, queryable, and reusable data model.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What is an Ontology?</h3>
      <p className="mb-4">
        The Ontology is a relational "digital twin" of your business comprised of <strong>Objects</strong>,
        <strong>Properties</strong>, and <strong>Links</strong>. It provides a semantic layer that makes
        your data expressive, queryable, and ready for applications.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Why Create an Ontology?</h3>
      <p className="mb-4">
        We need to make the <code>all_orders</code> dataset expressive and queryable.
        A well-designed Ontology enables you to:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Query data using business terms instead of technical column names</li>
        <li>Establish relationships between different types of objects</li>
        <li>Create actions that modify or create new data</li>
        <li>Build applications that interact with your data in a structured way</li>
        <li>Reuse object definitions across multiple use cases</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">The Ontology as a Compounding Asset</h3>
      <p className="mb-4">
        The Ontology is a <strong>compounding asset</strong>: Once you build Objects for one use case,
        you can reuse them for other use cases and avoid reinventing the wheel. You can even create
        API bindings (using OSDK/PSDK) so that your applications outside of Phoenix can interact
        with the Ontology in a first-class way.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You'll Create</h3>
      <p className="mb-4">
        In this section, we will define Object Types using the <strong>Ontology Management</strong> application.
        Specifically, you will:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Create an <strong>Orders ecom</strong> object type backed by your orders dataset</li>
        <li>Create a <strong>Delivery ecom</strong> object type for delivery information</li>
        <li>Establish a <strong>Link Type</strong> to define the relationship between Orders and Deliveries</li>
        <li>Configure <strong>Action Types</strong> for creating, modifying, and deleting objects</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> Think of Objects as tables in a database, Properties as columns, and Links as foreign key relationships.
        The Ontology provides a business-friendly abstraction layer on top of your raw data.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Prerequisites</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Completed the data transformation steps in Pipeline Builder</li>
        <li>Have cleaned and prepared datasets available (e.g., all_orders)</li>
        <li>Access to the Ontology Management application</li>
      </ul>

      <p className="mb-4">
        Let's get started by creating your first Object Type!
      </p>
    </div>
  );
};

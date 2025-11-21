import React from 'react';

export const CreateYourObject: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Create your Ontology</h2>
      <p className="mb-4">
        Learn how to create Object Types and Link Types in your Ontology using the Ontology Management application.
        In this guide, we will create two Object Types (Orders ecom and Delivery ecom) and establish a relationship between them.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Part 1: Creating the First Object Type - "Orders ecom"</h3>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Open Ontology Management</h3>
      <p className="mb-4">Navigate to the <strong>Ontology Management</strong> application from the Phoenix sidebar.</p>
      <div className="my-6">
        <img src="../../assets/o1.png" alt="Ontology Management Application" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Access Object Types</h3>
      <p className="mb-4">Click on <strong>Object Types</strong> in the left sidebar, then click the <strong>New object type</strong> button.</p>
      <div className="my-6">
        <img src="../../assets/o2.png" alt="Object Types List" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Configure Object Type Metadata</h3>
      <p className="mb-4">In the "Create a new object type" dialog, fill in the following information:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Object Type name (singular):</strong> Orders ecom</li>
        <li><strong>Object Type name (plural):</strong> Orders ecom</li>
        <li><strong>Description:</strong> Orders ecom</li>
      </ul>
      <p className="mb-4">Under <strong>Backing datasource</strong>, click <strong>Select</strong> and choose your dataset that you created in the previous Pipeline Builder step.</p>
      <div className="my-6">
        <img src="../../assets/o3.png" alt="Configure Object Type Metadata" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Click <strong>Next</strong> to proceed to the properties configuration.</p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 4: Configure Properties</h3>
      <p className="mb-4">Configure the properties for your Object Type. Properties define the characteristics and attributes of each object instance:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Primary key:</strong> Select a unique identifier property that will uniquely identify each object instance.
        This should be a column with unique values (e.g., "OrderID", "CustomerID").</li>
        <li><strong>Title property:</strong> Select the property that will display as the object's human-readable name
        in the UI (e.g., "Order Number", "Customer Name", "Product Title").</li>
      </ul>
      <p className="mb-4">
        The properties are automatically mapped from your backing dataset columns. Each column becomes a property
        with an inferred data type (string, number, date, etc.). You can review and adjust the property types if needed.
      </p>
      <div className="my-6">
        <img src="../../assets/o4.png" alt="Configure Properties" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> Choose a primary key that will remain stable over time. Avoid using fields
        that might change, like names or dates. Ideal candidates include order IDs, product SKUs, or customer IDs.
      </p>

      <p className="mb-4">Click <strong>Next</strong> to continue.</p>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> Skip the Permissions step (Step 3) by clicking <strong>Next</strong> if you don't need to configure specific permissions.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 5: Generate Action Types</h3>
      <p className="mb-4">Select the action types you want to generate for this Object Type. By default, the following actions are selected:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Create Test:</strong> Allows creating new object instances</li>
        <li><strong>Modify Test:</strong> Allows modifying existing object properties</li>
        <li><strong>Delete Test:</strong> Allows deleting object instances</li>
      </ul>
      <div className="my-6">
        <img src="../../assets/o5.png" alt="Generate Action Types" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Click <strong>Create</strong> to finalize the Object Type creation.</p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Part 2: Creating the Second Object Type - "Delivery ecom"</h3>

      <p className="mb-4">Repeat Steps 1-5 to create a second Object Type with the following details:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Object Type name (singular):</strong> Delivery ecom</li>
        <li><strong>Object Type name (plural):</strong> Delivery ecom</li>
        <li><strong>Description:</strong> Delivery ecom</li>
        <li><strong>Backing datasource:</strong> Select your delivery dataset (e.g., E-Commerce/sales_with_dates)</li>
      </ul>
      <div className="my-6">
        <img src="../../assets/o6.png" alt="Create Delivery Object Type" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Configure properties and action types as done in Part 1, then click <strong>Create</strong>.</p>
      <div className="my-6">
        <img src="../../assets/o7.png" alt="Delivery Object Type Actions" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Part 3: Creating a Link Type Between Objects</h3>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 6: Access Link Types</h3>
      <p className="mb-4">In the left sidebar of Ontology Management, click on <strong>Link Types</strong>.</p>
      <div className="my-6">
        <img src="../../assets/o8.png" alt="Link Types List" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Click the <strong>New link type</strong> button to create a new link.</p>
      <div className="my-6">
        <img src="../../assets/o9.png" alt="New Link Type Button" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 7: Configure Link Type</h3>
      <p className="mb-4">In the "Create a new link type" dialog, configure the relationship:</p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li><strong>Name:</strong> Order and Delivery</li>
        <li><strong>Description:</strong> ecom</li>
        <li><strong>Select first object type:</strong> Search and select "Order" (or use the search box to find it)</li>
        <li><strong>Select second object type:</strong> Search and select "Delivery"</li>
      </ol>
      <div className="my-6">
        <img src="../../assets/o10.png" alt="Configure Link Type" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 8: Define Cardinality and Keys</h3>
      <p className="mb-4">Configure the relationship properties:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Cardinality:</strong> Select "One" for both sides (one Order has one Delivery)</li>
        <li><strong>Primary Key (Order side):</strong> Orderid</li>
        <li><strong>Foreign Key (Delivery side):</strong> Orderid</li>
      </ul>
      <p className="mb-4">The relationship will be displayed as: "one Delivery has one Order" and "one Order has one Delivery"</p>
      <div className="my-6">
        <img src="../../assets/o11.png" alt="Define Cardinality" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 9: Save the Link Type</h3>
      <p className="mb-4">Review your link configuration and click <strong>Save</strong> to create the relationship.</p>
      <div className="my-6">
        <img src="../../assets/o12.png" alt="Save Link Type" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Success!</strong> You have successfully created two Object Types (Orders ecom and Delivery ecom) and established
        a relationship between them using a Link Type. Your Ontology now represents a structured view of your business data.
      </p>

      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4 italic">
        <strong>Important:</strong> The Primary Key and Foreign Key must match in both object types to establish a valid relationship.
        In this example, both use "Orderid" to link orders with their deliveries.
      </p>
    </div>
  );
};

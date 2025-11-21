import React from 'react';

export const CreateAssignOrderAction: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Registering Action Types in Ontology Management</h2>

      <p className="mb-4">
        Now that you have written your function-backed actions (<code>update_order_status</code> and <code>update_delivery_status</code>),
        you need to register them as Action Types in Ontology Management. This makes them available for use in your applications.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Prerequisites</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Function code repository created and configured</li>
        <li>Functions written and tested locally</li>
        <li>Functions published to your repository</li>
        <li>Access to Ontology Management application</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Navigate to Ontology Management</h3>
      <p className="mb-4">
        Open the <strong>Ontology Management</strong> application from the Phoenix sidebar.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Select Your Object Type</h3>
      <p className="mb-4">
        In the Ontology Management interface:
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Click on <strong>Object Types</strong> in the left sidebar</li>
        <li>Find and select your <strong>Orders ecom</strong> object type from the list</li>
        <li>Click on the object type to open its configuration page</li>
      </ol>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Access the Actions Tab</h3>
      <p className="mb-4">
        Once you're viewing the Orders ecom object type:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Navigate to the <strong>Actions</strong> tab in the left sidebar</li>
        <li>You'll see any existing auto-generated actions (Create, Modify, Delete) and function-backed actions</li>
        <li>The page displays all Action Types with their Display Name, Description, Status, and API Name</li>
      </ul>
      <div className="my-6">
        <img src="../../assets/as2.png" alt="Action Types List" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 4: Create New Action Type</h3>
      <p className="mb-4">
        Click the <strong>New action type</strong> button in the top-right corner to start creating a function-backed action.
      </p>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="font-semibold mb-2">💡 Action Type Options:</p>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li><strong>Auto-generated:</strong> Basic CRUD operations created automatically</li>
          <li><strong>Function-backed:</strong> Custom actions powered by your Python functions</li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 5: Choose Function-Backed Action</h3>
      <p className="mb-4">
        In the "Create a new action type" dialog, you'll see <strong>Step 1: Select an action type you want to configure</strong>:
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Click on the <strong>Function</strong> tab (among Object, Link, Function, Webhook, Interface, Notification options)</li>
        <li>A dropdown will appear to select a function</li>
        <li>You'll see available functions from your function repositories</li>
      </ol>
      <div className="my-6">
        <img src="../../assets/as3.png" alt="Select Function Type" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 6: Select Your Function</h3>
      <p className="mb-4">
        From the function dropdown, you'll see functions available on the Order object:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><code>update_order_payment_status</code> - on Order</li>
        <li><code>update_order_status</code> - on Order</li>
      </ul>
      <p className="mb-4">
        Select the function you want to use (e.g., <code>update_order_status</code>) and click <strong>Next</strong>.
      </p>

      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
        <strong>Note:</strong> If your function doesn't appear in the list, make sure you've published
        your functions to the repository and that the repository has been synchronized.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 7: Configure Action Metadata</h3>
      <p className="mb-4">
        Now you'll see <strong>Step 2: Configure action type metadata</strong>. Provide information about your action:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Action type name:</strong> Enter a name for your action (e.g., "Update Order Status")</li>
        <li><strong>Description:</strong> (Optional) Add a description explaining what this action does</li>
        <li><strong>Icon:</strong> Choose an icon that will represent this action in the UI</li>
      </ul>
      <div className="my-6">
        <img src="../../assets/as4.png" alt="Configure Action Metadata" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4">
        After filling in the metadata, click <strong>Create</strong> to finalize the action type.
      </p>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> The system will automatically map your function parameters to action parameters.
        You can configure parameter details, validation rules, and permissions later by editing the action type.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 8: Verify Action Creation</h3>
      <p className="mb-4">
        After creating the action, you'll see it appear in the Action Types list:
      </p>
      <div className="my-6">
        <img src="../../assets/as5.png" alt="Action Successfully Created" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4">
        Your new action (e.g., "Update_order") will be listed with:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Display Name:</strong> The name you provided</li>
        <li><strong>Description:</strong> Your action description</li>
        <li><strong>Status:</strong> ACTIVE</li>
        <li><strong>API Name:</strong> The API identifier (e.g., update_slot_status)</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 9: Test the Action</h3>
      <p className="mb-4">
        Now that your action is created, test it:
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Click on your newly created action in the list</li>
        <li>Click <strong>Test Action</strong> to verify it works correctly</li>
        <li>Provide test values for the parameters</li>
        <li>Review the response to ensure it matches expectations</li>
        <li>Check that the object was updated as expected</li>
      </ol>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 10: Register Action for Delivery Object</h3>
      <p className="mb-4">
        Repeat the same process for the Delivery object type:
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Select <strong>Delivery ecom</strong> object type in Ontology Management</li>
        <li>Navigate to the <strong>Actions</strong> tab</li>
        <li>Click <strong>New action type</strong></li>
        <li>Choose <strong>Function</strong> tab</li>
        <li>Select the <code>update_delivery_status</code> function</li>
        <li>Configure action metadata (name, description, icon)</li>
        <li>Click <strong>Create</strong> and verify the action appears in the list</li>
      </ol>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <p className="font-semibold mb-2">⚠️ Important Notes:</p>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Make sure your function repository has access to the Order and Delivery object types</li>
          <li>Test your functions locally before publishing them to the repository</li>
          <li>Use proper error handling in your functions to provide meaningful error messages</li>
          <li>Consider adding validation for status values to prevent invalid state transitions</li>
          <li>Add logging to your functions for audit trails and debugging</li>
          <li>Document your actions with clear descriptions and help text for users</li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Troubleshooting Common Issues</h3>

      <div className="mb-4">
        <h4 className="font-semibold mb-2">Function not appearing in the list</h4>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Verify the function is published to your repository</li>
          <li>Check that the repository is synchronized</li>
          <li>Ensure the function signature is compatible with action types</li>
        </ul>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold mb-2">Action execution fails</h4>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Check function logs for error messages</li>
          <li>Verify OSDK client is properly initialized</li>
          <li>Ensure the object type names match exactly (case-sensitive)</li>
          <li>Confirm the function has necessary permissions</li>
        </ul>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold mb-2">Parameters not mapping correctly</h4>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Check parameter names match function signature</li>
          <li>Verify parameter types are compatible</li>
          <li>Review default values for optional parameters</li>
        </ul>
      </div>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Success!</strong> You've successfully registered your function-backed actions in Ontology Management.
        Your custom actions are now ready to be used in applications, workflows, and by end users.
      </p>
    </div>
  );
};

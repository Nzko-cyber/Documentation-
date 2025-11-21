import React from 'react';

export const CreateAutomationCondition: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Creating an Automation - Step 1: Configure Condition</h2>

      <p className="mb-4">
        The first step in creating an automation is defining the <strong>Condition</strong> - when should
        the automation trigger? In this step, you'll select a condition type, choose an object type,
        and define filters to specify exactly which objects should trigger the automation.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">The 3-Step Creation Wizard</h3>
      <p className="mb-4">
        After clicking "+ New automation", you'll see a 3-step wizard in the left sidebar:
      </p>
      <ol className="list-decimal list-inside space-y-1 mb-4 ml-4">
        <li><strong>Condition</strong> - Define when to trigger (current step)</li>
        <li><strong>Effect</strong> - Define what action to execute</li>
        <li><strong>Review & Create</strong> - Finalize and save the automation</li>
      </ol>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1.1: Select Condition Type</h3>
      <p className="mb-4">
        Phoenix Automate supports three condition types. Choose the one that matches your use case:
      </p>

      <div className="my-6">
        <img src="../assets/at3.png" alt="Select Condition Type" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">🟢</span>
            Objects added to set
          </h4>
          <p className="text-sm mb-2"><strong>Trigger when new objects match your criteria</strong></p>
          <p className="text-sm text-gray-700">
            Use this when you want the automation to run when new objects are created or when existing
            objects start matching your filter criteria.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Example:</strong> "When a new Order with status='pending' is created, execute create_delivery action"
          </p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">🟠</span>
            Objects removed from set
          </h4>
          <p className="text-sm mb-2"><strong>Trigger when objects no longer match criteria</strong></p>
          <p className="text-sm text-gray-700">
            Use this when you want the automation to run when objects are deleted or when they stop
            matching your filter criteria (e.g., status changed).
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Example:</strong> "When an Order status changes from 'pending' to 'cancelled', send cancellation notification"
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">🔵</span>
            Objects modified in set
          </h4>
          <p className="text-sm mb-2"><strong>Trigger when object properties change</strong></p>
          <p className="text-sm text-gray-700">
            Use this when you want the automation to run whenever any property of matching objects changes,
            even if they still match your filter criteria.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Example:</strong> "When any property of active Orders changes, log the modification for audit"
          </p>
        </div>
      </div>

      <p className="mb-4">
        For our e-commerce example, we'll select <strong>"Objects added to set"</strong> to create
        automations that trigger when new orders are created.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1.2: Select Object Type</h3>
      <p className="mb-4">
        After selecting the condition type, you'll see the object type selector:
      </p>

      <div className="my-6">
        <img src="../assets/at4.png" alt="Select Object Type" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        The dropdown shows all Object Types available in your Ontology:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>[Automate Example] Support Ticket</li>
        <li>Sale</li>
        <li>NewOrder</li>
        <li>Delivery</li>
        <li>Order Items</li>
        <li><strong>Order</strong> ← We'll select this for our example</li>
        <li>Foodmart Return</li>
        <li>Product Lookup</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> Only object types you have permission to view will appear in this list.
        If you don't see an expected object type, check your permissions in Ontology Management.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1.3: Define Filters</h3>
      <p className="mb-4">
        After selecting the object type, you can define filters to specify which objects should trigger the automation.
      </p>

      <div className="my-6">
        <img src="../assets/at5.png" alt="Define Filters" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        The filter builder has three components:
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li><strong>Select property:</strong> Choose which property to filter on (Orderid, Customerid, Status, Priority, etc.)</li>
        <li><strong>Operator:</strong> Choose comparison operator (equals, not equals, greater than, less than, contains, etc.)</li>
        <li><strong>Value:</strong> Enter the value to compare against</li>
      </ol>

      <p className="mb-4">
        Available properties for the Order object type include:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>Orderid</li>
        <li>Customerid</li>
        <li>Value</li>
        <li>Priority</li>
        <li>Risk</li>
        <li>Status</li>
        <li>Deliverytime</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1.4: Preview Results</h3>
      <p className="mb-4">
        Click the <strong>"Preview"</strong> button to see which objects currently match your filter criteria:
      </p>

      <div className="my-6">
        <img src="../assets/at6.png" alt="Preview Results" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        The preview shows real data from your Ontology, allowing you to verify your filter is configured correctly:
      </p>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left py-1 px-2">orderid</th>
              <th className="text-left py-1 px-2">customerid</th>
              <th className="text-left py-1 px-2">priority</th>
              <th className="text-left py-1 px-2">risk</th>
              <th className="text-left py-1 px-2">status</th>
              <th className="text-left py-1 px-2">paymentstatus</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="py-1 px-2">ORD-2024-001</td>
              <td className="py-1 px-2">CUST-001</td>
              <td className="py-1 px-2">HIGH</td>
              <td className="py-1 px-2">HIGH</td>
              <td className="py-1 px-2">LOW</td>
              <td className="py-1 px-2">PROCESSED</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-1 px-2">ORD-2024-002</td>
              <td className="py-1 px-2">CUST-002</td>
              <td className="py-1 px-2">MEDIUM</td>
              <td className="py-1 px-2">LOW</td>
              <td className="py-1 px-2">SHIPPED</td>
              <td className="py-1 px-2">PROCESSED</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-1 px-2">ORD-2024-003</td>
              <td className="py-1 px-2">CUST-003</td>
              <td className="py-1 px-2">CRITICAL</td>
              <td className="py-1 px-2">CRITICAL</td>
              <td className="py-1 px-2">ACTIVE</td>
              <td className="py-1 px-2">PROCESSED</td>
            </tr>
          </tbody>
        </table>
        <p className="text-xs text-gray-600 mt-2">...and 7 more rows (10+ objects total matching filter)</p>
      </div>

      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
        <strong>Important:</strong> The preview shows objects that <em>currently</em> match your criteria.
        When the automation is active, it will trigger for <em>new</em> objects that match (or for objects
        that <em>start</em> matching if they're modified).
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1.5: Finalize Filter Configuration</h3>
      <p className="mb-4">
        For our example, let's configure a filter: <strong>Status equals "open"</strong>
      </p>

      <div className="my-6">
        <img src="../assets/at7.png" alt="Filter Configured" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        Once your filter is configured:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>The filter displays as: <code className="bg-gray-100 px-2 py-1 rounded">Status equals open</code></li>
        <li>The <strong>"Next"</strong> button becomes active (blue)</li>
        <li>You can add additional filters by clicking the "+ Add" button (multiple filters use AND logic)</li>
        <li>You can remove filters by clicking the trash icon 🗑️</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Adding Multiple Filters (Advanced)</h3>
      <p className="mb-4">
        You can add multiple filter conditions. All conditions must be true (AND logic):
      </p>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm mb-2"><strong>Example with multiple filters:</strong></p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>Status equals "pending"</li>
          <li>AND Priority equals "high"</li>
          <li>AND Value greater than 1000</li>
        </ul>
        <p className="text-sm text-gray-600 mt-2">
          → Only objects matching ALL three conditions will trigger the automation
        </p>
      </div>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Best Practice:</strong> Start with simple filters and test thoroughly before adding complex
        multi-condition logic. Use the Preview button frequently to verify your filters match the expected objects.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Next Steps</h3>
      <p className="mb-4">
        Now that your condition is configured, click the <strong>"Next"</strong> button to proceed to
        Step 2: Configure Effect.
      </p>
    </div>
  );
};

import React from 'react';

export const CreateAutomationEffect: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Creating an Automation - Step 2: Configure Effect</h2>

      <p className="mb-4">
        After defining when the automation should trigger (Condition), the next step is defining
        <strong> what action to execute</strong> (Effect). In this step, you'll select an effect type,
        choose a specific action, configure its parameters, and select an execution strategy.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2.1: Select Effect Type</h3>
      <p className="mb-4">
        Phoenix Automate supports three effect types:
      </p>

      <div className="my-6">
        <img src="../assets/at8.png" alt="Select Effect Type" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">⚡</span>
            Execute Action
          </h4>
          <p className="text-sm mb-2"><strong>Run a Action on matching objects</strong></p>
          <p className="text-sm text-gray-700">
            Execute any Action Type that you've registered in Ontology Management. This is the most common
            effect type and allows you to leverage all your existing actions.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Use when:</strong> You want to modify objects, create related objects, or execute business logic
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">📧</span>
            Send Notification
          </h4>
          <p className="text-sm mb-2"><strong>Notify users or channels about matching objects</strong></p>
          <p className="text-sm text-gray-700">
            Send notifications to specific users, teams, or communication channels when conditions are met.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Status:</strong> Coming in future release (MVP 4)
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">💻</span>
            Call Function
          </h4>
          <p className="text-sm mb-2"><strong>Execute custom function from Function Registry</strong></p>
          <p className="text-sm text-gray-700">
            Execute Python functions registered in the Function Registry for complex custom logic
            that goes beyond standard actions.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Status:</strong> Coming in future release (MVP 4)
          </p>
        </div>
      </div>

      <p className="mb-4">
        For our e-commerce example, we'll select <strong>"Execute Action"</strong> to run the
        "Create new order" action when the condition is met.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2.2: Select an Action</h3>
      <p className="mb-4">
        After clicking "Add" on Execute Action, you'll see a dropdown with all available actions:
      </p>

      <div className="my-6">
        <img src="../assets/at9.png" alt="Select Action" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        The dropdown shows actions from Ontology Management:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>Assign developer to issue</li>
        <li>Mark issue as processed</li>
        <li>create_delivery</li>
        <li>Change delivery carrier name</li>
        <li>Delete sale action</li>
        <li><strong>Create new order</strong> ← We'll select this</li>
        <li>Assign scenario to operations</li>
        <li>Run optimization</li>
        <li>Update scenario</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> Only actions that you have permission to execute will appear in this list.
        These are the same Action Types you registered in the "Configuring Actions" section.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2.3: Configure Action Parameters</h3>
      <p className="mb-4">
        After selecting an action, you'll see all its parameters that need to be configured:
      </p>

      <div className="my-6">
        <img src="../assets/at10.png" alt="Configure Parameters" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        The parameter configuration panel shows:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Selected Action:</strong> "Create new order" on 🔵 Order object</li>
        <li><strong>Custom Parameters:</strong> 10 parameters (shown in blue badge)</li>
        <li>Each parameter row with: Parameter name → Mapping selection → Edit icon ✏️</li>
      </ul>

      <p className="mb-4">
        Parameters for "Create new order" action:
      </p>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Order Id</li>
          <li>Customer Id</li>
          <li>Value</li>
          <li>Priority</li>
          <li>Risk</li>
          <li>Status</li>
          <li>Delivery Time</li>
          <li>Order Datetime</li>
          <li>Payment Status</li>
          <li>Generate Primary Key</li>
        </ol>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2.4: Map Parameters - Column Mode</h3>
      <p className="mb-4">
        Click on any parameter to configure how it should be populated. There are two modes:
        <strong> Column</strong> (dynamic) and <strong>Value</strong> (static).
      </p>

      <div className="my-6">
        <img src="../assets/at11.png" alt="Parameter Mapping - Column" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Column Mode (Dynamic Properties)</h4>
      <p className="mb-4">
        <strong>Column mode</strong> maps parameters to object properties dynamically. This means the parameter
        value will come from the triggering object's property at runtime.
      </p>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="text-sm mb-2"><strong>Example:</strong></p>
        <p className="text-sm mb-2">Parameter: <code className="bg-white px-2 py-1 rounded">Order Id</code></p>
        <p className="text-sm mb-2">Mapping: <code className="bg-white px-2 py-1 rounded">Column → Orderid</code></p>
        <p className="text-sm text-gray-700 mt-2">
          When automation executes, the <code className="bg-white px-1 py-0.5 rounded text-xs">Order Id</code> parameter
          will automatically receive the value from the triggering object's
          <code className="bg-white px-1 py-0.5 rounded text-xs">Orderid</code> property.
        </p>
      </div>

      <p className="mb-4">
        Available columns to map from:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>Orderid ✅ (selected for "Order Id" parameter)</li>
        <li>Customerid</li>
        <li>Value</li>
        <li>Priority</li>
        <li>Risk</li>
        <li>Status</li>
        <li>Deliverytime</li>
        <li>Orderdatetime</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2.5: Map Parameters - Value Mode</h3>

      <div className="my-6">
        <img src="../assets/at12.png" alt="Parameter Mapping - Value" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Value Mode (Static Values)</h4>
      <p className="mb-4">
        <strong>Value mode</strong> allows you to enter a static value that will be used for all executions.
      </p>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
        <p className="text-sm mb-2"><strong>Example:</strong></p>
        <p className="text-sm mb-2">Parameter: <code className="bg-white px-2 py-1 rounded">Delivery Time</code></p>
        <p className="text-sm mb-2">Mode: <code className="bg-white px-2 py-1 rounded">Value</code></p>
        <p className="text-sm mb-2">Value: <code className="bg-white px-2 py-1 rounded">null</code> (or "2 business days", "24 hours", etc.)</p>
        <p className="text-sm text-gray-700 mt-2">
          Every execution will use this static value, regardless of the triggering object's properties.
        </p>
      </div>

      <h4 className="font-semibold mt-4 mb-2">Column vs Value: When to Use Each</h4>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left py-2">Mode</th>
              <th className="text-left py-2">Use When</th>
              <th className="text-left py-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>Column</strong></td>
              <td className="py-2">Value should come from object</td>
              <td className="py-2">Order Id → Orderid property</td>
            </tr>
            <tr>
              <td className="py-2"><strong>Value</strong></td>
              <td className="py-2">Same value for all executions</td>
              <td className="py-2">Status → "pending" (always)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2.6: Complete Parameter Configuration</h3>
      <p className="mb-4">
        Configure all required parameters by mapping them to columns or values:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">Example configuration for "Create new order":</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>Order Id → <strong>Orderid</strong> (Column)</li>
          <li>Customer Id → <strong>Customerid</strong> (Column)</li>
          <li>Value → <strong>Value</strong> (Column)</li>
          <li>Priority → <strong>Priority</strong> (Column)</li>
          <li>Risk → <strong>Risk</strong> (Column)</li>
          <li>Status → <strong>Status</strong> (Column)</li>
          <li>Delivery Time → <strong>null</strong> (Value)</li>
          <li>Order Datetime → <strong>Orderdatetime</strong> (Column)</li>
          <li>Payment Status → <strong>Paymentstatus</strong> (Column)</li>
          <li>Generate Primary Key → <strong>true</strong> (Value)</li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2.7: Select Execution Strategy</h3>
      <p className="mb-4">
        The final configuration for the effect is choosing how the action should be executed when multiple
        objects match the condition:
      </p>

      <div className="my-6">
        <img src="../assets/at13.png" alt="Execution Strategy" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-blue-50 border border-blue-300 border-2 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">📚</span>
            Per Object (DEFAULT) ✅
          </h4>
          <p className="text-sm mb-2"><strong>Execute action separately for each matching object</strong></p>
          <p className="text-sm text-gray-700">
            The action runs once for each object that triggered the automation. If 5 orders match the condition,
            the action executes 5 times (once per order).
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Use when:</strong> Each object needs independent processing (most common)
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">📦</span>
            Batch (all objects at once)
          </h4>
          <p className="text-sm mb-2"><strong>Execute action once with all matching objects as a batch</strong></p>
          <p className="text-sm text-gray-700">
            The action runs once with all matching objects passed as a batch. If 5 orders match, the action
            executes 1 time with all 5 orders.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Use when:</strong> You need to process multiple objects together (e.g., bulk operations)
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">📊</span>
            Aggregated (summary)
          </h4>
          <p className="text-sm mb-2"><strong>Execute action once with aggregate statistics from all objects</strong></p>
          <p className="text-sm text-gray-700">
            The action runs once with aggregated data (count, sum, average, etc.) from all matching objects.
            If 5 orders match, the action executes 1 time with summary statistics.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Use when:</strong> You need summary metrics, not individual object data (e.g., daily reports)
          </p>
        </div>
      </div>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Recommendation:</strong> Start with <strong>"Per Object"</strong> strategy for most use cases.
        It's the most straightforward and handles each object independently. Use Batch or Aggregated for
        advanced scenarios only.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Effect Configuration Complete</h3>
      <p className="mb-4">
        Once you've:
      </p>
      <ol className="list-decimal list-inside space-y-1 mb-4 ml-4">
        <li>Selected an effect type (Execute Action)</li>
        <li>Chosen a specific action (Create new order)</li>
        <li>Configured all required parameters (10 parameters mapped)</li>
        <li>Selected an execution strategy (Per Object)</li>
      </ol>

      <p className="mb-4">
        The <strong>"Next"</strong> button becomes active. Click it to proceed to Step 3: Review & Create.
      </p>
    </div>
  );
};

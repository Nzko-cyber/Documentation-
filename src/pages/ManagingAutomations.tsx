import React from 'react';

export const ManagingAutomations: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Managing and Monitoring Automations</h2>

      <p className="mb-4">
        After creating an automation, you'll want to monitor its performance, view execution history,
        and manage its lifecycle. The automation details page provides all the tools you need.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Accessing Automation Details</h3>
      <p className="mb-4">
        From the main Automations list, click on any automation name to open its details page.
      </p>

      <div className="my-6">
        <img src="../assets/at15.png" alt="Automation Details Page" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Page Layout Overview</h3>
      <p className="mb-4">
        The automation details page consists of three main areas:
      </p>

      <h4 className="font-semibold mt-4 mb-2">1. Left Sidebar - Navigation</h4>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>← Back:</strong> Return to the Automations list
        </li>
        <li>
          <strong>📊 Overview:</strong> Main page showing automation flow and details (currently active)
        </li>
        <li>
          <strong>🕒 History:</strong> View detailed execution history with timestamps and results
        </li>
        <li>
          <strong>⚡ Execute:</strong> Manually trigger the automation for testing
        </li>
      </ul>

      <h4 className="font-semibold mt-4 mb-2">2. Center Panel - Automation Flow</h4>
      <p className="mb-4">
        The center panel displays a visual representation of the automation workflow:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <h4 className="font-semibold mb-3">Automation flow</h4>
        <div className="space-y-3">
          <div className="bg-white border border-gray-200 rounded p-3">
            <p className="font-semibold text-lg mb-1">Automate Ecom</p>
          </div>
          <div className="text-center text-gray-400">↓</div>
          <div className="bg-green-50 border border-green-200 rounded p-3">
            <p className="font-semibold mb-1">Condition</p>
            <p className="text-sm">ObjectCreated</p>
            <p className="text-sm text-gray-600">Filter: Status_1 =</p>
          </div>
          <div className="text-center text-gray-400">↓</div>
          <div className="bg-blue-50 border border-blue-200 rounded p-3">
            <p className="font-semibold mb-1">Effect</p>
            <p className="text-sm">create_order_object</p>
            <p className="text-sm text-gray-600">Parameters: 10</p>
          </div>
        </div>
      </div>

      <p className="mb-4">
        This visualization shows:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li><strong>Automation Name:</strong> "Automate Ecom"</li>
        <li><strong>Condition:</strong> ObjectCreated with filter (Status_1 =)</li>
        <li><strong>Effect:</strong> create_order_object action with 10 parameters</li>
        <li><strong>Flow direction:</strong> Top to bottom with arrows showing the execution path</li>
      </ul>

      <h4 className="font-semibold mt-4 mb-2">3. Right Panel - Automation Details</h4>
      <p className="mb-4">
        The right sidebar provides comprehensive information about the automation:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <h4 className="font-semibold mb-3">Automation details</h4>
        <p className="text-sm text-gray-600 mb-3">General information about the automation</p>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">State</span>
            <span className="text-green-600 font-semibold">🟢 ACTIVE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Object type</span>
            <span className="font-semibold">Order</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Created at</span>
            <span>Nov 14, 2025, 06:07 AM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Last updated at</span>
            <span>Nov 14, 2025, 06:07 AM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Expiry</span>
            <span>May 14, 2026, 06:59 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Location</span>
            <span className="text-xs">📁 /e_commerce/88c567fc...</span>
          </div>
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Execution Statistics</h3>
      <p className="mb-4">
        Below the automation details, you'll find execution statistics:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <h4 className="font-semibold mb-2">Execution Statistics</h4>
        <p className="text-sm text-gray-600 mb-2">Recent automation run metrics</p>
        <p className="text-sm text-gray-500 text-center py-4">No executions yet</p>
      </div>

      <p className="mb-4">
        For new automations, this shows "No executions yet". After the automation runs, you'll see:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>Total number of executions</li>
        <li>Success rate (percentage)</li>
        <li>Failed executions count</li>
        <li>Average execution time</li>
        <li>Last execution timestamp</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Event Chart</h3>
      <p className="mb-4">
        The center panel also includes an Event Chart section:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-semibold">Event chart</h4>
          <a href="#" className="text-blue-600 text-sm">See event log →</a>
        </div>
        <p className="text-sm text-gray-500 text-center py-8">Event chart placeholder</p>
      </div>

      <p className="mb-4">
        Once the automation executes, this chart will visualize:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>Execution timeline</li>
        <li>Success vs failure rates over time</li>
        <li>Execution frequency patterns</li>
        <li>Click "See event log →" for detailed execution records</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Management Actions</h3>
      <p className="mb-4">
        The right panel provides four key management actions:
      </p>

      <div className="my-6">
        <img src="../assets/at16.png" alt="Management Actions" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2">✏️ Edit</h4>
          <p className="text-sm text-gray-700">
            Modify the automation configuration:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-sm">
            <li>Change condition filters</li>
            <li>Update action parameters</li>
            <li>Modify execution strategy</li>
            <li>Update name, description, or expiry date</li>
          </ul>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Note:</strong> Editing pauses the automation temporarily during updates
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2">⏸️ Pause</h4>
          <p className="text-sm text-gray-700">
            Temporarily disable the automation without deleting it:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-sm">
            <li>Stops monitoring for new events</li>
            <li>Preserves all configuration and history</li>
            <li>Status changes to ⏸️ PAUSED</li>
            <li>Can be resumed at any time</li>
          </ul>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Use when:</strong> Temporarily suspending automation during maintenance or testing
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2">▶️ Manual Trigger</h4>
          <p className="text-sm text-gray-700">
            Execute the automation immediately for testing:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-sm">
            <li>Runs the automation once manually</li>
            <li>Uses current objects matching the condition</li>
            <li>Useful for testing before activating</li>
            <li>Results appear in execution history</li>
          </ul>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Best Practice:</strong> Test with Manual Trigger before relying on automatic execution
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2">🗑️ Delete</h4>
          <p className="text-sm text-gray-700">
            Permanently remove the automation:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-sm">
            <li>Deletes the automation configuration</li>
            <li>Stops all monitoring immediately</li>
            <li>Execution history is preserved (read-only)</li>
            <li>Cannot be undone</li>
          </ul>
          <p className="text-sm text-yellow-700 mt-2">
            <strong>⚠️ Warning:</strong> Use Pause instead if you might need the automation later
          </p>
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Viewing Execution History</h3>
      <p className="mb-4">
        Click <strong>"History"</strong> in the left sidebar to view detailed execution logs:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Timestamp of each execution</li>
        <li>Success or failure status</li>
        <li>Objects that triggered the automation</li>
        <li>Action execution results</li>
        <li>Error messages for failed executions</li>
        <li>Execution duration</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> Regularly review execution history to identify patterns, errors, or opportunities
        for optimization. Failed executions often reveal permission issues or misconfigured parameters.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Automation Lifecycle Best Practices</h3>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <ol className="list-decimal list-inside space-y-2 text-sm">
          <li>
            <strong>Test with Manual Trigger:</strong> Before activating, use manual trigger to verify configuration
          </li>
          <li>
            <strong>Start Paused:</strong> Create automations in paused state, test thoroughly, then activate
          </li>
          <li>
            <strong>Monitor Initially:</strong> Watch execution statistics closely after activation
          </li>
          <li>
            <strong>Review History Weekly:</strong> Check for errors or unexpected patterns
          </li>
          <li>
            <strong>Document Changes:</strong> Update description when editing automation logic
          </li>
          <li>
            <strong>Set Expiry Dates:</strong> For temporary automations, use expiry dates instead of manual deletion
          </li>
          <li>
            <strong>Pause Before Editing:</strong> Pause automation before making significant changes
          </li>
          <li>
            <strong>Clean Up Unused:</strong> Delete or archive automations that are no longer needed
          </li>
        </ol>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Troubleshooting Common Issues</h3>

      <div className="space-y-3 mb-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <h4 className="font-semibold text-sm mb-1">Automation not triggering</h4>
          <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
            <li>Check automation status is ACTIVE, not PAUSED</li>
            <li>Verify filter criteria match expected objects</li>
            <li>Confirm objects are being indexed (check Object Set Service)</li>
            <li>Review permissions for the automation owner</li>
          </ul>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <h4 className="font-semibold text-sm mb-1">Executions failing</h4>
          <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
            <li>Check execution history for error messages</li>
            <li>Verify action parameters are correctly mapped</li>
            <li>Confirm owner has permission to execute the action</li>
            <li>Test action independently in Ontology Management</li>
          </ul>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <h4 className="font-semibold text-sm mb-1">Too many executions</h4>
          <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
            <li>Review filter criteria - may be too broad</li>
            <li>Check for unintended object modifications triggering condition</li>
            <li>Consider using "Objects modified in set" with specific property filters</li>
            <li>Pause automation and adjust filters before reactivating</li>
          </ul>
        </div>
      </div>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Success!</strong> You now know how to create, monitor, and manage automations in Phoenix.
        Your automations will handle repetitive tasks automatically, freeing you to focus on strategic work.
      </p>
    </div>
  );
};

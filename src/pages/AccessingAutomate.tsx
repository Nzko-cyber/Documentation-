import React from 'react';

export const AccessingAutomate: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Accessing the Automate Application</h2>

      <p className="mb-4">
        The Automate application is accessible from the Phoenix sidebar. Let's explore how to open it
        and understand the main interface.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Open Automate from Sidebar</h3>
      <p className="mb-4">
        In the Phoenix application, locate the sidebar on the left side of your screen.
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Look for the <strong>Automate</strong> option in the sidebar under the APPS section</li>
        <li>The Automate icon appears as a robot/automation symbol</li>
        <li>Click on <strong>Automate</strong> to open the application</li>
      </ol>

      <div className="my-6">
        <img src="../assets/at1.png" alt="Automate in Sidebar" className="border border-gray-300 rounded-lg shadow-sm w-full" />
        <p className="text-sm text-gray-600 mt-2">The Automate application in the Phoenix sidebar</p>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Understanding the Automate Interface</h3>
      <p className="mb-4">
        Once opened, the Automate application displays three main areas:
      </p>

      <h4 className="font-semibold mt-4 mb-2">1. Left Panel - Filter Sidebar</h4>
      <p className="mb-2">The left panel provides quick filters to view different automation states:</p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li><strong>All Automations:</strong> Shows total count of all automations</li>
        <li><strong>Active:</strong> Currently running automations</li>
        <li><strong>Paused:</strong> Temporarily disabled automations</li>
        <li><strong>Error:</strong> Automations with execution errors</li>
        <li><strong>Muted:</strong> Automations with notifications disabled</li>
        <li><strong>Expired:</strong> Automations past their expiry date</li>
        <li><strong>Recently Triggered:</strong> Automations that executed recently</li>
      </ul>

      <h4 className="font-semibold mt-4 mb-2">2. Main Panel - Automations List</h4>
      <p className="mb-2">The central panel displays a table with all your automations:</p>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left py-2">Column</th>
              <th className="text-left py-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>NAME</strong></td>
              <td className="py-2">Automation name and trigger description</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>OBJECT TYPE</strong></td>
              <td className="py-2">The object type this automation monitors</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>STATUS</strong></td>
              <td className="py-2">Current state (🟢 ACTIVE, ⏸️ PAUSED)</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>LAST RUN</strong></td>
              <td className="py-2">Timestamp of most recent execution</td>
            </tr>
            <tr>
              <td className="py-2"><strong>ACTIONS</strong></td>
              <td className="py-2">Delete button (🗑️) for quick removal</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4 className="font-semibold mt-4 mb-2">3. Top Bar - Search and Create</h4>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li><strong>Search automation...</strong> - Search bar to filter automations by name</li>
        <li><strong>+ New automation</strong> - Green button in the top-right to create new automations</li>
      </ul>

      <div className="my-6">
        <img src="../assets/at2.png" alt="Automate Main Interface" className="border border-gray-300 rounded-lg shadow-sm w-full" />
        <p className="text-sm text-gray-600 mt-2">Main Automate interface showing list of automations</p>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Example Automations in the List</h3>
      <p className="mb-4">
        In the screenshot above, you can see several example automations:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>"FOR TEST CREATE DELIVERY"</strong> - Objects added to set
          <br />
          <span className="text-sm text-gray-600">Object Type: FOR_NEW_ORDER | Status: 🟢 ACTIVE | Last Run: Nov 13, 2025, 06:47 AM</span>
        </li>
        <li>
          <strong>"my test automation"</strong> - Objects added to set
          <br />
          <span className="text-sm text-gray-600">Object Type: Operation | Status: 🟢 ACTIVE | Last Run: Not executed yet</span>
        </li>
        <li>
          <strong>"For Create scenario"</strong> - Objects added to set
          <br />
          <span className="text-sm text-gray-600">Object Type: Scenario | Status: 🟢 ACTIVE | Last Run: Nov 11, 2025, 12:21 PM</span>
        </li>
        <li>
          <strong>"[Creating new Devievery Object Automation] Delivery Object"</strong>
          <br />
          <span className="text-sm text-gray-600">Object Type: Delivery | Status: ⏸️ PAUSED | Last Run: Nov 11, 2025, 09:46 AM</span>
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Understanding Status Indicators</h3>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <ul className="space-y-2">
          <li>
            <strong>🟢 ACTIVE:</strong> Automation is running and monitoring for matching events
          </li>
          <li>
            <strong>⏸️ PAUSED:</strong> Automation is temporarily disabled (not monitoring events)
          </li>
          <li>
            <strong>Last Run: "Not executed yet":</strong> Automation created but hasn't triggered
          </li>
          <li>
            <strong>Last Run: Date/Time:</strong> Most recent execution timestamp
          </li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Interacting with Automations</h3>
      <p className="mb-4">
        From the main list, you can:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Click on automation name:</strong> Opens the automation details page</li>
        <li><strong>Use filters:</strong> Click filter options in left sidebar to narrow the list</li>
        <li><strong>Search:</strong> Type in the search bar to find specific automations</li>
        <li><strong>Delete:</strong> Click the 🗑️ icon to remove an automation</li>
        <li><strong>Create new:</strong> Click "+ New automation" button to start creation wizard</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> Start by exploring existing automations to understand how they're configured
        before creating your own. Click on any automation name to view its details.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Next Steps</h3>
      <p className="mb-4">
        Now that you understand the Automate interface, let's create your first automation!
        Click the <strong>"+ New automation"</strong> button to begin.
      </p>
    </div>
  );
};

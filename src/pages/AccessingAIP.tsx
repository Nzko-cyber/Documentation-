import React from 'react';

export const AccessingAIP: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Accessing AIP Logic</h2>

      <p className="mb-4">
        The AIP Logic application is accessible from the Phoenix sidebar. Let's explore how to open it
        and understand the main interface.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Open AIP Logic from Sidebar</h3>
      <p className="mb-4">
        In the Phoenix application, locate the sidebar on the left side of your screen.
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Look for <strong>AIP Logic</strong> in the sidebar under the APPS section</li>
        <li>The AIP Logic icon appears with a sparkles symbol ✨</li>
        <li>Click on <strong>AIP Logic</strong> to open the application</li>
      </ol>

      <div className="my-6">
        <img src="../assets/ap1.png" alt="AIP Logic in Sidebar" className="border border-gray-300 rounded-lg shadow-sm w-full" />
        <p className="text-sm text-gray-600 mt-2">The AIP Logic application in the Phoenix sidebar</p>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Understanding the AIP Logic Interface</h3>
      <p className="mb-4">
        Once opened, the AIP Logic application displays:
      </p>

      <h4 className="font-semibold mt-4 mb-2">Build no-code Ontology functions</h4>
      <p className="mb-4">
        The main heading describes AIP Logic as a no-code app to build, test, and release functions powered by LLMs.
        This enables automated business processes that leverage the ontology, without the complexity of dev environments and API calls.
      </p>

      <h4 className="font-semibold mt-4 mb-2">My Logic functions Section</h4>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm mb-2"><strong>Create your first Logic function</strong></p>
        <p className="text-sm text-gray-700 mb-3">
          Use our point-and-click interface to create functions powered by AI that interact with your ontology
        </p>
        <p className="text-sm"><strong>+ Create new logic</strong> button to start building</p>
      </div>

      <div className="space-y-3 mb-4">
        <div className="bg-white border border-gray-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">Create functions with no code</p>
          <p className="text-xs text-gray-600">No need to code, just point and click</p>
        </div>

        <div className="bg-white border border-gray-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">Leverage AI in your functions</p>
          <p className="text-xs text-gray-600">Use AI to supercharge your functions</p>
        </div>
      </div>

      <h4 className="font-semibold mt-4 mb-2">All Logic functions Section</h4>
      <p className="mb-4">
        This section displays all existing logic functions in your workspace:
      </p>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left py-1 px-2">Name</th>
              <th className="text-left py-1 px-2">Created</th>
              <th className="text-left py-1 px-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="py-1 px-2">new test</td>
              <td className="py-1 px-2 text-gray-600">15:21:46 06-11-2025 by Default</td>
              <td className="py-1 px-2"><span className="text-blue-600">Open →</span></td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-1 px-2">AIP Issue Triage System</td>
              <td className="py-1 px-2 text-gray-600">13:19:57 06-11-2025 by Default</td>
              <td className="py-1 px-2"><span className="text-blue-600">Open →</span></td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-1 px-2">test design flow</td>
              <td className="py-1 px-2 text-gray-600">13:09:16 05-11-2025 by Default</td>
              <td className="py-1 px-2"><span className="text-blue-600">Open →</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Creating a New Logic Function</h3>
      <p className="mb-4">
        To create a new logic function:
      </p>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Click the <strong>"+ Create new logic"</strong> button</li>
        <li>A save dialog will appear</li>
        <li>Enter a name for your logic function</li>
        <li>Click "Save" or "Clear" to reset</li>
      </ol>

      <div className="my-6">
        <img src="../assets/ap2.png" alt="Save Logic Dialog" className="border border-gray-300 rounded-lg shadow-sm w-full" />
        <p className="text-sm text-gray-600 mt-2">Dialog to name and save your new logic function</p>
      </div>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> Use descriptive names for your logic functions that indicate their purpose,
        such as "Order Risk Assessment" or "Customer Support Triage". This makes it easier to find and manage
        your workflows later.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">The Workflow Canvas</h3>
      <p className="mb-4">
        After creating a new logic, you'll be taken to the workflow canvas where you can build your automation.
      </p>

      <div className="my-6">
        <img src="../assets/ap3.png" alt="Empty Workflow Canvas" className="border border-gray-300 rounded-lg shadow-sm w-full" />
        <p className="text-sm text-gray-600 mt-2">New workflow with Input and Output nodes</p>
      </div>

      <h4 className="font-semibold mt-4 mb-2">Canvas Features</h4>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Input Node:</strong> Pre-added node where you define workflow inputs</li>
        <li><strong>Output Node:</strong> Pre-added node where you define workflow outputs</li>
        <li><strong>Toolbar:</strong> Bottom-left controls for zoom, fit, center, lock</li>
        <li><strong>Top Bar:</strong> Save, Publish, and view options</li>
        <li><strong>Right Panel:</strong> Configuration panel for selected node (appears when you click a node)</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Next Steps</h3>
      <p className="mb-4">
        Now that you're familiar with the interface, let's start building your first AI workflow!
      </p>
    </div>
  );
};

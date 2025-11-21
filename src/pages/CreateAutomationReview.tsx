import React from 'react';

export const CreateAutomationReview: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Creating an Automation - Step 3: Review & Create</h2>

      <p className="mb-4">
        The final step in creating an automation is reviewing all configurations and providing metadata
        about the automation. This step ensures everything is correct before activating the automation.
      </p>

      <div className="my-6">
        <img src="../assets/at14.png" alt="Review & Create" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Summary Section</h3>
      <p className="mb-4">
        At the top of the review page, provide basic information about your automation:
      </p>

      <h4 className="font-semibold mt-4 mb-2">1. Name * (Required)</h4>
      <p className="mb-4">
        Enter a descriptive name for your automation:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>Keep it concise but descriptive (e.g., "Auto-create delivery for new orders")</li>
        <li>Include the condition and action in the name for clarity</li>
        <li>Use consistent naming conventions across your automations</li>
      </ul>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">Good naming examples:</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>"Automate Ecom" - Clear, project-specific</li>
          <li>"Create delivery for shipped orders" - Describes what it does</li>
          <li>"High-priority order notification" - Indicates urgency level</li>
          <li>"Daily order summary report" - Shows frequency and purpose</li>
        </ul>
      </div>

      <h4 className="font-semibold mt-4 mb-2">2. Description (Optional)</h4>
      <p className="mb-4">
        Add a detailed description explaining:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>What business process this automation supports</li>
        <li>When and why it should trigger</li>
        <li>What the expected outcome is</li>
        <li>Any special considerations or dependencies</li>
      </ul>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">Example description:</p>
        <p className="text-sm text-gray-700">
          "This automation creates a new order object whenever an Order with status='open' is added to the system.
          It maps all order properties from the triggering event and executes the create_new_order action.
          Part of the e-commerce order processing workflow."
        </p>
      </div>

      <h4 className="font-semibold mt-4 mb-2">3. Save Location * (Required)</h4>
      <p className="mb-4">
        Select a folder where the automation configuration will be stored:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Click the <strong>"Browse"</strong> button to select a folder</li>
        <li>Choose a project folder (e.g., <code className="bg-gray-100 px-2 py-1 rounded">/e_commerce/...</code>)</li>
        <li>The field shows: <span className="text-red-600">"Save location (project/folder) is required"</span> until selected</li>
        <li>Organize automations by project or business domain for easier management</li>
      </ul>

      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
        <strong>Important:</strong> You must select a save location before you can create the automation.
        The "Create automation" button remains disabled until this field is filled.
      </p>

      <h4 className="font-semibold mt-4 mb-2">4. Expiry Date (Optional)</h4>
      <p className="mb-4">
        Set an optional expiration date for the automation:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>Click the date picker to select a date (e.g., "May 14, 2026")</li>
        <li>After this date, the automation will stop triggering</li>
        <li>Useful for temporary automations or time-limited campaigns</li>
        <li>Leave blank if the automation should run indefinitely</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Condition Review</h3>
      <p className="mb-4">
        The Condition section displays a summary of when the automation will trigger:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <h4 className="font-semibold mb-2">Condition</h4>
        <p className="text-sm mb-1"><strong>Objects added to set</strong></p>
        <p className="text-sm text-gray-600">Trigger when new objects match your criteria</p>
      </div>

      <p className="mb-4">
        This shows:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>The condition type you selected (Objects added to set)</li>
        <li>The object type being monitored</li>
        <li>Any filters applied (not fully visible in summary, but stored in configuration)</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Effects Review</h3>
      <p className="mb-4">
        The Effects section shows what action will be executed:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <h4 className="font-semibold mb-2">Effects</h4>
        <div className="flex items-center justify-between">
          <p className="text-sm"><strong>Create new order</strong></p>
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">● 10 PARAMS</span>
        </div>
      </div>

      <p className="mb-4">
        This displays:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>The action name (Create new order)</li>
        <li>Number of configured parameters (10 PARAMS)</li>
        <li>The execution strategy (not visible in summary, but stored)</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Execution Strategy Review</h3>
      <p className="mb-4">
        The execution strategy you selected (Per Object, Batch, or Aggregated) is stored in the configuration.
        In the screenshot, it's not explicitly shown in the summary but will be used when the automation executes.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Creating the Automation</h3>
      <p className="mb-4">
        Once you've filled in all required fields:
      </p>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>Name:</strong> Enter a descriptive name (e.g., "Automate Ecom")
        </li>
        <li>
          <strong>Description:</strong> (Optional) Add details about the automation
        </li>
        <li>
          <strong>Save location:</strong> Click "Browse" and select a project folder
        </li>
        <li>
          <strong>Expiry Date:</strong> (Optional) Set expiration if needed
        </li>
        <li>
          Review the Condition and Effects summary to ensure everything is correct
        </li>
        <li>
          The <strong>"Create automation"</strong> button becomes active (blue)
        </li>
        <li>
          Click <strong>"Create automation"</strong> to save and activate
        </li>
      </ol>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> Once created, the automation will be in ACTIVE state by default and will
        start monitoring for matching events immediately. You can pause it at any time from the
        automation details page.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What Happens After Creation</h3>
      <p className="mb-4">
        After clicking "Create automation":
      </p>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>The automation is saved to the selected folder location</li>
        <li>The automation status is set to <span className="text-green-600 font-semibold">🟢 ACTIVE</span></li>
        <li>Phoenix begins monitoring for events matching your condition</li>
        <li>You're redirected to the automation details page (Overview)</li>
        <li>The automation appears in the main Automations list</li>
      </ol>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Success!</strong> Your automation is now live. When objects matching your condition are
        added, modified, or removed, the automation will execute your configured action automatically.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Common Mistakes to Avoid</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>Forgetting save location:</strong> The automation cannot be created without selecting a folder
        </li>
        <li>
          <strong>Vague naming:</strong> Use descriptive names that explain what the automation does
        </li>
        <li>
          <strong>Not testing first:</strong> Consider using Manual Trigger to test before activating
        </li>
        <li>
          <strong>Too broad filters:</strong> Ensure your condition filters are specific enough to avoid unintended triggers
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Next Steps</h3>
      <p className="mb-4">
        Now that your automation is created, you'll be taken to the automation details page where you can:
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4">
        <li>View the automation flow visualization</li>
        <li>Monitor execution statistics</li>
        <li>Edit configuration if needed</li>
        <li>Pause or resume the automation</li>
        <li>Manually trigger for testing</li>
        <li>View execution history and event logs</li>
      </ul>

      <p className="mb-4">
        Let's explore the automation details page and learn how to manage your automations!
      </p>
    </div>
  );
};

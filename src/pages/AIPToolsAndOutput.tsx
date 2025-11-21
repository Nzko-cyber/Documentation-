import React from 'react';

export const AIPToolsAndOutput: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Tools, Structured Output & Workflow Completion</h2>

      <p className="mb-4">
        Learn how to add tools to LLM blocks, configure structured outputs, add conditional logic,
        and complete your workflow with action types and outputs.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Adding Tools to LLM Block</h3>

      <p className="mb-4">
        Tools enable the LLM to interact with your Ontology data, call functions, and access external systems.
      </p>

      <div className="my-6">
        <img src="../assets/ap9.png" alt="Tools Selection" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Available Tools</h4>

      <div className="space-y-3 mb-6">
        <div className="bg-white border border-gray-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">🧮 Calculator tool</p>
          <p className="text-xs text-gray-600">A tool that can be used to perform simple calculation</p>
        </div>

        <div className="bg-white border border-gray-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">🌤️ Weather tool</p>
          <p className="text-xs text-gray-600">A tool that can be used to get the weather</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">🔍 Query objects</p>
          <p className="text-xs text-gray-600">Allows the LLM to query the selected object types</p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">ƒx Functions</p>
          <p className="text-xs text-gray-600">Allows the LLM to call registered functions</p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">🔨 Action types</p>
          <p className="text-xs text-gray-600">Allows the LLM to call registered action types</p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">✨ LLM powered ontology query builder</p>
          <p className="text-xs text-gray-600">LLM powered ontology query builder</p>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">📊 PSDK ontology tool</p>
          <p className="text-xs text-gray-600">PSDK ontology tool</p>
        </div>

        <div className="bg-pink-50 border border-pink-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">📋 List ontology objects</p>
          <p className="text-xs text-gray-600">List ontology objects</p>
        </div>
      </div>

      <h4 className="font-semibold mt-4 mb-2">Adding Query Objects Tool</h4>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>In the LLM block configuration, scroll to <strong>"Add tool"</strong> section</li>
        <li>Click <strong>"+ Add tool"</strong> button</li>
        <li>Select <strong>"Query objects"</strong> from the dropdown</li>
        <li>A dialog will appear: <strong>"Add tool"</strong></li>
      </ol>

      <div className="my-6">
        <img src="../assets/ap10.png" alt="Add Tool Dialog" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">
        In the dialog:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Click <strong>"⊕ Add object"</strong> dropdown</li>
        <li>Select the object type you want to query (e.g., <strong>Order</strong>)</li>
      </ul>

      <div className="my-6">
        <img src="../assets/ap11.png" alt="Select Object Type" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Configuring Object Properties</h4>

      <p className="mb-4">
        After selecting an object type (e.g., Order), you'll see all available properties:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">Order object properties:</p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>• Orderid</div>
          <div>• Customerid</div>
          <div>• Value</div>
          <div>• Priority</div>
          <div>• Risk</div>
          <div>• Status</div>
          <div>• Deliverytime</div>
          <div>• Orderdatetime</div>
          <div>• Paymentstatus</div>
        </div>
        <p className="text-xs text-gray-600 mt-2">✅ All 9 properties selected</p>
      </div>

      <p className="mb-4">
        You can select all properties or choose specific ones. The LLM will be able to query and access
        only the selected properties.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Structured Output Configuration</h3>

      <p className="mb-4">
        Structured output ensures the LLM returns consistent, validated JSON data that matches your schema.
      </p>

      <div className="my-6">
        <img src="../assets/ap12.png" alt="Structured Output" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Configuring Structured Output</h4>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Scroll to <strong>"Output type"</strong> section</li>
        <li>Change from <strong>"String"</strong> to <strong>"Struct"</strong></li>
        <li>Click <strong>"+ Add property"</strong> to define your schema</li>
      </ol>

      <div className="my-6">
        <img src="../assets/ap13.png" alt="Add Properties" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Example Schema: Risk Analysis</h4>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">Property 1:</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-xs">
          <li>Field name: <code>risk_level</code></li>
          <li>Type: <code>String</code></li>
          <li>Format: Enum with values: HIGH, MEDIUM, LOW</li>
        </ul>

        <p className="text-sm font-semibold mb-2 mt-3">Property 2:</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-xs">
          <li>Field name: <code>risk_score</code></li>
          <li>Type: <code>Integer</code></li>
          <li>Range: 0-100</li>
        </ul>

        <p className="text-sm font-semibold mb-2 mt-3">Property 3:</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-xs">
          <li>Field name: <code>risk_factors</code></li>
          <li>Type: <code>Array</code></li>
          <li>Items: String</li>
        </ul>
      </div>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Benefits of Structured Output:</strong> Type safety, automatic validation, consistent format,
        easy integration with downstream nodes, and reduced parsing errors.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Adding Conditional Logic</h3>

      <p className="mb-4">
        Use conditional nodes to branch your workflow based on LLM output or other data.
      </p>

      <div className="my-6">
        <img src="../assets/ap14.png" alt="Conditional Node" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Configuring Conditional Node</h4>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Add a <strong>Conditional</strong> node after your LLM block</li>
        <li>Click <strong>"⊕ Add a case"</strong> to add conditions</li>
        <li>Configure each case:</li>
      </ol>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">Case 1 (HIGH):</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-xs">
          <li>Output key: <code>risk_analysis</code></li>
          <li>Operator: <code>is equal to</code></li>
          <li>Value: <code>HIGH</code></li>
        </ul>

        <p className="text-sm font-semibold mb-2 mt-3">Case 2 (MEDIUM):</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-xs">
          <li>Output key: <code>risk_analysis</code></li>
          <li>Operator: <code>is equal to</code></li>
          <li>Value: <code>MEDIUM</code></li>
        </ul>

        <p className="text-sm font-semibold mb-2 mt-3">Logic Operator:</p>
        <p className="text-xs ml-4"><code>AND</code> or <code>OR</code></p>
      </div>

      <p className="mb-4">
        The conditional node will have multiple output handles (true/false or case-specific) for routing.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Adding Action Types</h3>

      <p className="mb-4">
        Action Type nodes execute Ontology actions to modify data.
      </p>

      <div className="my-6">
        <img src="../assets/ap15.png" alt="Action Type Selection" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Selecting an Action Type</h4>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Add an <strong>Action Type</strong> node</li>
        <li>Click <strong>"+ Select Action Type"</strong> dropdown</li>
        <li>Browse available actions (e.g., "create_delivery", "Update scenario")</li>
        <li>Hover over an action to see its parameters</li>
        <li>Select the action you want to execute</li>
      </ol>

      <div className="my-6">
        <img src="../assets/ap16.png" alt="Action Type Parameters" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Configuring Action Parameters</h4>

      <p className="mb-4">
        After selecting an action (e.g., "Change delivery carrier name on Delivery"):
      </p>

      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Source Variable:</strong> Select the variable containing input data (e.g., <code>function_response</code>)</li>
        <li><strong>Expected Parameters:</strong> Review required parameters like Delivery Object, carrier name, etc.</li>
        <li>Each parameter shows its type (e.g., <code>ontologyObjectType</code>, <code>string</code>)</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Configuring Output Node</h3>

      <p className="mb-4">
        The Output node defines what data your workflow returns.
      </p>

      <div className="my-6">
        <img src="../assets/ap17.png" alt="Output Node" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Output Configuration</h4>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Connect both conditional branches to the Output node</li>
        <li>Click the <strong>Output</strong> node</li>
        <li>Select output variables from previous nodes</li>
        <li>In the example: <code>action_response</code> from "Flag for Review" node</li>
      </ol>

      <p className="mb-4">
        The output will contain results from whichever path was executed (true or false branch).
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Complete Workflow Example</h3>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">Full workflow structure:</p>
        <pre className="text-xs">
{`Inputs (order_id)
  ↓
order_extract (Function)
  ↓
llm_processor (LLM with tools & structured output)
  ↓
Conditional (risk_level = HIGH/MEDIUM)
  ├─ true → Flag for Review (Action Type)
  │            ↓
  └─ false ──→ Output`}
        </pre>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Saving and Publishing</h3>

      <p className="mb-4">
        Once your workflow is complete:
      </p>

      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Click <strong>"Save"</strong> button (top right) to save your progress</li>
        <li>Click <strong>"Publish"</strong> button to deploy the workflow</li>
        <li>Test your workflow with sample inputs</li>
        <li>Monitor execution in debug mode to see real-time processing</li>
      </ol>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Success!</strong> You've now learned how to build complete AI workflows in AIP Logic,
        from inputs to LLM processing with tools, conditional logic, action execution, and outputs.
      </p>
    </div>
  );
};

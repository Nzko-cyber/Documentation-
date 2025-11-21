import React from 'react';

export const BuildingWorkflowAIP: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Building Your First AI Workflow</h2>

      <p className="mb-4">
        Let's build a complete AI workflow step-by-step. We'll create an intelligent order risk assessment system
        that uses LLM to analyze orders and make routing decisions.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Configure Input Variables</h3>

      <p className="mb-4">
        Every workflow starts with inputs. Click on the <strong>Inputs</strong> node to configure what data your workflow will receive.
      </p>

      <div className="my-6">
        <img src="../assets/ap4.png" alt="Configure Inputs" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Adding an Input Variable</h4>
      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Click the <strong>Inputs</strong> node on the canvas</li>
        <li>In the right panel, click <strong>"⊕ Add"</strong> button</li>
        <li>Enter <strong>Variable name</strong>: <code className="bg-gray-100 px-2 py-1 rounded">order_id</code></li>
        <li>Select <strong>Type</strong>: <code className="bg-gray-100 px-2 py-1 rounded">String</code></li>
        <li>Set <strong>Optional</strong> checkbox if the field is not required</li>
      </ol>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">Available input types:</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li><strong>String:</strong> Text values</li>
          <li><strong>Integer:</strong> Whole numbers</li>
          <li><strong>Float:</strong> Decimal numbers</li>
          <li><strong>Boolean:</strong> True/false values</li>
          <li><strong>Array:</strong> List of values</li>
          <li><strong>Object:</strong> Complex structures</li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Add Nodes to Canvas</h3>

      <p className="mb-4">
        Now let's add nodes to build our workflow logic. Nodes appear when you hover near existing nodes.
      </p>

      <div className="my-6">
        <img src="../assets/ap5.png" alt="Node Palette" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Available Node Types</h4>

      <div className="space-y-3 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">✨ LLM block</p>
          <p className="text-xs text-gray-600">Process data with AI models</p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">🔀 Conditional</p>
          <p className="text-xs text-gray-600">Branch based on conditions</p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">🔄 Switch</p>
          <p className="text-xs text-gray-600">Multi-way branching</p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">ƒx Function</p>
          <p className="text-xs text-gray-600">Call Python functions</p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded p-3">
          <p className="font-semibold text-sm mb-1">🔨 Action Type</p>
          <p className="text-xs text-gray-600">Execute Ontology actions</p>
        </div>
      </div>

      <h4 className="font-semibold mt-4 mb-2">Adding a Node</h4>
      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>Hover near the <strong>output handle</strong> (right side) of any node</li>
        <li>A <strong>node palette</strong> will appear</li>
        <li>Click on the node type you want to add (e.g., <strong>LLM block</strong>)</li>
        <li>The node will be added and connected automatically</li>
      </ol>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Configure LLM Block</h3>

      <p className="mb-4">
        The LLM block is the core of AI workflows. Let's configure it to analyze order data.
      </p>

      <div className="my-6">
        <img src="../assets/ap6.png" alt="LLM Block Configuration" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h4 className="font-semibold mt-4 mb-2">Basic Configuration</h4>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <p className="text-sm mb-2"><strong>Block name:</strong></p>
        <p className="text-xs text-gray-600 mb-3">Enter a descriptive name like "llm_processor" or "risk_analyzer"</p>

        <p className="text-sm mb-2"><strong>Block description:</strong></p>
        <p className="text-xs text-gray-600 mb-3">Optional description of what this block does</p>

        <p className="text-sm mb-2"><strong>Model:</strong></p>
        <p className="text-xs text-gray-600">Select the AI model to use</p>
      </div>

      <h4 className="font-semibold mt-4 mb-2">Model Selection</h4>

      <div className="my-6">
        <img src="../assets/ap7.png" alt="Model Selection" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <p className="mb-4">Available models:</p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4 text-sm">
        <li><strong>gpt-4o:</strong> Most capable, best for complex reasoning</li>
        <li><strong>gpt-4o-mini:</strong> Fast and cost-effective, good for most tasks</li>
        <li><strong>gpt-4-1-nano:</strong> Ultra-fast, simple tasks</li>
        <li><strong>gpt-4-1-mini:</strong> Balanced speed and capability</li>
        <li><strong>gpt-4.1:</strong> Advanced reasoning</li>
        <li><strong>o4-mini:</strong> Specialized reasoning model</li>
      </ul>

      <h4 className="font-semibold mt-4 mb-2">Temperature Setting</h4>
      <p className="mb-4">
        Adjust the <strong>Temperature</strong> slider (0.0 - 1.0):
      </p>
      <ul className="list-disc list-inside space-y-1 mb-4 ml-4 text-sm">
        <li><strong>0.0 - 0.3:</strong> Deterministic, consistent outputs (recommended for data analysis)</li>
        <li><strong>0.4 - 0.7:</strong> Balanced creativity and consistency</li>
        <li><strong>0.8 - 1.0:</strong> Creative, varied outputs (for content generation)</li>
      </ul>

      <h4 className="font-semibold mt-4 mb-2">Prompts</h4>

      <div className="my-6">
        <img src="../assets/ap8.png" alt="Prompts Configuration" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="text-sm font-semibold mb-2">System prompt:</p>
        <p className="text-xs text-gray-700 mb-2">
          Defines the AI's role and behavior. Example:
        </p>
        <pre className="text-xs bg-white p-2 rounded border">
          You are helpful assistant.
          Process the order data that you will be provided in order to make some insights based on data.
        </pre>

        <p className="text-sm font-semibold mb-2 mt-3">Task prompt:</p>
        <p className="text-xs text-gray-700 mb-2">
          Specific instructions for this execution. Supports variables with <code>{'{{variable}}'}</code>:
        </p>
        <pre className="text-xs bg-white p-2 rounded border">
          Here is the order you should process: function_response
          Review order details
          Based on time-line data and the current load of delivery, please suggest delivery method and
          predict time in which the order could be delivered
        </pre>
      </div>

      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
        <strong>Tip:</strong> Press <strong>/</strong> to insert a variable into prompts. This opens a variable picker
        showing all available variables from previous nodes.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Execution Modes</h3>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <ul className="space-y-2 text-sm">
          <li>
            <strong>simple:</strong> Standard LLM call, processes once
          </li>
          <li>
            <strong>react:</strong> ReAct mode with tool calling, multiple iterations
          </li>
          <li>
            <strong>iteration:</strong> Process arrays element by element
          </li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Next Steps</h3>
      <p className="mb-4">
        Now that we've configured the basic LLM block, let's add tools to enable the AI to interact with your Ontology data!
      </p>
    </div>
  );
};

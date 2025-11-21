import React from 'react';

export const AIPIntro: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Introduction to AIP Logic</h2>

      <p className="mb-4">
        <strong>AIP Logic</strong> (AI Platform Logic) is a no-code visual workflow builder that enables you to create
        intelligent, automated business processes powered by Large Language Models (LLMs). Build complex AI workflows
        that interact with your Ontology data without writing any code.
      </p>

      <div className="my-6">
        <img src="../assets/ap1.png" alt="AIP Logic Main Page" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">What is AIP Logic?</h3>
      <p className="mb-4">
        AIP Logic is an event-driven automation engine that monitors your data and automatically executes business
        logic powered by AI. Unlike traditional automation tools, AIP Logic leverages LLMs to make intelligent decisions,
        process natural language, and generate structured outputs based on your data.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Key Capabilities</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">🎨</span>
            Visual Workflow Builder
          </h4>
          <p className="text-sm text-gray-700">
            Drag-and-drop interface to build complex workflows. Connect nodes visually to create your automation logic
            without writing code.
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">🤖</span>
            AI-Powered Processing
          </h4>
          <p className="text-sm text-gray-700">
            Integrate GPT-4, GPT-4o-mini, and other LLMs to analyze data, make decisions, generate insights,
            and process natural language within your workflows.
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">🔗</span>
            Ontology Integration
          </h4>
          <p className="text-sm text-gray-700">
            Direct access to your Ontology data through tools. Query objects, call functions, execute action types,
            and leverage PSDK for advanced operations.
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <span className="text-2xl mr-2">📊</span>
            Structured Outputs
          </h4>
          <p className="text-sm text-gray-700">
            Define JSON schemas to ensure LLMs return consistent, validated data structures that integrate seamlessly
            with your downstream processes.
          </p>
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Available Node Types</h3>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left py-2 px-2">Node Type</th>
              <th className="text-left py-2 px-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200">
              <td className="py-2 px-2"><strong>Input</strong></td>
              <td className="py-2 px-2">Define workflow input variables</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2 px-2"><strong>LLM Block</strong></td>
              <td className="py-2 px-2">Process data with AI models (GPT-4, GPT-4o-mini)</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2 px-2"><strong>Function</strong></td>
              <td className="py-2 px-2">Execute Python functions from Function Registry</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2 px-2"><strong>Action Type</strong></td>
              <td className="py-2 px-2">Execute Ontology Action Types</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2 px-2"><strong>Conditional</strong></td>
              <td className="py-2 px-2">Branch logic based on conditions</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2 px-2"><strong>Switch</strong></td>
              <td className="py-2 px-2">Multi-way branching</td>
            </tr>
            <tr>
              <td className="py-2 px-2"><strong>Output</strong></td>
              <td className="py-2 px-2">Define workflow output variables</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Use Cases</h3>

      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>Intelligent Data Analysis:</strong> Use LLMs to analyze orders, detect fraud, assess risk,
          and generate insights from your data
        </li>
        <li>
          <strong>Natural Language Processing:</strong> Process customer queries, extract information,
          categorize tickets, and generate responses
        </li>
        <li>
          <strong>Automated Decision Making:</strong> Let AI make intelligent routing decisions, prioritize tasks,
          and recommend actions based on data patterns
        </li>
        <li>
          <strong>Data Enrichment:</strong> Enhance your data with AI-generated summaries, classifications,
          and predictions
        </li>
        <li>
          <strong>Complex Business Logic:</strong> Combine AI reasoning with conditional logic and Ontology operations
          to automate sophisticated workflows
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">How AIP Logic Differs from Automate</h3>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left py-2">Feature</th>
              <th className="text-left py-2">AIP Logic</th>
              <th className="text-left py-2">Automate</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>Trigger</strong></td>
              <td className="py-2">Manual execution or API call</td>
              <td className="py-2">Event-driven (data changes)</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>AI Integration</strong></td>
              <td className="py-2">✅ Full LLM support</td>
              <td className="py-2">❌ No AI capabilities</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>Workflow Complexity</strong></td>
              <td className="py-2">Multi-node graphs with AI reasoning</td>
              <td className="py-2">Simple condition → action</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="py-2"><strong>Use Case</strong></td>
              <td className="py-2">Complex analysis, AI-driven decisions</td>
              <td className="py-2">Simple event-based automation</td>
            </tr>
            <tr>
              <td className="py-2"><strong>Tools Available</strong></td>
              <td className="py-2">Ontology, Functions, PSDK, APIs</td>
              <td className="py-2">Only Action Types</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>When to use AIP Logic:</strong> Choose AIP Logic when you need AI-powered decision making,
        natural language processing, or complex multi-step workflows. Use Automate for simple event-triggered
        automations without AI.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Getting Started</h3>
      <p className="mb-4">
        Ready to build your first AI workflow? Let's start by accessing the AIP Logic application and
        understanding the interface.
      </p>
    </div>
  );
};

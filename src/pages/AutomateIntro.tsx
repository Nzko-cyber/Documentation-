import React from 'react';

export const AutomateIntro: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Automate - Introduction</h2>

      <p className="mb-4">
        In this section, you will learn how to create event-driven automations in Phoenix that automatically
        execute actions when data changes match your conditions.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What is Phoenix Automate?</h3>
      <p className="mb-4">
        <strong>Phoenix Automate</strong> is an event-driven automation engine that monitors your data and
        automatically executes business logic when specific conditions are met. It enables you to build reactive
        workflows that respond to data changes in real-time, eliminating manual processes and ensuring consistent
        execution of business rules across your organization.
      </p>

      <p className="mb-4">
        Rather than manually monitoring data and triggering actions, Phoenix Automate continuously watches your
        object sets and takes action the moment conditions are satisfied. This creates self-maintaining systems
        where business processes flow automatically from one state to another based on your defined rules.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Key Features</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Event-Driven Architecture:</strong> Automations trigger automatically when objects are added, modified, or removed from Object Sets</li>
        <li><strong>Real-Time Response:</strong> Execute actions within seconds of data changes (10-35 second end-to-end latency)</li>
        <li><strong>Dynamic Parameters:</strong> Map object properties to action parameters automatically</li>
        <li><strong>Flexible Execution Strategies:</strong> Run actions per object, in batches, or with aggregated data</li>
        <li><strong>Complete Audit Trail:</strong> Track all automation executions with detailed logs and statistics</li>
        <li><strong>Domain-Agnostic:</strong> Works with any object type in your Ontology</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">How Automations Work</h3>
      <p className="mb-4">
        Every automation consists of three components:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <div className="mb-4">
          <h4 className="font-semibold mb-2">1. Condition (The "IF")</h4>
          <p className="text-sm text-gray-700">
            Defines when the automation should trigger:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-sm">
            <li><strong>Objects added to set:</strong> When new objects match your criteria</li>
            <li><strong>Objects removed from set:</strong> When objects no longer match criteria</li>
            <li><strong>Objects modified in set:</strong> When object properties change</li>
          </ul>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold mb-2">2. Effect (The "THEN")</h4>
          <p className="text-sm text-gray-700">
            Defines what action to execute:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-sm">
            <li><strong>Execute Action:</strong> Run any Action Type from your Ontology</li>
            <li><strong>Call Function:</strong> Execute custom Python functions (advanced)</li>
            <li><strong>Send Notification:</strong> Notify users or channels (future)</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">3. Execution Strategy</h4>
          <p className="text-sm text-gray-700">
            Defines how the action runs:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-sm">
            <li><strong>Per Object (default):</strong> Execute separately for each matching object</li>
            <li><strong>Batch:</strong> Execute once with all matching objects together</li>
            <li><strong>Aggregated:</strong> Execute once with summary statistics from all objects</li>
          </ul>
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Use Case: E-commerce Order Processing</h3>
      <p className="mb-4">
        In our e-commerce example, we'll create automations to:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>Automatic Order Creation:</strong> When a new order with status "pending" is added,
          automatically create the order record with all details
        </li>
        <li>
          <strong>Delivery Tracking:</strong> When order status changes to "shipped",
          automatically create a delivery object and link it to the order
        </li>
        <li>
          <strong>Priority Handling:</strong> When high-priority orders are created,
          automatically assign them to senior support team
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You'll Learn</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>How to access the Automate application in Phoenix</li>
        <li>Understanding the automation creation workflow (3-step wizard)</li>
        <li>Configuring conditions with object type and filters</li>
        <li>Selecting and configuring actions with dynamic parameters</li>
        <li>Choosing the right execution strategy for your use case</li>
        <li>Managing, pausing, and monitoring automations</li>
        <li>Using manual triggers for testing</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Prerequisites</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Ontology with Object Types created (completed in the previous section)</li>
        <li>Action Types registered in Ontology Management</li>
        <li>Understanding of your business process workflow</li>
        <li>Necessary permissions to create automations in Phoenix</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Note:</strong> Automations run with the owner's permissions. Make sure you have appropriate
        access to the object types and actions you want to use in your automations.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">The Automation Lifecycle</h3>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <ol className="list-decimal list-inside space-y-2">
          <li><strong>Create:</strong> Define condition, effect, and execution strategy</li>
          <li><strong>Activate:</strong> Automation starts monitoring for matching events</li>
          <li><strong>Execute:</strong> When condition matches, action runs automatically</li>
          <li><strong>Monitor:</strong> View execution history, statistics, and event logs</li>
          <li><strong>Manage:</strong> Edit, pause, resume, or delete as needed</li>
        </ol>
      </div>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Expected Impact:</strong> Automations reduce manual workload by 60-80% and decrease
        response time from hours to seconds. You'll spend less time on repetitive tasks and more time
        on strategic work.
      </p>

      <p className="mb-4">
        Ready to start? Let's open the Automate application!
      </p>
    </div>
  );
};

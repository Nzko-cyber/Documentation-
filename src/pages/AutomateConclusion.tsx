import React from 'react';

export const AutomateConclusion: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Automate - Conclusion</h2>

      <p className="mb-4">
        Congratulations! You've completed the Phoenix Automate section and learned how to create
        event-driven automations that execute actions automatically when data changes match your conditions.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You've Accomplished</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>Understanding Automate:</strong> Learned what Phoenix Automate is and how it provides
          "IFTTT/Zapier for Phoenix data" functionality
        </li>
        <li>
          <strong>Accessing the Application:</strong> Navigated to Automate from the sidebar and understood
          the main interface with filters, automation list, and search
        </li>
        <li>
          <strong>Creating Conditions:</strong> Defined when automations should trigger by selecting condition
          types (Objects added/removed/modified), object types, and filters
        </li>
        <li>
          <strong>Configuring Effects:</strong> Selected actions to execute, mapped parameters dynamically
          (Column mode) or statically (Value mode), and chose execution strategies
        </li>
        <li>
          <strong>Review & Create:</strong> Provided automation metadata (name, description, location, expiry)
          and activated the automation
        </li>
        <li>
          <strong>Managing Automations:</strong> Monitored execution statistics, viewed automation flow,
          used management actions (Edit, Pause, Manual Trigger, Delete)
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Key Concepts Mastered</h3>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <ol className="list-decimal list-inside space-y-3 text-sm">
          <li>
            <strong>Event-Driven Architecture:</strong> Automations trigger automatically based on real-time
            data changes in Phoenix (10-35 second end-to-end latency)
          </li>
          <li>
            <strong>Three Condition Types:</strong>
            <ul className="list-disc list-inside space-y-1 ml-6 mt-1">
              <li>Objects added to set - New objects matching criteria</li>
              <li>Objects removed from set - Objects no longer matching criteria</li>
              <li>Objects modified in set - Property changes in matching objects</li>
            </ul>
          </li>
          <li>
            <strong>Dynamic Parameter Mapping:</strong> Column mode pulls values from object properties at runtime,
            while Value mode uses static values for all executions
          </li>
          <li>
            <strong>Execution Strategies:</strong>
            <ul className="list-disc list-inside space-y-1 ml-6 mt-1">
              <li>Per Object (default) - Execute separately for each matching object</li>
              <li>Batch - Execute once with all matching objects together</li>
              <li>Aggregated - Execute once with summary statistics</li>
            </ul>
          </li>
          <li>
            <strong>Automation Lifecycle:</strong> Create → Test (Manual Trigger) → Activate → Monitor → Manage (Edit/Pause/Delete)
          </li>
        </ol>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Real-World Impact</h3>
      <p className="mb-4">
        By implementing automations, you can expect:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2">⏱️ Time Savings</h4>
          <p className="text-sm text-gray-700">
            60-80% reduction in manual workload for repetitive tasks. What took hours now happens in seconds.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2">🚀 Response Speed</h4>
          <p className="text-sm text-gray-700">
            Decrease response time from hours to seconds with real-time automated reactions to data changes.
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2">✅ Consistency</h4>
          <p className="text-sm text-gray-700">
            Eliminate human error with automated, repeatable processes that execute exactly as configured.
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-semibold mb-2">📊 Scalability</h4>
          <p className="text-sm text-gray-700">
            Handle thousands of events per day without additional manual effort or resources.
          </p>
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Example Automations You Can Build</h3>
      <p className="mb-4">
        Now that you understand Automate, here are practical automations you can implement:
      </p>

      <div className="space-y-3 mb-6">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <h4 className="font-semibold text-sm mb-1">📦 E-commerce Order Processing</h4>
          <p className="text-sm text-gray-700">
            When Order status = "shipped" → Create Delivery object + Send tracking notification
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <h4 className="font-semibold text-sm mb-1">🎫 Support Ticket Auto-Assignment</h4>
          <p className="text-sm text-gray-700">
            When Support Ticket priority = "urgent" → Assign to senior support team + Notify team lead
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <h4 className="font-semibold text-sm mb-1">💰 High-Value Transaction Approval</h4>
          <p className="text-sm text-gray-700">
            When Sales Order value {">"} $10,000 → Trigger approval workflow + Notify finance team
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <h4 className="font-semibold text-sm mb-1">📊 Daily Performance Reports</h4>
          <p className="text-sm text-gray-700">
            When time = 8:00 AM daily → Aggregate Order statistics + Send summary email (future: TIME condition)
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <h4 className="font-semibold text-sm mb-1">🏭 Warehouse Slot Optimization</h4>
          <p className="text-sm text-gray-700">
            When WarehouseSlot utilization {">"} 90% → Execute rebalancing action + Alert operations team
          </p>
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Best Practices Recap</h3>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <ul className="space-y-2 text-sm">
          <li>
            ✅ <strong>Start Simple:</strong> Begin with single-condition, single-action automations before
            building complex workflows
          </li>
          <li>
            ✅ <strong>Test Thoroughly:</strong> Always use Manual Trigger to test before activating
          </li>
          <li>
            ✅ <strong>Monitor Closely:</strong> Review execution statistics and history regularly,
            especially after initial activation
          </li>
          <li>
            ✅ <strong>Use Descriptive Names:</strong> Name automations clearly so others (and future you)
            understand their purpose
          </li>
          <li>
            ✅ <strong>Document in Description:</strong> Add detailed descriptions explaining business context
            and expected behavior
          </li>
          <li>
            ✅ <strong>Be Specific with Filters:</strong> Narrow filters prevent unintended triggers and
            reduce unnecessary executions
          </li>
          <li>
            ✅ <strong>Pause Before Editing:</strong> Pause automations before making significant changes
            to avoid mid-edit executions
          </li>
          <li>
            ✅ <strong>Set Expiry Dates:</strong> For temporary campaigns or time-limited automations,
            use expiry dates
          </li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">What's Next in Your Phoenix Journey</h3>
      <p className="mb-4">
        You've now completed the core Phoenix workflow: Data Connection → Pipeline Builder →
        Ontology Creation → Action Configuration → Automate. This end-to-end knowledge enables
        you to build complete data applications in Phoenix.
      </p>

      <h4 className="font-semibold mt-4 mb-2">Advanced Topics to Explore (Not Covered in This Course):</h4>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>AIP Logic:</strong> Build AI-powered workflows that combine LLMs with Phoenix actions
        </li>
        <li>
          <strong>Semantic Model Designer:</strong> Create business-friendly data models for analytics
        </li>
        <li>
          <strong>Insta BI:</strong> Build interactive dashboards and visualizations
        </li>
        <li>
          <strong>Workshop:</strong> Create custom applications using Phoenix SDKs (OSDK/PSDK)
        </li>
        <li>
          <strong>Developer Console:</strong> Advanced function development and API integration
        </li>
        <li>
          <strong>Function-Backed Automations (Coming):</strong> Use Python functions instead of actions (MVP 4)
        </li>
        <li>
          <strong>Notification Effects (Coming):</strong> Send alerts to users and channels (MVP 4)
        </li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Additional Resources</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>Phoenix Documentation:</strong> Explore comprehensive guides for all Phoenix applications
        </li>
        <li>
          <strong>Automate Backend (server/services/automate-bff):</strong> Technical implementation details
          for developers
        </li>
        <li>
          <strong>OSDK/PSDK Documentation:</strong> Build applications that integrate with Phoenix programmatically
        </li>
        <li>
          <strong>Support:</strong> Contact your Phoenix administrator or support team for assistance
        </li>
      </ul>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>🎉 Congratulations!</strong> You've completed the Phoenix Automate course and are now
        equipped to build powerful, event-driven automations that transform your data workflows. Start
        automating repetitive tasks today and focus your time on strategic, high-value work!
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Your Next Steps</h3>
      <ol className="list-decimal list-inside space-y-2 mb-4 ml-4">
        <li>
          <strong>Create Your First Automation:</strong> Identify a repetitive task in your workflow
          and automate it using the skills you've learned
        </li>
        <li>
          <strong>Monitor and Iterate:</strong> Track execution statistics, refine filters, and
          optimize parameter mappings based on real-world usage
        </li>
        <li>
          <strong>Expand Your Automations:</strong> Build additional automations to cover more
          business processes
        </li>
        <li>
          <strong>Share Knowledge:</strong> Teach your team how to use Automate to multiply
          the impact across your organization
        </li>
        <li>
          <strong>Explore Advanced Features:</strong> Investigate AIP Logic, Semantic Models,
          and custom application development
        </li>
      </ol>

      <p className="mb-4">
        Thank you for completing this course. Happy automating! 🚀
      </p>
    </div>
  );
};

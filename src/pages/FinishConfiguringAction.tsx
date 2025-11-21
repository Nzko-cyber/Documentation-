import React from 'react';

export const FinishConfiguringAction: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Testing and Using Your Actions</h2>

      <p className="mb-4">
        Now that you've registered your function-backed actions, it's time to test them thoroughly
        and understand how to use them in real-world scenarios.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Testing Your Actions</h3>
      <p className="mb-4">
        Before deploying your actions to production, perform comprehensive testing:
      </p>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">1. Unit Testing in Ontology Management</h4>
        <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
          <li>Navigate to the action in Ontology Management</li>
          <li>Click the <strong>Test Action</strong> button</li>
          <li>Provide valid test values for all required parameters</li>
          <li>Verify the response matches expected output</li>
          <li>Test with invalid inputs to ensure error handling works</li>
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">2. Test Edge Cases</h4>
        <p className="mb-2">Make sure to test:</p>
        <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
          <li>Non-existent object IDs (should return clear error)</li>
          <li>Invalid status values (should be rejected)</li>
          <li>Missing optional parameters (should use defaults)</li>
          <li>Empty or null values where not allowed</li>
          <li>Very long strings in text fields</li>
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">3. Integration Testing</h4>
        <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
          <li>Test the action from a real application or workflow</li>
          <li>Verify that linked objects are updated correctly</li>
          <li>Check that audit trails and logs are being created</li>
          <li>Ensure permissions are enforced as expected</li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Using Actions in Applications</h3>
      <p className="mb-4">
        Your registered actions can be used in multiple ways:
      </p>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">1. From the Ontology Management UI</h4>
        <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
          <li>Select an Order or Delivery object</li>
          <li>Click on the <strong>Actions</strong> button</li>
          <li>Choose your custom action (e.g., "Update Order Status")</li>
          <li>Fill in the parameter values</li>
          <li>Execute the action</li>
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">2. Through OSDK in Custom Applications</h4>
        <p className="mb-2">Use the Ontology SDK to call actions programmatically:</p>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`from phoenix_osdk import OntologyClient

# Initialize client
client = OntologyClient()

# Get the Order object type
order_type = client.ontology.get_object_type("Orders_ecom")

# Get a specific order
order = order_type.get("ORD-12345")

# Execute the action
result = order.execute_action(
    action_name="update_order_status",
    parameters={
        "new_status": "shipped",
        "payment_status": "paid",
        "notes": "Shipped via FedEx Express"
    }
)

print(result)`}
          </pre>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">3. Through REST API</h4>
        <p className="mb-2">Call actions using the Phoenix REST API:</p>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`POST /api/ontology/objects/Orders_ecom/ORD-12345/actions/update_order_status
Content-Type: application/json
Authorization: Bearer <your-token>

{
  "new_status": "shipped",
  "payment_status": "paid",
  "notes": "Shipped via FedEx Express"
}`}
          </pre>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">4. In AIP Logic Workflows</h4>
        <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
          <li>Add your action as a step in an AIP Logic workflow</li>
          <li>Chain multiple actions together for complex processes</li>
          <li>Use conditional logic based on action results</li>
          <li>Trigger actions based on external events or schedules</li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Advanced Action Scenarios</h3>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">Scenario 1: Order Fulfillment Workflow</h4>
        <p className="mb-2">Create a workflow that automatically:</p>
        <ol className="list-decimal list-inside space-y-2 mb-4">
          <li>Updates order status to "processing" when payment is confirmed</li>
          <li>Creates a delivery record linked to the order</li>
          <li>Updates order status to "shipped" when delivery starts</li>
          <li>Updates delivery status to "in_transit" with tracking info</li>
          <li>Marks both as "delivered" when delivery completes</li>
        </ol>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">Scenario 2: Status Validation</h4>
        <p className="mb-2">Enhance your action with validation logic:</p>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`# Valid status transitions
VALID_TRANSITIONS = {
    "pending": ["processing", "cancelled"],
    "processing": ["shipped", "cancelled"],
    "shipped": ["delivered", "returned"],
    "delivered": [],
    "cancelled": [],
    "returned": ["refunded"]
}

# Check if transition is valid
current_status = order.status
if new_status not in VALID_TRANSITIONS.get(current_status, []):
    return {
        "success": False,
        "message": f"Invalid transition from {current_status} to {new_status}"
    }`}
          </pre>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">Scenario 3: External System Integration</h4>
        <p className="mb-2">Connect your actions to external APIs:</p>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`import requests

# Send notification to shipping carrier
def notify_carrier(delivery_id, carrier_name, tracking_number):
    carrier_api = {
        "FedEx": "https://api.fedex.com/notify",
        "UPS": "https://api.ups.com/notify"
    }

    api_url = carrier_api.get(carrier_name)
    if api_url:
        response = requests.post(api_url, json={
            "tracking_number": tracking_number,
            "delivery_id": delivery_id,
            "status": "ready_for_pickup"
        })
        return response.json()

    return None`}
          </pre>
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Monitoring and Debugging</h3>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">1. Action Execution Logs</h4>
        <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
          <li>Check Phoenix logs for action execution details</li>
          <li>Monitor success/failure rates</li>
          <li>Review error messages for failed executions</li>
          <li>Track execution times to identify performance issues</li>
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">2. Adding Logging to Your Functions</h4>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`import logging

logger = logging.getLogger(__name__)

def update_order_status(order_id, new_status, **kwargs):
    logger.info(f"Updating order {order_id} to status {new_status}")

    try:
        # ... action logic ...
        logger.info(f"Successfully updated order {order_id}")
        return {"success": True}
    except Exception as e:
        logger.error(f"Failed to update order {order_id}: {str(e)}")
        return {"success": False, "error": str(e)}`}
          </pre>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">3. Performance Monitoring</h4>
        <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
          <li>Track action execution duration</li>
          <li>Monitor database query performance</li>
          <li>Identify bottlenecks in complex workflows</li>
          <li>Set up alerts for failed actions</li>
        </ul>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">What's Next?</h3>
      <p className="mb-4">
        Now that you have your function code repository set up, actions registered, and tested, you can:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Customize these example functions</strong> for your specific business needs</li>
        <li><strong>Add more complex logic</strong> like validation rules, external API calls, or multi-step workflows</li>
        <li><strong>Create combined actions</strong> that update both Order and Delivery together in a single transaction</li>
        <li><strong>Use OSDK</strong> to work with linked objects and traverse relationships in your Ontology</li>
        <li><strong>Build applications</strong> that leverage your actions for rich, interactive user experiences</li>
        <li><strong>Implement workflows</strong> in AIP Logic that automate business processes using your actions</li>
        <li><strong>Monitor and optimize</strong> action performance using logs and metrics</li>
        <li><strong>Extend your Ontology</strong> with additional object types and actions as your needs grow</li>
      </ul>

      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Pro Tip:</strong> Start simple with basic status updates, then gradually add more sophisticated
        features like validation, external integrations, and complex workflows as you become more comfortable
        with the platform.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Best Practices Summary</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>✅ Always test actions locally before publishing to production</li>
        <li>✅ Use proper error handling and return meaningful error messages</li>
        <li>✅ Add comprehensive logging for debugging and audit trails</li>
        <li>✅ Validate input parameters and enforce business rules</li>
        <li>✅ Document your actions with clear descriptions and help text</li>
        <li>✅ Set appropriate permissions to control who can execute actions</li>
        <li>✅ Monitor action performance and optimize slow operations</li>
        <li>✅ Version your functions and maintain backward compatibility</li>
        <li>✅ Use transactions when updating multiple related objects</li>
        <li>✅ Keep actions focused on a single responsibility</li>
      </ul>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Congratulations!</strong> You've completed the full journey from setting up your project,
        ingesting and transforming data, creating an Ontology, to building interactive actions.
        Your Ontology is now a living, operational system that can power sophisticated applications
        and workflows. You have the foundation to build amazing things with Phoenix!
      </p>
    </div>
  );
};

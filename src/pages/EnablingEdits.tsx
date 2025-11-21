import React from 'react';

export const EnablingEdits: React.FC = () => {
  return (
    <div className="prose-custom">
      <h2>Creating Function Backed Action Type</h2>
      <p className="mb-4">
        Function-backed action types allow you to create custom business logic using Python functions.
        In this section, you'll learn how to set up a code repository for developing Phoenix Functions
        that can be used as action types in your Ontology.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">What You'll Learn</h3>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>How to navigate to Developer Console</li>
        <li>Creating a new Function Code Repository</li>
        <li>Configuring repository permissions and resource scopes</li>
        <li>Accessing your repository in GitLab</li>
        <li>Getting started with function development</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 1: Open Developer Console</h3>
      <p className="mb-4">
        Navigate to the <strong>Developer Console</strong> application from the Phoenix main menu.
        The Developer Console is where you manage applications and code repositories for functions.
      </p>
      <div className="my-6">
        <img src="../../assets/d1.png" alt="Developer Console Main Page" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 2: Navigate to Code Repositories</h3>
      <p className="mb-4">
        Click on the <strong>Code Repositories</strong> tab at the top of the page.
        This section shows all Python Code Repositories for Functions that have been created in your workspace.
      </p>
      <div className="my-6">
        <img src="../../assets/d2.png" alt="Code Repositories List" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4">
        Click the <strong>+ New Code Repository</strong> button in the top-right corner to start creating
        a new function repository.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 3: Configure Basic Information</h3>
      <p className="mb-4">
        In the first step of the wizard, provide basic information about your code repository:
      </p>
      <div className="my-6">
        <img src="../../assets/d3.png" alt="Basic Information Configuration" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Repository name:</strong> A descriptive name for your code repository</li>
        <li><strong>API Name:</strong> A unique identifier for API access (e.g., "my_function_repo")</li>
        <li><strong>Description:</strong> (Optional) Brief description of what this repository contains</li>
        <li><strong>Namespace:</strong> The workspace namespace (typically "default")</li>
      </ul>
      <p className="mb-4">Click <strong>Next</strong> to proceed to permissions configuration.</p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 4: Select Permissions</h3>
      <p className="mb-4">
        Choose what kind of permissions your code repository will use to access data:
      </p>
      <div className="my-6">
        <img src="../../assets/d4.png" alt="Permissions Selection" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>User's permissions:</strong> Functions run with the permissions of the user who executes them</li>
        <li><strong>Function's permissions:</strong> Functions run with their own dedicated permissions</li>
      </ul>
      <p className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
        <strong>Tip:</strong> Choose "User's permissions" for most use cases, as it ensures users can only
        access data they have permission to see.
      </p>
      <p className="mb-4">Click <strong>Next</strong> to continue.</p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 5: Configure Ontology & Resource Scopes</h3>
      <p className="mb-4">
        Select which ontology resources your code repository will have access to:
      </p>
      <div className="my-6">
        <img src="../../assets/d5.png" alt="Ontology and Resource Scopes" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4"><strong>Data resources & Organization:</strong></p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Ontology:</strong> Select the ontology your functions will work with (typically "Default")</li>
      </ul>
      <p className="mb-4"><strong>Resource scopes:</strong></p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Object Types:</strong> Select the object types your functions can access (e.g., Orders, Customers)</li>
        <li><strong>Action Types:</strong> Select existing action types that your functions can use</li>
        <li><strong>Query Types:</strong> Select query types for data retrieval operations</li>
      </ul>
      <p className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
        <strong>Note:</strong> The resources you select here determine what data your functions can access.
        Choose only the resources needed for your specific use case.
      </p>
      <p className="mb-4">Click <strong>Next</strong> after selecting your required resources.</p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 6: Review and Create</h3>
      <p className="mb-4">
        Review all your configuration settings before creating the repository:
      </p>
      <div className="my-6">
        <img src="../../assets/d6.png" alt="Review Configuration" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4">The review page shows:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li>Repository name and API name</li>
        <li>Selected ontology</li>
        <li>Number of object types, action types, and query types selected</li>
      </ul>
      <p className="mb-4">
        If everything looks correct, click <strong>Create Repository</strong>. If you need to make changes,
        click <strong>Back</strong> to return to previous steps.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 7: Access Your Repository</h3>
      <p className="mb-4">
        After creation, you'll see your new repository in the list:
      </p>
      <div className="my-6">
        <img src="../../assets/d7.png" alt="Repository Created" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4">
        Click on your repository name to open its overview page.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 8: View Repository Overview</h3>
      <p className="mb-4">
        The repository overview page displays important information:
      </p>
      <div className="my-6">
        <img src="../../assets/d8.png" alt="Repository Overview" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>Repository metadata:</strong> Repository ID, API Name, Namespace</li>
        <li><strong>Generated SDKs:</strong> List of SDK versions (initially empty)</li>
        <li><strong>SDK resources:</strong> Summary of accessible Object types, Action types, and Query types</li>
        <li><strong>Repository Information:</strong> GitLab project link and clone command</li>
        <li><strong>Access Token:</strong> Token for authentication with expiry date</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 9: Start Developing</h3>
      <p className="mb-4">
        Click on <strong>Start developing</strong> in the left sidebar to see the development guide:
      </p>
      <div className="my-6">
        <img src="../../assets/d10.png" alt="Start Developing Guide" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4">The guide includes:</p>
      <ol className="list-decimal list-inside space-y-2 mb-4">
        <li>Setup Your Environment</li>
        <li>Writing Functions</li>
        <li>Using Phoenix SDKs</li>
        <li>Publishing Your Functions</li>
        <li>Registering Action Types</li>
        <li>Using Your Functions</li>
      </ol>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 10: Clone and Develop</h3>
      <p className="mb-4">
        Clone your repository using the provided git command:
      </p>
      <div className="my-6">
        <img src="../../assets/d11.png" alt="Clone Repository" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4">
        You can also click <strong>Open in GitLab</strong> to view your repository in GitLab directly.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">Step 11: Explore Repository Structure</h3>
      <p className="mb-4">
        Your repository comes with a pre-configured structure:
      </p>
      <div className="my-6">
        <img src="../../assets/d12.png" alt="Repository Structure" className="border border-gray-300 rounded-lg shadow-sm w-full" />
      </div>
      <p className="mb-4">The <strong>python_functions</strong> directory contains:</p>
      <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
        <li><strong>osdk_examples/</strong> - Examples using Ontology SDK (OSDK)</li>
        <li><strong>psdk_examples/</strong> - Examples using Platform SDK (PSDK)</li>
        <li><strong>__init__.py</strong> - Package initialization file</li>
        <li><strong>simple_examples.py</strong> - Basic function examples to get started</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6 mb-3">Example Action Types for Order and Delivery</h3>
      <p className="mb-4">
        Now let's create two practical action types that you can use with your Order and Delivery objects.
        These examples demonstrate how to write function-backed actions using OSDK.
      </p>

      <div className="mb-8">
        <h4 className="font-semibold mb-3 text-blue-600">📦 Action Type 1: Update Order Status</h4>
        <p className="mb-4">
          This action allows you to update an order's status and related information. It's useful for
          workflows like marking orders as "processing", "shipped", or "delivered".
        </p>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <p className="text-sm font-mono mb-2 text-gray-600">python_functions/update_order_action.py</p>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`from typing import Optional, Dict, Any
from datetime import datetime

def update_order_status(
    order_id: str,
    new_status: str,
    payment_status: Optional[str] = None,
    notes: Optional[str] = None
) -> Dict[str, Any]:
    """
    Update order status and payment information.

    Parameters:
    -----------
    order_id : str
        Unique identifier of the order to update
    new_status : str
        New order status: "pending", "processing", "shipped",
        "delivered", "cancelled"
    payment_status : str, optional
        Payment status: "unpaid", "paid", "refunded"
    notes : str, optional
        Additional notes or comments

    Returns:
    --------
    Dict with success status and updated order information
    """
    try:
        # Import OSDK client
        from phoenix_osdk import OntologyClient

        # Initialize client
        client = OntologyClient()

        # Get Order object type
        order_type = client.ontology.get_object_type("Orders_ecom")

        # Fetch the order
        order = order_type.get(order_id)

        if not order:
            return {
                "success": False,
                "message": f"Order {order_id} not found"
            }

        # Update order fields
        order.status = new_status

        if payment_status:
            order.payment_status = payment_status

        if notes:
            order.notes = notes

        # Add audit fields
        order.last_modified_at = datetime.utcnow().isoformat()
        order.last_modified_by = "system"

        # Save changes
        order.save()

        return {
            "success": True,
            "order_id": order_id,
            "new_status": new_status,
            "message": "Order updated successfully",
            "timestamp": datetime.utcnow().isoformat()
        }

    except Exception as e:
        return {
            "success": False,
            "message": f"Error: {str(e)}",
            "order_id": order_id
        }`}
          </pre>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <p className="font-semibold mb-2">💡 How to use this action:</p>
          <pre className="bg-white p-3 rounded text-sm overflow-x-auto">
{`# Example call:
result = update_order_status(
    order_id="ORD-12345",
    new_status="shipped",
    payment_status="paid",
    notes="Shipped via FedEx"
)

# Response:
{
    "success": true,
    "order_id": "ORD-12345",
    "new_status": "shipped",
    "message": "Order updated successfully",
    "timestamp": "2025-11-14T10:30:00"
}`}
          </pre>
        </div>
      </div>

      <div className="mb-8">
        <h4 className="font-semibold mb-3 text-green-600">🚚 Action Type 2: Update Delivery Status</h4>
        <p className="mb-4">
          This action updates delivery information including status, carrier details, and tracking information.
          Perfect for integrating with shipping carrier APIs or manual status updates.
        </p>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <p className="text-sm font-mono mb-2 text-gray-600">python_functions/update_delivery_action.py</p>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
{`from typing import Optional, Dict, Any
from datetime import datetime

def update_delivery_status(
    delivery_id: str,
    new_status: str,
    carrier_name: Optional[str] = None,
    tracking_number: Optional[str] = None,
    estimated_delivery_date: Optional[str] = None
) -> Dict[str, Any]:
    """
    Update delivery status and shipping information.

    Parameters:
    -----------
    delivery_id : str
        Unique identifier of the delivery to update
    new_status : str
        New delivery status: "pending", "in_transit",
        "out_for_delivery", "delivered", "failed"
    carrier_name : str, optional
        Shipping carrier (e.g., "FedEx", "UPS", "DHL")
    tracking_number : str, optional
        Carrier tracking number
    estimated_delivery_date : str, optional
        Expected delivery date (YYYY-MM-DD format)

    Returns:
    --------
    Dict with success status and delivery information
    """
    try:
        # Import OSDK client
        from phoenix_osdk import OntologyClient

        # Initialize client
        client = OntologyClient()

        # Get Delivery object type
        delivery_type = client.ontology.get_object_type("Delivery_ecom")

        # Fetch the delivery
        delivery = delivery_type.get(delivery_id)

        if not delivery:
            return {
                "success": False,
                "message": f"Delivery {delivery_id} not found"
            }

        # Update delivery status
        delivery.status = new_status

        # Update optional fields if provided
        if carrier_name:
            delivery.carrier_name = carrier_name

        if tracking_number:
            delivery.tracking_number = tracking_number

        if estimated_delivery_date:
            delivery.estimated_delivery_date = estimated_delivery_date

        # Add audit fields
        delivery.last_modified_at = datetime.utcnow().isoformat()
        delivery.last_modified_by = "system"

        # Save changes
        delivery.save()

        # Get linked order if exists
        linked_order = None
        if hasattr(delivery, 'order') and delivery.order:
            linked_order = {
                "order_id": delivery.order.id,
                "status": delivery.order.status
            }

        return {
            "success": True,
            "delivery_id": delivery_id,
            "new_status": new_status,
            "tracking_number": tracking_number,
            "carrier": carrier_name,
            "linked_order": linked_order,
            "message": "Delivery updated successfully",
            "timestamp": datetime.utcnow().isoformat()
        }

    except Exception as e:
        return {
            "success": False,
            "message": f"Error: {str(e)}",
            "delivery_id": delivery_id
        }`}
          </pre>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <p className="font-semibold mb-2">💡 How to use this action:</p>
          <pre className="bg-white p-3 rounded text-sm overflow-x-auto">
{`# Example call:
result = update_delivery_status(
    delivery_id="DEL-67890",
    new_status="in_transit",
    carrier_name="FedEx",
    tracking_number="1234567890",
    estimated_delivery_date="2025-11-20"
)

# Response:
{
    "success": true,
    "delivery_id": "DEL-67890",
    "new_status": "in_transit",
    "tracking_number": "1234567890",
    "carrier": "FedEx",
    "linked_order": {
        "order_id": "ORD-12345",
        "status": "shipped"
    },
    "message": "Delivery updated successfully",
    "timestamp": "2025-11-14T10:30:00"
}`}
          </pre>
        </div>
      </div>

      <p className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
        <strong>Success!</strong> You now have a function code repository ready for development and concrete
        examples of action types. In the next sections, you'll learn how to register these functions as
        Action Types in Ontology Management and configure them for use in your applications.
      </p>
    </div>
  );
};

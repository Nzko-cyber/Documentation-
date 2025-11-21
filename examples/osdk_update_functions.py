"""
OSDK Update Functions Examples
==============================

These functions demonstrate how to update Delivery and Order objects
using the Ontology SDK (OSDK) in Phoenix.

Prerequisites:
- OSDK must be installed in your environment
- Proper permissions configured in your Function Repository
- Access to Delivery and Order object types
"""

from typing import Optional, Dict, Any
from datetime import datetime


def update_delivery_status(
    delivery_id: str,
    new_status: str,
    carrier_name: Optional[str] = None,
    tracking_number: Optional[str] = None,
    estimated_delivery_date: Optional[str] = None,
    notes: Optional[str] = None
) -> Dict[str, Any]:
    """
    Update delivery status and related information.

    This function updates a Delivery object in the Ontology with new status
    and optional carrier information, tracking details, and delivery estimates.

    Parameters:
    -----------
    delivery_id : str
        The unique identifier of the delivery to update
    new_status : str
        The new delivery status (e.g., "pending", "in_transit", "delivered", "failed")
    carrier_name : str, optional
        Name of the shipping carrier (e.g., "FedEx", "UPS", "DHL")
    tracking_number : str, optional
        Tracking number provided by the carrier
    estimated_delivery_date : str, optional
        Estimated delivery date in ISO format (YYYY-MM-DD)
    notes : str, optional
        Additional notes or comments about the delivery

    Returns:
    --------
    Dict[str, Any]
        A dictionary containing:
        - success: bool - Whether the update was successful
        - delivery_id: str - The ID of the updated delivery
        - updated_fields: list - List of fields that were updated
        - message: str - Status message
        - timestamp: str - Timestamp of the update

    Example:
    --------
    >>> result = update_delivery_status(
    ...     delivery_id="DEL-12345",
    ...     new_status="in_transit",
    ...     carrier_name="FedEx",
    ...     tracking_number="1234567890",
    ...     estimated_delivery_date="2025-11-20"
    ... )
    >>> print(result)
    {
        'success': True,
        'delivery_id': 'DEL-12345',
        'updated_fields': ['status', 'carrier_name', 'tracking_number', 'estimated_delivery_date'],
        'message': 'Delivery updated successfully',
        'timestamp': '2025-11-13T10:30:00Z'
    }
    """
    try:
        # Import OSDK client (adjust import based on your actual OSDK setup)
        from phoenix_osdk import OntologyClient

        # Initialize OSDK client
        client = OntologyClient()

        # Get the Delivery object type
        delivery_object_type = client.ontology.get_object_type("Delivery")

        # Fetch the existing delivery object
        delivery = delivery_object_type.get(delivery_id)

        if not delivery:
            return {
                "success": False,
                "delivery_id": delivery_id,
                "updated_fields": [],
                "message": f"Delivery with ID {delivery_id} not found",
                "timestamp": datetime.utcnow().isoformat() + "Z"
            }

        # Track which fields are being updated
        updated_fields = []

        # Update delivery status (required field)
        delivery.status = new_status
        updated_fields.append("status")

        # Update optional fields if provided
        if carrier_name is not None:
            delivery.carrier_name = carrier_name
            updated_fields.append("carrier_name")

        if tracking_number is not None:
            delivery.tracking_number = tracking_number
            updated_fields.append("tracking_number")

        if estimated_delivery_date is not None:
            delivery.estimated_delivery_date = estimated_delivery_date
            updated_fields.append("estimated_delivery_date")

        if notes is not None:
            delivery.notes = notes
            updated_fields.append("notes")

        # Add system fields
        delivery.last_modified_at = datetime.utcnow().isoformat() + "Z"
        delivery.last_modified_by = "system"  # Or get from context

        # Save the updated delivery
        delivery.save()

        return {
            "success": True,
            "delivery_id": delivery_id,
            "updated_fields": updated_fields,
            "message": "Delivery updated successfully",
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "new_status": new_status
        }

    except Exception as e:
        return {
            "success": False,
            "delivery_id": delivery_id,
            "updated_fields": [],
            "message": f"Error updating delivery: {str(e)}",
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "error": str(e)
        }


def update_order(
    order_id: str,
    status: Optional[str] = None,
    total_amount: Optional[float] = None,
    customer_name: Optional[str] = None,
    shipping_address: Optional[str] = None,
    payment_status: Optional[str] = None,
    items: Optional[list] = None,
    notes: Optional[str] = None
) -> Dict[str, Any]:
    """
    Update order information and status.

    This function updates an Order object in the Ontology with new order details,
    including status, amounts, customer information, and line items.

    Parameters:
    -----------
    order_id : str
        The unique identifier of the order to update
    status : str, optional
        Order status (e.g., "pending", "processing", "shipped", "delivered", "cancelled")
    total_amount : float, optional
        Total order amount in the base currency
    customer_name : str, optional
        Name of the customer who placed the order
    shipping_address : str, optional
        Shipping address for the order
    payment_status : str, optional
        Payment status (e.g., "unpaid", "paid", "refunded", "partially_refunded")
    items : list, optional
        List of order items with product details
    notes : str, optional
        Additional notes or comments about the order

    Returns:
    --------
    Dict[str, Any]
        A dictionary containing:
        - success: bool - Whether the update was successful
        - order_id: str - The ID of the updated order
        - updated_fields: list - List of fields that were updated
        - message: str - Status message
        - timestamp: str - Timestamp of the update

    Example:
    --------
    >>> result = update_order(
    ...     order_id="ORD-67890",
    ...     status="processing",
    ...     payment_status="paid",
    ...     total_amount=299.99,
    ...     notes="Express shipping requested"
    ... )
    >>> print(result)
    {
        'success': True,
        'order_id': 'ORD-67890',
        'updated_fields': ['status', 'payment_status', 'total_amount', 'notes'],
        'message': 'Order updated successfully',
        'timestamp': '2025-11-13T10:30:00Z'
    }
    """
    try:
        # Import OSDK client (adjust import based on your actual OSDK setup)
        from phoenix_osdk import OntologyClient

        # Initialize OSDK client
        client = OntologyClient()

        # Get the Order object type
        order_object_type = client.ontology.get_object_type("Order")

        # Fetch the existing order object
        order = order_object_type.get(order_id)

        if not order:
            return {
                "success": False,
                "order_id": order_id,
                "updated_fields": [],
                "message": f"Order with ID {order_id} not found",
                "timestamp": datetime.utcnow().isoformat() + "Z"
            }

        # Track which fields are being updated
        updated_fields = []

        # Update order fields if provided
        if status is not None:
            order.status = status
            updated_fields.append("status")

        if total_amount is not None:
            order.total_amount = total_amount
            updated_fields.append("total_amount")

        if customer_name is not None:
            order.customer_name = customer_name
            updated_fields.append("customer_name")

        if shipping_address is not None:
            order.shipping_address = shipping_address
            updated_fields.append("shipping_address")

        if payment_status is not None:
            order.payment_status = payment_status
            updated_fields.append("payment_status")

        if items is not None:
            order.items = items
            updated_fields.append("items")

        if notes is not None:
            order.notes = notes
            updated_fields.append("notes")

        # Add system fields
        order.last_modified_at = datetime.utcnow().isoformat() + "Z"
        order.last_modified_by = "system"  # Or get from context

        # Save the updated order
        order.save()

        # Get related delivery if exists
        delivery_info = None
        if hasattr(order, 'delivery') and order.delivery:
            delivery_info = {
                "delivery_id": order.delivery.id,
                "status": order.delivery.status
            }

        return {
            "success": True,
            "order_id": order_id,
            "updated_fields": updated_fields,
            "message": "Order updated successfully",
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "current_status": status if status else order.status,
            "delivery_info": delivery_info
        }

    except Exception as e:
        return {
            "success": False,
            "order_id": order_id,
            "updated_fields": [],
            "message": f"Error updating order: {str(e)}",
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "error": str(e)
        }


# ============================================================================
# Advanced Example: Update Order and Delivery Together
# ============================================================================

def update_order_with_delivery(
    order_id: str,
    delivery_id: str,
    order_status: str,
    delivery_status: str,
    tracking_number: Optional[str] = None
) -> Dict[str, Any]:
    """
    Update both Order and its associated Delivery in a single operation.

    This is useful when order status changes require corresponding delivery updates,
    such as when an order is marked as shipped.

    Parameters:
    -----------
    order_id : str
        The unique identifier of the order
    delivery_id : str
        The unique identifier of the associated delivery
    order_status : str
        New status for the order (e.g., "shipped", "delivered")
    delivery_status : str
        New status for the delivery (e.g., "in_transit", "delivered")
    tracking_number : str, optional
        Tracking number to add to the delivery

    Returns:
    --------
    Dict[str, Any]
        Combined results from both updates

    Example:
    --------
    >>> result = update_order_with_delivery(
    ...     order_id="ORD-67890",
    ...     delivery_id="DEL-12345",
    ...     order_status="shipped",
    ...     delivery_status="in_transit",
    ...     tracking_number="1234567890"
    ... )
    """
    # Update order
    order_result = update_order(
        order_id=order_id,
        status=order_status
    )

    # Update delivery
    delivery_result = update_delivery_status(
        delivery_id=delivery_id,
        new_status=delivery_status,
        tracking_number=tracking_number
    )

    # Combine results
    overall_success = order_result["success"] and delivery_result["success"]

    return {
        "success": overall_success,
        "order_update": order_result,
        "delivery_update": delivery_result,
        "message": "Order and delivery updated successfully" if overall_success else "Some updates failed",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


# ============================================================================
# Usage Examples and Testing
# ============================================================================

if __name__ == "__main__":
    # Example 1: Update delivery status to "in transit"
    print("Example 1: Update Delivery Status")
    print("=" * 50)
    delivery_result = update_delivery_status(
        delivery_id="DEL-12345",
        new_status="in_transit",
        carrier_name="FedEx",
        tracking_number="123456789012",
        estimated_delivery_date="2025-11-20",
        notes="Package picked up and in transit"
    )
    print(delivery_result)
    print()

    # Example 2: Update order status and payment
    print("Example 2: Update Order Status")
    print("=" * 50)
    order_result = update_order(
        order_id="ORD-67890",
        status="processing",
        payment_status="paid",
        total_amount=299.99,
        notes="Customer requested express shipping"
    )
    print(order_result)
    print()

    # Example 3: Update both order and delivery together
    print("Example 3: Update Order and Delivery Together")
    print("=" * 50)
    combined_result = update_order_with_delivery(
        order_id="ORD-67890",
        delivery_id="DEL-12345",
        order_status="shipped",
        delivery_status="in_transit",
        tracking_number="123456789012"
    )
    print(combined_result)

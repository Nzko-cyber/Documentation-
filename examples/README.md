# OSDK Update Functions - Examples

This directory contains example Python functions demonstrating how to update Delivery and Order objects using Phoenix OSDK (Ontology SDK).

## Files

- `osdk_update_functions.py` - Complete implementation of update functions

## Functions Overview

### 1. `update_delivery_status()`

Updates a Delivery object with new status and shipping information.

**Parameters:**
- `delivery_id` (required) - Unique delivery identifier
- `new_status` (required) - New delivery status
- `carrier_name` (optional) - Shipping carrier name
- `tracking_number` (optional) - Tracking number
- `estimated_delivery_date` (optional) - Expected delivery date
- `notes` (optional) - Additional notes

**Example:**
```python
result = update_delivery_status(
    delivery_id="DEL-12345",
    new_status="in_transit",
    carrier_name="FedEx",
    tracking_number="1234567890",
    estimated_delivery_date="2025-11-20"
)
```

**Response:**
```json
{
  "success": true,
  "delivery_id": "DEL-12345",
  "updated_fields": ["status", "carrier_name", "tracking_number", "estimated_delivery_date"],
  "message": "Delivery updated successfully",
  "timestamp": "2025-11-13T10:30:00Z",
  "new_status": "in_transit"
}
```

### 2. `update_order()`

Updates an Order object with new status, amounts, and customer information.

**Parameters:**
- `order_id` (required) - Unique order identifier
- `status` (optional) - Order status
- `total_amount` (optional) - Total order amount
- `customer_name` (optional) - Customer name
- `shipping_address` (optional) - Shipping address
- `payment_status` (optional) - Payment status
- `items` (optional) - List of order items
- `notes` (optional) - Additional notes

**Example:**
```python
result = update_order(
    order_id="ORD-67890",
    status="processing",
    payment_status="paid",
    total_amount=299.99,
    notes="Express shipping requested"
)
```

**Response:**
```json
{
  "success": true,
  "order_id": "ORD-67890",
  "updated_fields": ["status", "payment_status", "total_amount", "notes"],
  "message": "Order updated successfully",
  "timestamp": "2025-11-13T10:30:00Z",
  "current_status": "processing",
  "delivery_info": {
    "delivery_id": "DEL-12345",
    "status": "pending"
  }
}
```

### 3. `update_order_with_delivery()`

Updates both Order and Delivery in a single operation (combined function).

**Example:**
```python
result = update_order_with_delivery(
    order_id="ORD-67890",
    delivery_id="DEL-12345",
    order_status="shipped",
    delivery_status="in_transit",
    tracking_number="1234567890"
)
```

## Installation & Setup

### 1. Prerequisites

Ensure you have created a Function Code Repository in Developer Console with:
- Access to **Order** object type
- Access to **Delivery** object type
- Appropriate permissions configured

### 2. Install Dependencies

```bash
# Clone your function repository
git clone <your-repository-url>
cd <repository-name>

# Install dependencies
uv sync
# or
pip install -r requirements.txt
```

### 3. Copy Functions to Your Repository

```bash
# Copy the example file to your repository
cp osdk_update_functions.py /path/to/your/repo/src/python_functions/

# Or add the functions to your existing files
```

### 4. Import OSDK

Make sure your repository has OSDK installed:

```python
from phoenix_osdk import OntologyClient
```

## Usage in Developer Console

### Register as Action Types

1. **Publish your functions** using the Developer Console
2. **Navigate to Ontology Management**
3. **Select the Order object type**
4. **Create a new Action Type:**
   - Name: "Update Order Status"
   - Function: `update_order`
   - Parameters: Map to function parameters

5. **Select the Delivery object type**
6. **Create a new Action Type:**
   - Name: "Update Delivery Status"
   - Function: `update_delivery_status`
   - Parameters: Map to function parameters

### Testing Your Functions

```python
# Test delivery update
python -c "
from osdk_update_functions import update_delivery_status
result = update_delivery_status(
    delivery_id='DEL-12345',
    new_status='in_transit',
    carrier_name='FedEx'
)
print(result)
"

# Test order update
python -c "
from osdk_update_functions import update_order
result = update_order(
    order_id='ORD-67890',
    status='processing',
    payment_status='paid'
)
print(result)
"
```

## Status Values

### Delivery Statuses
- `pending` - Delivery is scheduled but not yet picked up
- `in_transit` - Package is in transit to destination
- `out_for_delivery` - Package is out for final delivery
- `delivered` - Package has been delivered
- `failed` - Delivery attempt failed
- `returned` - Package returned to sender

### Order Statuses
- `pending` - Order placed but not yet processed
- `processing` - Order is being prepared
- `shipped` - Order has been shipped
- `delivered` - Order delivered to customer
- `cancelled` - Order cancelled
- `refunded` - Order refunded

### Payment Statuses
- `unpaid` - Payment not yet received
- `paid` - Payment completed
- `partially_paid` - Partial payment received
- `refunded` - Full refund issued
- `partially_refunded` - Partial refund issued

## Error Handling

Both functions include comprehensive error handling:

```python
result = update_order(order_id="INVALID-ID", status="processing")

if not result["success"]:
    print(f"Error: {result['message']}")
    print(f"Details: {result.get('error', 'No additional details')}")
else:
    print(f"Success: {result['message']}")
```

## Best Practices

1. **Always check the `success` field** in the response before proceeding
2. **Validate status values** before calling update functions
3. **Use transactions** when updating related objects (Order + Delivery)
4. **Log all updates** for audit purposes
5. **Handle errors gracefully** with appropriate user messages
6. **Test thoroughly** in a development environment before production

## Integration Examples

### Webhook Integration

```python
from flask import Flask, request
from osdk_update_functions import update_delivery_status

app = Flask(__name__)

@app.route('/webhook/tracking-update', methods=['POST'])
def tracking_update():
    data = request.json

    result = update_delivery_status(
        delivery_id=data['delivery_id'],
        new_status=data['status'],
        tracking_number=data.get('tracking_number'),
        carrier_name=data.get('carrier')
    )

    return result, 200 if result['success'] else 400
```

### Scheduled Task

```python
from osdk_update_functions import update_order
import schedule
import time

def check_and_update_pending_orders():
    # Get pending orders
    pending_orders = get_pending_orders()  # Your implementation

    for order in pending_orders:
        if should_auto_process(order):  # Your business logic
            result = update_order(
                order_id=order['id'],
                status='processing'
            )
            print(f"Auto-processed order: {result}")

schedule.every(5).minutes.do(check_and_update_pending_orders)

while True:
    schedule.run_pending()
    time.sleep(1)
```

## Support

For questions or issues:
1. Check the Phoenix OSDK documentation
2. Review Developer Console documentation
3. Contact your Phoenix administrator

## License

These examples are provided as-is for educational purposes.

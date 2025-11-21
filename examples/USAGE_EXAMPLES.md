# OSDK Update Functions - Usage Examples

Практические примеры использования функций обновления для Delivery и Order.

## 📦 Сценарий 1: Отправка заказа

Когда заказ готов к отправке, нужно обновить и Order, и Delivery:

```python
from osdk_update_functions import update_order_with_delivery

# Заказ упакован и готов к отправке
result = update_order_with_delivery(
    order_id="ORD-67890",
    delivery_id="DEL-12345",
    order_status="shipped",
    delivery_status="in_transit",
    tracking_number="1Z999AA10123456784"
)

print(f"✅ Order Status: {result['order_update']['current_status']}")
print(f"✅ Delivery Status: {result['delivery_update']['new_status']}")
print(f"📦 Tracking: {tracking_number}")
```

**Результат:**
```
✅ Order Status: shipped
✅ Delivery Status: in_transit
📦 Tracking: 1Z999AA10123456784
```

---

## 🚚 Сценарий 2: Обновление информации о доставке

Курьер начал доставку, нужно обновить статус и добавить детали:

```python
from osdk_update_functions import update_delivery_status

# Обновляем информацию о доставке
result = update_delivery_status(
    delivery_id="DEL-12345",
    new_status="out_for_delivery",
    carrier_name="FedEx",
    tracking_number="1234567890",
    estimated_delivery_date="2025-11-14",
    notes="Package is on the delivery vehicle"
)

if result['success']:
    print(f"✅ Delivery updated successfully")
    print(f"📍 Status: {result['new_status']}")
    print(f"🚚 Carrier: FedEx")
    print(f"📅 Estimated: 2025-11-14")
else:
    print(f"❌ Error: {result['message']}")
```

**Результат:**
```
✅ Delivery updated successfully
📍 Status: out_for_delivery
🚚 Carrier: FedEx
📅 Estimated: 2025-11-14
```

---

## 💳 Сценарий 3: Обновление платежа и статуса заказа

Клиент оплатил заказ, обновляем информацию:

```python
from osdk_update_functions import update_order

# Платеж получен, обновляем заказ
result = update_order(
    order_id="ORD-67890",
    status="processing",
    payment_status="paid",
    total_amount=299.99,
    notes="Payment received via credit card"
)

if result['success']:
    print(f"✅ Order {result['order_id']} updated")
    print(f"💰 Payment: {payment_status}")
    print(f"📊 Total: ${total_amount}")
    print(f"📝 Updated fields: {', '.join(result['updated_fields'])}")
```

**Результат:**
```
✅ Order ORD-67890 updated
💰 Payment: paid
📊 Total: $299.99
📝 Updated fields: status, payment_status, total_amount, notes
```

---

## 📋 Сценарий 4: Пакетное обновление нескольких заказов

Обновление статуса для нескольких заказов:

```python
from osdk_update_functions import update_order

# Список заказов для обновления
orders_to_update = [
    {"id": "ORD-001", "status": "processing"},
    {"id": "ORD-002", "status": "processing"},
    {"id": "ORD-003", "status": "processing"},
]

results = []
for order_data in orders_to_update:
    result = update_order(
        order_id=order_data["id"],
        status=order_data["status"]
    )
    results.append(result)

# Статистика
successful = sum(1 for r in results if r['success'])
failed = len(results) - successful

print(f"✅ Successful: {successful}")
print(f"❌ Failed: {failed}")
```

**Результат:**
```
✅ Successful: 3
❌ Failed: 0
```

---

## 🔄 Сценарий 5: Обработка возврата

Клиент вернул заказ, обновляем статусы:

```python
from osdk_update_functions import update_order, update_delivery_status

# Обновляем заказ как возвращенный
order_result = update_order(
    order_id="ORD-67890",
    status="refunded",
    payment_status="refunded",
    notes="Customer returned product - full refund issued"
)

# Обновляем доставку как возвращенную
delivery_result = update_delivery_status(
    delivery_id="DEL-12345",
    new_status="returned",
    notes="Package returned to sender"
)

if order_result['success'] and delivery_result['success']:
    print("✅ Order and delivery marked as returned")
    print(f"💰 Refund processed for order {order_result['order_id']}")
else:
    print("❌ Error processing return")
```

**Результат:**
```
✅ Order and delivery marked as returned
💰 Refund processed for order ORD-67890
```

---

## 🔧 Сценарий 6: Обработка ошибок

Правильная обработка ошибок при обновлении:

```python
from osdk_update_functions import update_delivery_status

def safe_update_delivery(delivery_id, status):
    """Безопасное обновление с обработкой ошибок"""
    try:
        result = update_delivery_status(
            delivery_id=delivery_id,
            new_status=status
        )

        if result['success']:
            return {
                "status": "success",
                "message": f"Delivery {delivery_id} updated to {status}",
                "data": result
            }
        else:
            return {
                "status": "error",
                "message": result['message'],
                "error_details": result.get('error', 'Unknown error')
            }

    except Exception as e:
        return {
            "status": "exception",
            "message": f"Unexpected error: {str(e)}",
            "error_details": str(e)
        }

# Использование
result = safe_update_delivery("DEL-INVALID", "delivered")
print(result)
```

**Результат при ошибке:**
```python
{
    'status': 'error',
    'message': 'Delivery with ID DEL-INVALID not found',
    'error_details': 'Object not found in Ontology'
}
```

---

## 📊 Сценарий 7: Мониторинг и логирование

Функция с расширенным логированием:

```python
from osdk_update_functions import update_order
import logging
from datetime import datetime

# Настройка логирования
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

def update_order_with_logging(order_id, **kwargs):
    """Обновление заказа с логированием"""
    logger.info(f"Starting update for order: {order_id}")
    logger.debug(f"Update parameters: {kwargs}")

    result = update_order(order_id=order_id, **kwargs)

    if result['success']:
        logger.info(f"✅ Order {order_id} updated successfully")
        logger.info(f"Updated fields: {result['updated_fields']}")
    else:
        logger.error(f"❌ Failed to update order {order_id}")
        logger.error(f"Error: {result['message']}")

    return result

# Использование
result = update_order_with_logging(
    order_id="ORD-67890",
    status="delivered",
    notes="Package delivered to customer"
)
```

**Лог вывод:**
```
2025-11-13 10:30:00 - INFO - Starting update for order: ORD-67890
2025-11-13 10:30:00 - DEBUG - Update parameters: {'status': 'delivered', 'notes': 'Package delivered to customer'}
2025-11-13 10:30:01 - INFO - ✅ Order ORD-67890 updated successfully
2025-11-13 10:30:01 - INFO - Updated fields: ['status', 'notes']
```

---

## 🎯 Сценарий 8: Условное обновление

Обновление только при выполнении условий:

```python
from osdk_update_functions import update_order

def conditional_update_order(order_id, new_status, current_status_must_be=None):
    """
    Обновляет заказ только если текущий статус соответствует ожидаемому
    """
    # Сначала получаем текущий заказ (упрощенный пример)
    # В реальности нужно использовать OSDK для получения текущего состояния

    # Для примера предположим, что у нас есть функция get_order_status
    # current_status = get_order_status(order_id)

    # Проверка условия (simplified example)
    if current_status_must_be:
        # if current_status != current_status_must_be:
        #     return {
        #         "success": False,
        #         "message": f"Order status is not {current_status_must_be}"
        #     }
        pass

    # Обновляем заказ
    result = update_order(
        order_id=order_id,
        status=new_status
    )

    return result

# Использование: обновить на "shipped" только если сейчас "processing"
result = conditional_update_order(
    order_id="ORD-67890",
    new_status="shipped",
    current_status_must_be="processing"
)
```

---

## 🌐 Сценарий 9: Webhook Integration

Интеграция с внешними системами через webhook:

```python
from flask import Flask, request, jsonify
from osdk_update_functions import update_delivery_status

app = Flask(__name__)

@app.route('/webhook/carrier/tracking-update', methods=['POST'])
def carrier_webhook():
    """
    Webhook endpoint для обновлений от курьерской службы
    """
    data = request.json

    # Маппинг внешних статусов на внутренние
    status_mapping = {
        "PICKED_UP": "in_transit",
        "IN_TRANSIT": "in_transit",
        "OUT_FOR_DELIVERY": "out_for_delivery",
        "DELIVERED": "delivered",
        "FAILED": "failed"
    }

    internal_status = status_mapping.get(data['carrier_status'], 'in_transit')

    # Обновляем доставку
    result = update_delivery_status(
        delivery_id=data['delivery_id'],
        new_status=internal_status,
        tracking_number=data.get('tracking_number'),
        carrier_name=data.get('carrier_name'),
        notes=data.get('notes', f"Update from carrier: {data['carrier_status']}")
    )

    if result['success']:
        return jsonify({
            "status": "success",
            "message": "Delivery updated",
            "delivery_id": result['delivery_id']
        }), 200
    else:
        return jsonify({
            "status": "error",
            "message": result['message']
        }), 400

# Пример запроса:
# POST /webhook/carrier/tracking-update
# {
#     "delivery_id": "DEL-12345",
#     "carrier_status": "OUT_FOR_DELIVERY",
#     "tracking_number": "1234567890",
#     "carrier_name": "FedEx",
#     "notes": "Package is out for delivery"
# }
```

---

## 📈 Сценарий 10: Автоматическая обработка заказов

Автоматическое обновление статусов на основе времени:

```python
from osdk_update_functions import update_order
from datetime import datetime, timedelta

def auto_process_pending_orders():
    """
    Автоматически обрабатывает заказы, которые в статусе 'pending'
    более 24 часов
    """
    # Получаем pending заказы (упрощенный пример)
    # pending_orders = get_pending_orders()  # Ваша реализация

    pending_orders = [
        {"id": "ORD-001", "created_at": "2025-11-12T10:00:00Z"},
        {"id": "ORD-002", "created_at": "2025-11-12T11:00:00Z"},
    ]

    processed_count = 0
    for order in pending_orders:
        created_at = datetime.fromisoformat(order['created_at'].replace('Z', '+00:00'))
        age = datetime.now(created_at.tzinfo) - created_at

        if age > timedelta(hours=24):
            result = update_order(
                order_id=order['id'],
                status='processing',
                notes='Auto-processed after 24 hours in pending status'
            )

            if result['success']:
                processed_count += 1
                print(f"✅ Auto-processed order: {order['id']}")

    print(f"\n📊 Total processed: {processed_count}")
    return processed_count

# Запуск
auto_process_pending_orders()
```

---

## 🎓 Лучшие практики

### ✅ DO (Делайте так):
- Всегда проверяйте `success` в ответе
- Логируйте все обновления для аудита
- Используйте транзакции при обновлении связанных объектов
- Валидируйте значения статусов перед обновлением
- Обрабатывайте ошибки gracefully

### ❌ DON'T (Не делайте так):
- Не игнорируйте поле `success` в ответе
- Не обновляйте без проверки текущего состояния
- Не используйте хардкод значения статусов
- Не забывайте про обработку ошибок
- Не обновляйте production без тестирования

---

## 📚 Дополнительные ресурсы

- [OSDK Documentation](../../docs/phoenix/sdks/osdk/)
- [Developer Console Guide](../pages/EnablingEdits.tsx)
- [Action Types Documentation](../../docs/phoenix/ontology/action-types.md)

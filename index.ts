type DeliveryMethod = "pickup" | "courier";

interface Order {
  productName: string;
  price: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

const COURIER_COST = 300;
const URGENCY_FEE = 500;


function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const deliveryCost =
    order.deliveryMethod === "courier" ? COURIER_COST : 0;
  const urgencyFee = order.isUrgent ? URGENCY_FEE : 0;
  const total = subtotal + deliveryCost + urgencyFee;
  return { subtotal, deliveryCost, urgencyFee, total };
}

function validateOrder(order: Order): string | null {
  if (order.productName.trim().length === 0) {
    return "название не должно быть пустым";
  }
  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}


function printOrder(order: Order): void {
  const validationError = validateOrder(order);

  if (validationError !== null) {
    console.log(`Ошибка заказа «${order.productName}»: ${validationError}`);
    return;
  }
  const result = calculateOrder(order);
  console.log(
    `${order.productName} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyFee} | итого: ${result.total}`,
  );
}



const orders: Order[] = [
  {
    productName: "Набор стикеров",
    price: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    productName: "Футболка",
    price: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
  },
  {
    productName: "Значок",
    price: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    productName: "Плакат",
    price: -100,
    quantity: 1,
    deliveryMethod: "courier",
    isUrgent: false,
  },
   
];

for (const order of orders) {
  printOrder(order);
}

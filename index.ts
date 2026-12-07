type DeliveryMethod = "pickup" | "courier";

interface Order {
  productName: string;
  price: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

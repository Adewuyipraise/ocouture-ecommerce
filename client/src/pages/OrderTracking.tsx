import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Package, Truck, CheckCircle } from "lucide-react";

export default function OrderTracking() {
  const [, params] = useRoute("/orders/:id");
  const orderId = params?.id ? parseInt(params.id) : null;

  const { data: order, isLoading } = trpc.orders.getById.useQuery(
    { id: orderId! },
    { enabled: !!orderId }
  );

  const { data: items = [] } = trpc.orders.getItems.useQuery(
    { orderId: orderId! },
    { enabled: !!orderId }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-500">Loading order...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Order not found</p>
          <Link href="/account">
            <a>
              <Button>Back to Account</Button>
            </a>
          </Link>
        </div>
      </div>
    );
  }

  const statusSteps = [
    { status: "pending", label: "Order Placed", icon: CheckCircle },
    { status: "confirmed", label: "Confirmed", icon: CheckCircle },
    { status: "processing", label: "Processing", icon: Package },
    { status: "shipped", label: "Shipped", icon: Truck },
    { status: "delivered", label: "Delivered", icon: CheckCircle },
  ];

  const currentStepIndex = statusSteps.findIndex((s) => s.status === order.status);

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <Link href="/account">
          <a className="flex items-center text-gray-600 hover:text-gray-900 mb-8">
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to Account
          </a>
        </Link>

        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Order #{order.orderNumber}</h1>
          <p className="text-gray-600 mb-8">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>

          {/* Status Timeline */}
          <div className="bg-gray-50 rounded-lg p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-8">Order Status</h2>

            <div className="space-y-4">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                const Icon = step.icon;

                return (
                  <div key={step.status} className="flex items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isCompleted ? "bg-gray-900 text-white" : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="ml-4 flex-1">
                      <p className={`font-semibold ${isCompleted ? "text-gray-900" : "text-gray-500"}`}>
                        {step.label}
                      </p>
                      {isCurrent && (
                        <p className="text-sm text-gray-600">Current status</p>
                      )}
                    </div>

                    {index < statusSteps.length - 1 && (
                      <div
                        className={`w-1 h-8 ml-4 ${
                          isCompleted ? "bg-gray-900" : "bg-gray-200"
                        }`}
                      ></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tracking Information */}
          {order.trackingNumber && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-2">Tracking Number</h3>
              <p className="text-lg font-mono text-gray-900">{order.trackingNumber}</p>
            </div>
          )}

          {/* Order Items */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Items</h2>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4 flex gap-4">
                  <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Product Name</p>
                    <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                    <p className="font-semibold text-gray-900 mt-2">${item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${order.subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${order.tax}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>${order.shipping}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>${order.total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

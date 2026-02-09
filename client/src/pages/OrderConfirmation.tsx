import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function OrderConfirmation() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center max-w-md">
        <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-600 mb-8">Thank you for your purchase. Your order has been confirmed and you will receive a confirmation email shortly.</p>
        <div className="space-y-3">
          <Link href="/orders/1">
            <a>
              <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white">Track Order</Button>
            </a>
          </Link>
          <Link href="/shop">
            <a>
              <Button variant="outline" className="w-full">Continue Shopping</Button>
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
}

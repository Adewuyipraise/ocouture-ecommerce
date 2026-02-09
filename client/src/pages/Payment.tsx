import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CreditCard, Lock } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

export default function Payment() {
  const { isAuthenticated } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    // Payment processing will be implemented with Stripe
    setTimeout(() => setIsProcessing(false), 2000);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Please log in to complete payment</p>
          <Link href="/">
            <a>
              <Button>Back to Home</Button>
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Payment</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="bg-white rounded-lg p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>

                <div className="mb-6 p-4 border-2 border-gray-900 rounded-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <CreditCard className="h-6 w-6 text-gray-900" />
                    <span className="font-semibold text-gray-900">Credit Card</span>
                  </div>
                  <p className="text-sm text-gray-600">Secure payment powered by Stripe</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Card Number</label>
                    <input
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        disabled
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">CVC</label>
                      <input
                        type="text"
                        placeholder="123"
                        disabled
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                  <p className="text-sm text-blue-900">
                    <Lock className="h-4 w-4 inline mr-2" />
                    Your payment information is secure and encrypted
                  </p>
                </div>

                <Button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3"
                  size="lg"
                >
                  {isProcessing ? "Processing..." : "Complete Payment"}
                </Button>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-lg p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>$299.99</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>$30.00</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                </div>

                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>$329.99</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

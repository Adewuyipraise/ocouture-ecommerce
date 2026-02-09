import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";

export default function Account() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"profile" | "addresses" | "orders">("profile");
  const { data: addresses = [] } = trpc.addresses.list.useQuery();
  const { data: orders = [] } = trpc.orders.getUserOrders.useQuery();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                <div className="ml-4">
                  <p className="font-semibold text-gray-900">{user?.name}</p>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                </div>
              </div>

              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                    activeTab === "profile"
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Profile
                </button>
                <button
                  onClick={() => setActiveTab("addresses")}
                  className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                    activeTab === "addresses"
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Addresses
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                    activeTab === "orders"
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Orders
                </button>
              </nav>
            </div>
          </div>

          <div className="md:col-span-3">
            {activeTab === "profile" && (
              <div className="bg-white rounded-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Name</label>
                    <input
                      type="text"
                      value={user?.name || ""}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                    <input
                      type="email"
                      value={user?.email || ""}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "addresses" && (
              <div className="bg-white rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Saved Addresses</h2>
                  <Button className="bg-gray-900 hover:bg-gray-800 text-white">Add Address</Button>
                </div>

                {addresses.length === 0 ? (
                  <p className="text-gray-600">No saved addresses yet.</p>
                ) : (
                  <div className="space-y-4">
                    {addresses.map((address) => (
                      <div key={address.id} className="border border-gray-200 rounded-lg p-4">
                        <p className="font-semibold text-gray-900">{address.fullName}</p>
                        <p className="text-gray-600">{address.street}</p>
                        <p className="text-gray-600">{address.city}, {address.state} {address.postalCode}</p>
                        <p className="text-gray-600">{address.country}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "orders" && (
              <div className="bg-white rounded-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order History</h2>

                {orders.length === 0 ? (
                  <p className="text-gray-600">No orders yet.</p>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <Link key={order.id} href={`/orders/${order.id}`}>
                        <a className="border border-gray-200 rounded-lg p-4 hover:border-gray-900 transition">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-gray-900">Order #{order.orderNumber}</p>
                              <p className="text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-900">${order.total}</p>
                              <p className="text-sm text-gray-600 capitalize">{order.status}</p>
                            </div>
                          </div>
                        </a>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import { Link } from "wouter";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id ? parseInt(params.id) : null;
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const { isAuthenticated } = useAuth();

  const { data: product, isLoading: productLoading } = trpc.products.getById.useQuery(
    { id: productId! },
    { enabled: !!productId }
  );

  const { data: images = [] } = trpc.products.getImages.useQuery(
    { productId: productId! },
    { enabled: !!productId }
  );

  const addToCartMutation = trpc.cart.addItem.useMutation();

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to add items to cart");
      return;
    }

    if (!product) return;

    try {
      await addToCartMutation.mutateAsync({ productId: product.id, quantity });
      toast.success(`Added ${quantity} item(s) to cart!`);
      setQuantity(1);
    } catch (error) {
      toast.error("Failed to add to cart");
    }
  };

  if (productLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-500">Loading product...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Product not found</p>
          <Link href="/shop">
            <a>
              <Button>Back to Shop</Button>
            </a>
          </Link>
        </div>
      </div>
    );
  }

  const currentImage = images[selectedImageIndex];

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <Link href="/shop">
          <a className="flex items-center text-gray-600 hover:text-gray-900 mb-8">
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to Shop
          </a>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="relative bg-gray-100 aspect-square rounded-lg overflow-hidden mb-4 group cursor-zoom-in">
              <div
                className="w-full h-full flex items-center justify-center text-gray-500 transition-transform"
                style={{
                  transform: isZoomed ? "scale(1.5)" : "scale(1)",
                }}
                onClick={() => setIsZoomed(!isZoomed)}
              >
                {currentImage ? currentImage.url : "Product Image"}
              </div>
              {isZoomed && (
                <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow">
                  <ZoomIn className="h-5 w-5 text-gray-900" />
                </div>
              )}
            </div>

            {/* Thumbnail Navigation */}
            {images.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedImageIndex(Math.max(0, selectedImageIndex - 1))}
                  disabled={selectedImageIndex === 0}
                  className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-50"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="flex gap-2 flex-1 overflow-x-auto">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 transition ${
                        index === selectedImageIndex ? "border-gray-900" : "border-gray-200"
                      }`}
                    >
                      <div className="w-full h-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">
                        {image.url || "Img"}
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedImageIndex(Math.min(images.length - 1, selectedImageIndex + 1))}
                  disabled={selectedImageIndex === images.length - 1}
                  className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-50"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-6">{product.description}</p>

            <div className="mb-8">
              <span className="text-4xl font-bold text-gray-900">${product.price}</span>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  −
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              disabled={addToCartMutation.isPending}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 mb-4 flex items-center justify-center gap-2"
              size="lg"
            >
              <ShoppingBag className="h-5 w-5" />
              Add to Cart
            </Button>

            {/* Product Details */}
            <div className="border-t border-gray-200 pt-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
              <ul className="space-y-3 text-gray-600">
                <li>
                  <span className="font-semibold text-gray-900">SKU:</span> {product.sku}
                </li>
                <li>
                  <span className="font-semibold text-gray-900">Category:</span> Premium Clothing
                </li>
                <li>
                  <span className="font-semibold text-gray-900">Availability:</span> In Stock
                </li>
                <li>
                  <span className="font-semibold text-gray-900">Shipping:</span> Free shipping on orders over $100
                </li>
              </ul>
            </div>

            {/* Care Instructions */}
            <div className="border-t border-gray-200 pt-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Care Instructions</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Machine wash cold with similar colors</li>
                <li>• Use gentle cycle</li>
                <li>• Do not bleach</li>
                <li>• Tumble dry low</li>
                <li>• Iron on low heat if needed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

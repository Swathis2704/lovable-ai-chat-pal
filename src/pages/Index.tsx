
import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, ChefHat } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const [cartItems, setCartItems] = useState<number>(0);

  const categories = [
    {
      id: 1,
      name: "Pizza",
      items: 12,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGl6emF8ZW58MHx8MHx8fDA%3D"
    },
    {
      id: 2,
      name: "Burgers",
      items: 8,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fHww"
    },
    {
      id: 3,
      name: "Pasta",
      items: 6,
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBhc3RhfGVufDB8fDB8fHww"
    },
    {
      id: 4,
      name: "Desserts",
      items: 10,
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGRlc3NlcnR8ZW58MHx8MHx8fDA%3D"
    }
  ];

  const popularItems = [
    {
      id: 101,
      name: "Margherita Pizza",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGl6emF8ZW58MHx8MHx8fDA%3D"
    },
    {
      id: 102,
      name: "Classic Burger",
      price: 9.99,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fHww"
    }
  ];

  const addToCart = () => {
    setCartItems(cartItems + 1);
    toast({
      title: "Added to cart",
      description: "Item has been added to your cart",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-10">
        <div className="container mx-auto p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ChefHat className="h-6 w-6 text-purple-600" />
            <h1 className="text-xl font-bold">FoodOrder</h1>
          </div>
          <div className="relative">
            <Link to="/cart">
              <ShoppingCart className="h-6 w-6" />
              {cartItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-purple-600">
                  {cartItems}
                </Badge>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-purple-600 text-white">
        <div className="container mx-auto p-6 py-12">
          <h2 className="text-3xl font-bold mb-4">Delicious Food Delivered</h2>
          <p className="mb-6">Order your favorite meals with just a few clicks</p>
          <Button variant="secondary">Browse Menu</Button>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <div key={category.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-md transition-shadow">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-32 object-cover" 
                />
                <div className="p-4">
                  <h3 className="font-medium">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.items} items</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-8 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Popular Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {popularItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow p-4 flex gap-4">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg" 
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="self-start" 
                    onClick={addToCart}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white shadow py-6">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2025 FoodOrder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

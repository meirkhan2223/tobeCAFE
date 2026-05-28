"use client";

import { useState } from "react";

export default function Home() {

  const [page, setPage] = useState("home");

  const foods = [

    {
      id: 1,
      category: "Таңғы ас",
      name: "Ағылшын таңғы асы",
      price: 2890,
      image:
        "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 2,
      category: "Таңғы ас",
      name: "Төбе таңғы асы",
      price: 2790,
      image:
        "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 3,
      category: "Сорпалар",
      name: "Шорпа",
      price: 2790,
      image:
        "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 4,
      category: "Екінші тағам",
      name: "Самарқанд палауы",
      price: 2290,
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 5,
      category: "Екінші тағам",
      name: "Манты",
      price: 2290,
      image:
        "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 6,
      category: "Пицца",
      name: "Пепперони",
      price: 2890,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 7,
      category: "Салаттар",
      name: "Цезарь",
      price: 2490,
      image:
        "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 8,
      category: "Нан өнімдері",
      name: "Бауырсақ",
      price: 590,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 9,
      category: "Десерттер",
      name: "Чак-чак",
      price: 990,
      image:
        "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 10,
      category: "Сусындар",
      name: "Coca-Cola",
      price: 590,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=1200&auto=format&fit=crop",
    },

  ];

  const categories = [
    "Барлығы",
    "Таңғы ас",
    "Сорпалар",
    "Екінші тағам",
    "Пицца",
    "Салаттар",
    "Нан өнімдері",
    "Десерттер",
    "Сусындар",
  ];

  const [selectedCategory, setSelectedCategory] =
    useState("Барлығы");

  const filteredFoods =
    selectedCategory === "Барлығы"
      ? foods
      : foods.filter(
          (food) => food.category === selectedCategory
        );

  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (food: any) => {
    setCart([...cart, food]);
  };

  const removeFromCart = (index: number) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const cartTotal = cart.reduce(
    (acc, item) => acc + item.price,
    0
  );

  const delivery =
    cartTotal >= 7000
      ? 0
      : cart.length > 0
      ? 1000
      : 0;

  const finalTotal = cartTotal + delivery;

  return (
    <main className="min-h-screen bg-[#f5e6cc] text-black">

      {/* Navbar */}

      <header className="flex items-center justify-between px-8 py-6 border-b border-[#d4b483] sticky top-0 bg-[#f5e6cc] z-50">

        <button
          onClick={() => setPage("home")}
          className="text-4xl font-bold"
        >
          TOBE
        </button>

        <div className="flex items-center gap-6">

          <nav className="hidden md:flex gap-6 text-lg">

            <button onClick={() => setPage("menu")}>
              Меню
            </button>

            <button onClick={() => setPage("checkout")}>
              Заказ беру
            </button>

            <div className="flex items-center gap-4">

  <a
    href="https://www.instagram.com/tobe.kzt/"
    target="_blank"
    className="bg-white px-5 py-2 rounded-full hover:scale-105 transition"
  >
    Біздің Insta
  </a>

  <a
    href="https://wa.me/77750494308"
    target="_blank"
    className="bg-green-500 text-white px-5 py-2 rounded-full hover:scale-105 transition"
  >
    WhatsApp
  </a>

</div>

          </nav>

          <button
            onClick={() => setPage("checkout")}
            className="bg-black text-white px-5 py-2 rounded-full"
          >
            Корзина • {finalTotal}₸
          </button>

        </div>

      </header>

      {/* HOME PAGE */}

      {page === "home" && (

        <section
          className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center text-white text-center px-6"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop')",
          }}
        >

          <div className="bg-black/60 p-10 rounded-3xl">

            <h1 className="text-7xl font-bold mb-6">
              TOBE
            </h1>

            <p className="text-2xl mb-8">
              Қазақы стильдегі ұлттық асхана
            </p>

            <button
              onClick={() => setPage("menu")}
              className="bg-white text-black px-8 py-4 rounded-full text-xl hover:scale-105 transition"
            >
              Меню ашу
            </button>

          </div>

        </section>

      )}

      {/* MENU PAGE */}

      {page === "menu" && (

        <section className="px-8 py-20">

          <h2 className="text-5xl font-bold mb-12 text-center">
            TOBE МЕНЮ
          </h2>

          {/* Categories */}

          <div className="flex gap-4 overflow-x-auto pb-6 mb-12">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full whitespace-nowrap transition ${
                  selectedCategory === category
                    ? "bg-black text-white"
                    : "bg-white"
                }`}
              >
                {category}
              </button>

            ))}

          </div>

          {/* Foods */}

          <div className="grid md:grid-cols-3 gap-8">

            {filteredFoods.map((food) => (

              <div
                key={food.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg"
              >

                <img
                  src={food.image}
                  className="w-full h-64 object-cover"
                />

                <div className="p-6">

                  <h3 className="text-2xl font-bold mb-2">
                    {food.name}
                  </h3>

                  <p className="text-gray-600 mb-4">
                    TOBE ұлттық асханасы
                  </p>

                  <div className="flex items-center justify-between">

                    <span className="text-2xl font-bold">
                      {food.price}₸
                    </span>

                    <button
                      onClick={() => addToCart(food)}
                      className="bg-black text-white px-5 py-2 rounded-full hover:scale-105 transition"
                    >
                      Қосу
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </section>

      )}

      {/* CHECKOUT PAGE */}

      {page === "checkout" && (

        <section className="px-8 py-20">

          <div className="max-w-3xl mx-auto">

            <h2 className="text-5xl font-bold mb-10 text-center">
              Заказ беру
            </h2>

            {/* Cart */}

            <div className="bg-white rounded-3xl p-8 shadow-lg mb-10">

              <h3 className="text-3xl font-bold mb-6">
                Корзина
              </h3>

              {cart.length === 0 ? (

                <p className="text-gray-500">
                  Корзина бос
                </p>

              ) : (

                <div className="space-y-4">

                  {cart.map((item, index) => (

                    <div
                      key={index}
                      className="flex items-center justify-between border-b pb-4"
                    >

                      <div>
                        <h4 className="font-bold">
                          {item.name}
                        </h4>

                        <p className="text-gray-500">
                          {item.price}₸
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          removeFromCart(index)
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-full"
                      >
                        Алып тастау
                      </button>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* Checkout */}

            <div className="bg-black text-white rounded-3xl p-8">

              <div className="space-y-4 mb-8">

                <input
                  type="text"
                  placeholder="Аты-жөні"
                  className="w-full p-4 rounded-2xl text-black"
                />

                <input
                  type="text"
                  placeholder="Телефон номер"
                  className="w-full p-4 rounded-2xl text-black"
                />

                <input
                  type="text"
                  placeholder="Толық адрес"
                  className="w-full p-4 rounded-2xl text-black"
                />

              </div>

              <div className="space-y-3 mb-8 text-lg">

                <div className="flex justify-between">
                  <span>Тауарлар:</span>
                  <span>{cartTotal}₸</span>
                </div>

                <div className="flex justify-between">
                  <span>Доставка:</span>
                  <span>{delivery}₸</span>
                </div>

                <div className="flex justify-between text-2xl font-bold">
                  <span>Жалпы:</span>
                  <span>{finalTotal}₸</span>
                </div>

              </div>

              <a
                href="https://wa.me/77750494308"
                target="_blank"
                className="block text-center bg-white text-black py-4 rounded-2xl text-xl font-bold hover:scale-105 transition"
              >
                Kaspi арқылы төлеу
              </a>

            </div>

          </div>

        </section>

      )}

    </main>
  );
}
import React, { use, useState } from "react";
import States from "./States";
import OrderCard from "./Cards/OrderCard";
import CookingCard from "./Cards/CookingCard";
import ServeCard from "./Cards/ServeCard";
import { toast } from "react-toastify";

const OrderContainer = ({ promise }) => {
  const data = use(promise);

  const [orders, setOrders] = useState(data);

  const [cookingItems, setCookingItems] = useState([]);
  const [readyItems, setReadyItems] = useState([]);
  const handleOrder = (order) => {
    const isExist = cookingItems.find((item) => item.id == order.id);

    if (isExist) {
      toast.error("Order already on processing");
      return;
    }
    toast.info("Order processing");

    const newCookingItems = [...cookingItems, order];
    setCookingItems(newCookingItems);
  };
  const handleCooking = (order) => {
    toast.success("Order completed");
    order.cooked_At = new Date().toLocaleTimeString();
    const newReadyItems = [...readyItems, order];
    setReadyItems(newReadyItems);

    const remaining = cookingItems.filter((item) => item.id !== order.id);
    setCookingItems(remaining);

    const remainingOrders = orders.filter((item) => item.id !== order.id);
    setOrders(remainingOrders);
  };

  return (
    <div>
      <States
        readyItems={readyItems}
        cookingItems={cookingItems}
        orders={orders}
      ></States>

      <section className="w-11/12 mx-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <h2 className="font-bold text-4xl">Current Orders</h2>
          <div className="space-y-5">
            {orders.map((order) => (
              <OrderCard
                handleOrder={handleOrder}
                key={order.id}
                order={order}
              ></OrderCard>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 rounded-2xl space-y-5">
          <h2 className="font-bold text-4xl">Cooking Now</h2>
          <div className="shadow p-10 space-y-5 rounded-2xl">
            {cookingItems.map((order) => (
              <CookingCard
                handleCooking={handleCooking}
                key={order.id}
                order={order}
              ></CookingCard>
            ))}
          </div>
          <h2 className="font-bold text-4xl "> Order Ready</h2>
          <div className="shadow p-10 space-y-5 rounded-2xl">
            {readyItems.map((order) => (
              <ServeCard key={order.id} order={order}></ServeCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderContainer;

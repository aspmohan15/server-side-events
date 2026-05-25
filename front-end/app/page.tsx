"use client";
import { useEffect, useState } from "react";

type PriceUpdate = {
  price: number;
  time: string;
};

export default function Home() {
  const [data, setData] = useState<PriceUpdate[]>([]);

  useEffect(() => {
    const eventSource = new EventSource("http://localhost:5000/events");
    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("received:", data);
      setData((prev) => [...prev, data]);
    };

    eventSource.onerror = (err) => {
      console.log("sse err :", err);
      eventSource.close();
    };
    return () => {
      eventSource.close();
    };
  }, []);
  return (
    <div>
      <h1>SSE examples</h1>
      {data?.map((item, inx) => (
        <div key={inx}>
          price: {item.price} | time: {item.time}
        </div>
      ))}
    </div>
  );
}

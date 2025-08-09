"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Product = {
  id: number;
  title: string;
  price: number;
};

const LIMIT = 10;

const Page = () => {
  const [data, setData] = useState<Product[]>([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounce helper
  const debounce = (fn: Function, delay: number) => {
    let timer: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  const fetchData = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`
      );
      const json = await res.json();
      setData((prev) => [...prev, ...json.products]);
      setSkip((prev) => prev + LIMIT);
      if (json.products.length < LIMIT) setHasMore(false);
    } catch (error) {
      console.error("Error fetching data", error);
    }
    setLoading(false);
  };

  // Scroll handler with debounce
  const handleScroll = useCallback(
    debounce(() => {
      const container = containerRef.current;
      if (!container) return;

      const { scrollTop, clientHeight, scrollHeight } = container;
      if (scrollTop + clientHeight >= scrollHeight - 5) {
        fetchData();
      }
    }, 300),
    [skip, hasMore, loading]
  );

  useEffect(() => {
    fetchData(); // Initial fetch
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div
      ref={containerRef}
      style={{
        height: "200px",
        overflowY: "auto",
        border: "1px solid #ccc",
        padding: "10px",
        margin: "0 auto",
        width: "100%",
        maxWidth: "992px",
      }}
    >
      <table width="100%" cellPadding={4} border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
      {!hasMore && <p style={{ textAlign: "center" }}>No more data</p>}
    </div>
  );
};

export default Page;

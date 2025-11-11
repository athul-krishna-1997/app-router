"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import GotoCartButton from "../GotoCartButton";

export default function ProductCard(props: any) {
  const prod = props.product;
  const router = useRouter();
  const [hover, setHover] = useState(false);

  const selectProd = () => console.log("Selected:", prod);

  return (
     <div
      className="card border-0 shadow-sm p-3 mb-4 mt-4 text-center"
      style={{
        width: "18rem",
        borderRadius: "16px",
        transition: "all 0.3s ease",
        transform: hover ? "scale(1.03)" : "scale(1)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
   
      <Link href={`/products/${prod.id}`} className="text-decoration-none text-dark">
        <div>
          <img
            className="card-img-top rounded-3"
            src={prod.image}
            alt={prod.title}
            style={{
              height: "220px",
              objectFit: "contain",
              padding: "10px",
              backgroundColor: "#f8f9fa",
              borderRadius: "12px",
            }}
          />
        </div>
      </Link>

    
      <div className="card-body">
        <h6 className="card-title fw-semibold" style={{ minHeight: "45px" }}>
          {prod.title.length > 45 ? prod.title.slice(0, 45) + "..." : prod.title}
        </h6>
        <p className="text-danger fw-bold mb-3">₹ {prod.price}</p>

      
        <div className="d-grid gap-2">
          <button
            className="btn btn-primary"
            onClick={() => router.push(`/products/${prod.id}`)}
          >
            View Details
          </button>

          <button
            className="btn btn-outline-warning"
            onClick={() => router.push("/products?title=" + prod.title)}
          >
            Same Page Navigation
          </button>

          <GotoCartButton />
        </div>
      </div>
    </div>
  );
}

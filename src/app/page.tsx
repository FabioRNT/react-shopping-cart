"use client";

import ProductList from "@/components/ProductList";
import { useState } from "react";

export default function HomePage() {
    const [search, setSearch] = useState("");
    return (
        <>
            <div className="py-8">
                <ProductList search={search} />
            </div>
        </>
    );
}

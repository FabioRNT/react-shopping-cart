"use client";

import React, { useState } from "react";
import Header from "../components/Header";
import ProductList from "../components/ProductList";

export default function HomePage() {
    const [search, setSearch] = useState("");

    return (
        <>
            <Header onSearch={setSearch} />
            <div className="py-8">
                <ProductList search={search} />
            </div>
        </>
    );
}

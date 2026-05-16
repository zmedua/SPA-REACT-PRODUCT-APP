import { render, screen } from "@testing-library/react";

import ProductCard from "../components/ProductCard";
import { describe, expect, test } from "vitest";
import { ProductProvider } from "../context/ProductContext";

describe("ProductCard", () => {
    test("renders product information", () => {
        const exampleProduct = {
            id: 1,
            name: "Vanilla Cream",
            description: "Soft Roast",
            price: 15
        };
        render(<ProductProvider>
            <ProductCard
                product={exampleProduct}
                />
        </ProductProvider>);

        expect(
            screen.getByText("Vanilla Cream")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Soft Roast")
        ).toBeInTheDocument();

        expect(
            screen.getByText("$15")
        ).toBeInTheDocument();
    });
});
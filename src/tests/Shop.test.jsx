import {
    render,
    screen
}from "@testing-library/react";

import Shop from "../pages/Shop";
import { expect, test } from "vitest";
import { ProductProvider } from "../context/ProductContext";

test("renders search input", async () => {
    render(<ProductProvider>
        <Shop />
    </ProductProvider>);

    expect(
        await screen.findByPlaceholderText(
            /search/i
        )
    ).toBeInTheDocument();
});
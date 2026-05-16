import {
    render,
    screen
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import Admin from "../pages/Admin";

import { ProductProvider }
from "../context/ProductContext";
import { expect, test } from "vitest";

test("updates input field", async () => {
    render(
        <ProductProvider>
            <Admin />
        </ProductProvider>
    );

const input =
screen.getByLabelText(
    /coffee name/i
);

await userEvent.type(
    input,
    "Espresso"
)

expect(input).toHaveValue(
    "Espresso"
);
});
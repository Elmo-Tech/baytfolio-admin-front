import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PromotionsPricingCard } from "./promotions-pricing-card";

const roomPriceLabel = "سعر ترويج الغرفة / اليوم";
const saveButtonName = /حفظ الأسعار/;

describe("PromotionsPricingCard", () => {
  it("submits the configured prices without validation errors", async () => {
    render(<PromotionsPricingCard />);

    const input = screen.getByLabelText(roomPriceLabel) as HTMLInputElement;

    expect(input.value).toBe("200");

    fireEvent.click(screen.getByRole("button", { name: saveButtonName }));

    await waitFor(() => {
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  it("shows an error when a price is empty", async () => {
    render(<PromotionsPricingCard />);

    fireEvent.change(screen.getByLabelText(roomPriceLabel), {
      target: { value: "" },
    });
    fireEvent.click(screen.getByRole("button", { name: saveButtonName }));

    expect(await screen.findByText("يرجى إدخال السعر.")).toBeInTheDocument();
  });

  it("rejects a zero price", async () => {
    render(<PromotionsPricingCard />);

    fireEvent.change(screen.getByLabelText(roomPriceLabel), {
      target: { value: "0" },
    });
    fireEvent.click(screen.getByRole("button", { name: saveButtonName }));

    expect(
      await screen.findByText("السعر يجب أن يكون 1 على الأقل."),
    ).toBeInTheDocument();
  });
});

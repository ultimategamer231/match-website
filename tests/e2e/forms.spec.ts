import { expect, test, type Page } from "@playwright/test";

/** Pretend the form has been open for a minute, as a person would (spam timing check). */
async function actLikeAPerson(page: Page) {
  await page.clock.fastForward(60_000);
}

test.beforeEach(async ({ page }) => {
  await page.clock.install();
});

async function fillContact(page: Page, overrides: Record<string, string> = {}) {
  const v = { name: "Test Person", email: "test@example.com", subject: "A question", message: "Hello MATCH, this is a test message.", ...overrides };
  await page.getByLabel("Full Name").fill(v.name);
  await page.getByLabel("Email Address").fill(v.email);
  await page.getByLabel("Subject").fill(v.subject);
  await page.getByLabel("Message", { exact: true }).fill(v.message);
}

test.describe("contact form", () => {
  test("says clearly that this preview does not deliver messages", async ({ page }) => {
    await page.goto("/contact-us");
    await expect(page.getByText("Messages are checked but not delivered to MATCH yet.")).toBeVisible();
    await expect(page.getByText(/Please do not include a child's name, health information or personal story/)).toBeVisible();
  });

  test("empty form: shows a summary and an error beside each required field", async ({ page }) => {
    await page.goto("/contact-us");
    await page.getByRole("button", { name: "Send message" }).click();
    const summary = page.getByRole("alert", { name: "There is a problem" });
    await expect(summary).toBeFocused();
    await expect(summary).toContainText("There is a problem");
    for (const msg of ["Enter your full name.", "Enter your email address.", "Enter a subject.", "Enter your message.", "Tick the box to confirm you have read the privacy notice."]) {
      await expect(summary.getByRole("link", { name: msg })).toBeVisible();
    }
    await expect(page.getByLabel("Full Name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("Phone Number (optional)")).not.toHaveAttribute("aria-invalid", "true");
    // The summary links move focus to the field.
    await summary.getByRole("link", { name: "Enter a subject." }).click();
    await expect(page.getByLabel("Subject")).toBeFocused();
  });

  test("wrong input: rejects a bad email and phone and keeps what was typed", async ({ page }) => {
    await page.goto("/contact-us");
    await fillContact(page, { email: "not-an-email" });
    await page.getByLabel("Phone Number (optional)").fill("call me");
    await page.getByLabel("I have read the privacy notice.").check();
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Enter an email address in the format name@example.com.").first()).toBeVisible();
    await expect(page.getByText(/Enter a phone number using digits/).first()).toBeVisible();
    await expect(page.getByLabel("Subject")).toHaveValue("A question");
  });

  test("correct input: is accepted and the thank-you says it was not delivered", async ({ page }) => {
    await page.goto("/contact-us");
    await fillContact(page);
    await page.getByLabel("I have read the privacy notice.").check();
    await actLikeAPerson(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("heading", { name: "Thank you" })).toBeVisible();
    await expect(page.getByText(/has not been sent to MATCH/)).toBeVisible();
    await page.getByRole("button", { name: "Send another" }).click();
    await expect(page.getByLabel("Full Name")).toHaveValue("");
  });

  test("a device clock that is far ahead doesn't block sending", async ({ page }) => {
    await page.clock.setSystemTime(new Date(Date.now() + 3 * 60 * 60 * 1000));
    await page.goto("/contact-us");
    await fillContact(page);
    await page.getByLabel("I have read the privacy notice.").check();
    await actLikeAPerson(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("heading", { name: "Thank you" })).toBeVisible();
  });

  test("a form sent within seconds of opening is held back with a friendly message", async ({ page }) => {
    await page.goto("/contact-us");
    await fillContact(page);
    await page.getByLabel("I have read the privacy notice.").check();
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("alert", { name: "There is a problem" })).toContainText("That was very quick");
    // A second attempt is still timed (the field is refilled on every send), and passes once time has gone by.
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("alert", { name: "There is a problem" })).toContainText("That was very quick");
    await actLikeAPerson(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("heading", { name: "Thank you" })).toBeVisible();
  });

  test("a filled spam trap is discarded without telling the bot", async ({ page }) => {
    await page.goto("/contact-us");
    await fillContact(page);
    await page.getByLabel("I have read the privacy notice.").check();
    await actLikeAPerson(page);
    await page.evaluate(() => {
      document.querySelector<HTMLInputElement>('input[name="website"]')!.value = "http://spam.example";
    });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("heading", { name: "Thank you" })).toBeVisible();
  });

  test("after a reply from the server, the tick box stays ticked", async ({ page }) => {
    await page.goto("/contact-us");
    await fillContact(page);
    await page.getByLabel("I have read the privacy notice.").check();
    await page.getByRole("button", { name: "Send message" }).click(); // too fast: server says try again
    await expect(page.getByRole("alert", { name: "There is a problem" })).toContainText("That was very quick");
    await expect(page.getByLabel("I have read the privacy notice.")).toBeChecked();
  });

  test("sending failure: says so and keeps the message", async ({ page }) => {
    await page.goto("http://localhost:3201/contact-us");
    await fillContact(page);
    await page.getByLabel("I have read the privacy notice.").check();
    await actLikeAPerson(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("alert", { name: "There is a problem" })).toContainText("could not be sent");
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue("Hello MATCH, this is a test message.");
    await expect(page.getByRole("heading", { name: "Thank you" })).toHaveCount(0);
  });
});

test.describe("contact form without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the server still checks the form and shows errors", async ({ page }) => {
    await page.goto("/contact-us");
    await page.getByLabel("Full Name").fill("No Script");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Enter your email address.").first()).toBeVisible();
    await expect(page.getByLabel("Full Name")).toHaveValue("No Script");
  });

  test("a correct form is accepted", async ({ page }) => {
    await page.goto("/contact-us");
    await fillContact(page);
    await page.getByLabel("I have read the privacy notice.").check();
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("heading", { name: "Thank you" })).toBeVisible();
  });
});

test.describe("volunteer and partner forms", () => {
  test("volunteer: Phone is required and an area must be chosen", async ({ page }) => {
    await page.goto("/get-involved");
    const form = page.locator("form", { has: page.getByRole("heading", { name: "Volunteer form" }) });
    await form.getByRole("button", { name: "Send volunteer form" }).click();
    await expect(form.getByRole("alert", { name: "There is a problem" })).toContainText("Enter your phone number.");
    await expect(form.getByRole("alert", { name: "There is a problem" })).toContainText("Choose an area of interest.");
  });

  test("volunteer: a correct form is accepted", async ({ page }) => {
    await page.goto("/get-involved");
    const form = page.locator("form", { has: page.getByRole("heading", { name: "Volunteer form" }) });
    await form.getByLabel("Full Name").fill("Vol Unteer");
    await form.getByLabel("Email", { exact: true }).fill("vol@example.com");
    await form.getByLabel("Phone", { exact: true }).fill("+231 77 000 0000");
    await form.getByLabel("Area of interest").selectOption("Education Awareness & Sensitization");
    await form.getByLabel("Short message").fill("I would like to help.");
    await form.getByLabel(/I agree that MATCH may contact me about volunteering/).check();
    await actLikeAPerson(page);
    await form.getByRole("button", { name: "Send volunteer form" }).click();
    await expect(page.getByRole("heading", { name: "Thank you" })).toBeVisible();
  });

  test("partner: a correct inquiry is accepted", async ({ page }) => {
    await page.goto("/get-involved#partner");
    const form = page.locator("form", { has: page.getByRole("heading", { name: "Partner inquiry" }) });
    await form.getByLabel("Organization name").fill("Example NGO");
    await form.getByLabel("Contact person's name").fill("Pat Partner");
    await form.getByLabel("Work email").fill("pat@example.org");
    await form.getByLabel("Organization type").selectOption("NGO");
    await form.getByLabel("Area of potential collaboration").selectOption("More than one area");
    await form.getByLabel("Message", { exact: true }).fill("We would like to talk.");
    await form.getByLabel(/I agree that MATCH may contact me about this inquiry/).check();
    await actLikeAPerson(page);
    await form.getByRole("button", { name: "Send partner inquiry" }).click();
    await expect(page.getByRole("heading", { name: "Thank you" })).toBeVisible();
  });

  test("no form asks for children's details or money", async ({ page }) => {
    for (const path of ["/get-involved", "/contact-us"]) {
      await page.goto(path);
      const labels = (await page.locator("form label").allTextContents()).join(" | ").toLowerCase();
      expect(labels).not.toMatch(/child|health|diagnos|case|home address|card number|bank|mobile money|donat/);
    }
  });
});

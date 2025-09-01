import os
from playwright.sync_api import sync_playwright, Page, expect

def test_calendar_loads(page: Page):
    """
    This test verifies that the calendar page loads correctly.
    """
    # 1. Arrange: Go to the calendar page.
    # We use os.path.abspath to get the full path to the file.
    file_path = os.path.abspath("index.html")
    page.goto(f"file://{file_path}")

    # 2. Assert: Confirm the page has loaded.
    # We expect the page title to be "Advanced Student Calendar".
    expect(page).to_have_title("Advanced Student Calendar")

    # 3. Assert: Confirm the month name is displayed.
    expect(page.locator("#month-name")).not_to_be_empty()

    # 4. Assert: Confirm the year is displayed.
    expect(page.locator("#year")).not_to_be_empty()

    # 5. Assert: Confirm the days are displayed.
    expect(page.locator(".days")).not_to_be_empty()

    # 6. Screenshot: Capture the final result for visual verification.
    page.screenshot(path="jules-scratch/verification/verification.png")

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    test_calendar_loads(page)
    browser.close()

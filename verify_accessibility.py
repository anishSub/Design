from playwright.sync_api import sync_playwright

def verify_accessibility(page):
    page.goto("http://localhost:3000/")
    page.wait_for_load_state("networkidle")

    # Take screenshot of the header
    page.screenshot(path="/home/jules/verification/header_verification.png")

    # Scroll to the bottom to capture the footer
    page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    page.wait_for_timeout(1000)
    page.screenshot(path="/home/jules/verification/footer_verification.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify_accessibility(page)
            print("Verification screenshots saved.")
        except Exception as e:
            print(f"Error during verification: {e}")
        finally:
            browser.close()

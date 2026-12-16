import os
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME"))
    for width in [1440, 390, 320]:
        p = browser.new_page(viewport={"width":width,"height":900}, reduced_motion="reduce")
        p.set_default_timeout(5000)
        errors = []
        p.on("pageerror", lambda error: errors.append(str(error)))
        p.goto("http://127.0.0.1:" + os.getenv("PORT","8270"),wait_until="networkidle")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if os.getenv("CAPTURE") and width!=320:
            p.screenshot(path=f"template/previews/showroom-{width}.png",full_page=True)
        p.get_by_label("Next",exact=True).click()
        expect(p.locator("h1")).to_have_text("720S")
        p.get_by_label("Previous",exact=True).click()
        heart=p.get_by_label("Favorite",exact=True)
        heart.click()
        p.reload()
        expect(heart).to_have_attribute("aria-pressed","true")
        p.get_by_label("Cobalt",exact=True).click()
        p.get_by_text("Forged wheels",exact=False).click()
        p.get_by_text("Cognac leather",exact=False).click()
        expect(p.locator("output")).to_have_text("$261,200")
        p.locator("#build .red").click()
        p.fill("[aria-label=Name]","Alex")
        p.fill("[aria-label=Email]","alex@example.com")
        p.fill("[aria-label=Date]","2099-05-18")
        p.locator("form button").click()
        expect(p.locator("dialog [role=status]")).to_be_visible()
        assert not errors,errors
        print(width,"passed")
        p.close()
    browser.close()

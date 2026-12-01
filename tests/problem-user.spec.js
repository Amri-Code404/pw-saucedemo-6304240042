import { test, expect, PASSWORD } from "./fixtures.js";

const users = ["standard_user", "problem_user"];

test.describe("Pengujian problem_user", () => {
  // Pengujian sorting harga dari termurah
  for (const username of users) {
    test(`${username} - sorting harga termurah`, async ({
      page,
      loginPage,
      inventoryPage,
    }) => {
      await loginPage.goto();
      await loginPage.login(username, PASSWORD);

      await inventoryPage.sortBy("lohi");

      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace("$", "")));
      const urut = [...harga].sort((a, b) => a - b);

      expect(harga).toEqual(urut);
    });
  }

  // Pengujian checkout sampai halaman Overview
  for (const username of users) {
    test(`${username} - checkout sampai Overview`, async ({
      page,
      loginPage,
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      await loginPage.goto();
      await loginPage.login(username, PASSWORD);

      await inventoryPage.sortBy("lohi");

      await inventoryPage.addToCart("Sauce Labs Backpack");
      await inventoryPage.openCart();

      await cartPage.checkout();

      await checkoutPage.fillInformation({
        firstName: "Budi",
        lastName: "Santoso",
        postalCode: "28711",
      });

      console.log("First Name:", await checkoutPage.firstName.inputValue());
      console.log("Last Name:", await checkoutPage.lastName.inputValue());
      console.log("Postal Code:", await checkoutPage.postalCode.inputValue());

      await expect(page).toHaveURL(/checkout-step-two\.html/);
    });
  }
});

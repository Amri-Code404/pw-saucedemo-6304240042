import { test, expect, PASSWORD } from "./fixtures.js";

const users = ["standard_user", "problem_user"];

test.describe("Pengujian problem_user", () => {
  // Pengujian sorting harga dari termurah
  for (const username of users) {
    test(`${username} - sorting harga termurah`, async ({
      loginPage,
      inventoryPage,
    }) => {
      test.fail(
        username === "problem_user",
        "problem_user tidak mengurutkan harga dengan benar",
      );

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
      test.fail(
        username === "problem_user",
        "problem_user mengalami masalah pengisian Last Name",
      );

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

      await expect(page).toHaveURL(/checkout-step-two\.html/);
    });
  }
});

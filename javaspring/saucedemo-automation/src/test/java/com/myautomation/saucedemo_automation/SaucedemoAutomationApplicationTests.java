package com.myautomation.saucedemo_automation;

import com.myautomation.saucedemo_automation.pages.CheckoutPage;
import com.myautomation.saucedemo_automation.pages.InventoryPage;
import com.myautomation.saucedemo_automation.pages.LoginPage;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest
@TestPropertySource("classpath:application.properties")
class SaucedemoAutomationApplicationTests {

    private WebDriver driver;
    private WebDriverWait wait;

    private LoginPage loginPage;
    private InventoryPage inventoryPage;
    private CheckoutPage checkoutPage;

    @Value("${saucedemo.username}")
    private String username;

    @Value("${saucedemo.password}")
    private String password;

    @BeforeEach
    void setUp() {
        WebDriverManager.chromedriver().setup();

        // --- Start browser in Incognito mode to ensure a clean state ---
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--incognito");
        // ----------------------------------------------------------------

        driver = new ChromeDriver(options); // Pass the options to the driver
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        loginPage = new LoginPage(driver, wait);
        inventoryPage = new InventoryPage(driver, wait);
        checkoutPage = new CheckoutPage(driver, wait);
    }

    @AfterEach
    void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }

    @Test
    void testEndToEnd() {
        driver.get("https://www.saucedemo.com/");

        loginPage.login(username, password);

        inventoryPage.addBackpackToCart();
        inventoryPage.goToCart();

        checkoutPage.proceedToCheckout();
        checkoutPage.fillShippingDetails("John", "Doe", "12345");
        checkoutPage.continueCheckout();
        checkoutPage.finishCheckout();

        assertEquals("Thank you for your order!", checkoutPage.getConfirmationMessage());
    }
}

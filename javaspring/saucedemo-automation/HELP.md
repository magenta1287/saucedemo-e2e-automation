# Sauce Demo E2E Automation Project: Setup Guide

This document provides a complete, step-by-step guide to setting up and running this test automation project from scratch.

---

## How This Project Was Created (Using Spring Initializr)

This project was bootstrapped using the [Spring Initializr](https://start.spring.io/), a web-based tool to generate a skeleton Spring Boot project. Here are the steps to create a similar project:

1.  **Navigate to [start.spring.io](https://start.spring.io/)**.

2.  **Set the Project Metadata:**
    - **Project:** Maven
    - **Language:** Java
    - **Spring Boot:** Select a recent stable version (e.g., 3.3.0).
    - **Group:** `com.myautomation`
    - **Artifact:** `saucedemo-automation`
    - **Packaging:** Jar
    - **Java:** 17

3.  **Add Initial Dependencies:**
    In the "Dependencies" section, click "Add Dependencies" and add the following:
    - **Spring Web:** Provides basic web capabilities.
    - **Spring Boot DevTools:** Allows for automatic restarts during development.

4.  **Generate and Download:**
    Click the **"GENERATE"** button. This will download a `.zip` file containing the project structure.

5.  **Add Automation Dependencies Manually:**
    After unzipping the project, open the `pom.xml` file and manually add the dependencies for Selenium and WebDriverManager, as shown in the setup steps below.

---

## 1. Prerequisites: Installing the Necessary Tools

Before you begin, you need to install the following software.

### 1.1. Java Development Kit (JDK)

This project requires Java. We recommend using OpenJDK 17.

- **To check if you have Java:**
  Open your terminal or command prompt and run:
  ```sh
  java -version
  ```
- **To install Java (if needed):**
  - **macOS (using Homebrew):**
    ```sh
    brew install openjdk@17
    ```
  - **Windows (using Chocolatey or Scoop):**
    ```sh
    choco install openjdk17
    ```
    or
    ```sh
    scoop install openjdk17
    ```
  - **Manual Install:** Download from the official [OpenJDK website](https://jdk.java.net/17/).

### 1.2. Apache Maven

Maven is a build automation tool used to manage project dependencies and build the software.

- **To check if you have Maven:**
  ```sh
  mvn -version
  ```
- **To install Maven (if needed):**
  - **macOS (using Homebrew):**
    ```sh
    brew install maven
    ```
  - **Windows (using Chocolatey):**
    ```sh
    choco install maven
    ```
  - **Manual Install:** Follow the instructions on the [Maven website](https://maven.apache.org/install.html).

### 1.3. Git

Git is the version control system used to manage the source code.

- **To check if you have Git:**
  ```sh
  git --version
  ```
- **To install Git (if needed):**
  Download and install it from the [official Git website](https://git-scm.com/downloads).

### 1.4. An Integrated Development Environment (IDE)

An IDE makes it much easier to work with the code. We recommend:
- [IntelliJ IDEA Community Edition](https://www.jetbrains.com/idea/download/)
- [Visual Studio Code with the Java Extension Pack](https://code.visualstudio.com/docs/java/java-tutorial)

## 2. Project Setup and Configuration

### 2.1. Get the Code from GitHub

Clone the repository to your local machine using Git.

```sh
git clone <YOUR_REPOSITORY_URL>
cd saucedemo-automation
```

### 2.2. Configure Test Credentials

For security, the username and password for the test are stored in a separate properties file that is not committed to version control.

1.  **Navigate to the resources directory:**
    ```sh
    cd src/test/resources
    ```

2.  **Create the properties file:**
    Create a new file named `application.properties`.

3.  **Add the credentials:**
    Open the file and add the following lines:
    ```properties
    saucedemo.username=standard_user
    saucedemo.password=secret_sauce
    ```

## 3. Building and Running the Test

### 3.1. Build the Project with Maven

Open a terminal in the root directory of the project (`saucedemo-automation`) and run the following Maven command. This will download all the necessary dependencies and compile the code.

```sh
mvn clean install
```

### 3.2. Run the Test

There are two primary ways to run the test:

- **From Your IDE (Recommended):**
  1.  Open the project folder in IntelliJ or VS Code.
  2.  Navigate to `src/test/java/com/myautomation/saucedemo_automation/SaucedemoAutomationApplicationTests.java`.
  3.  Right-click on the `testEndToEnd` method and select **"Run 'testEndToEnd()'"**. The IDE will execute the test, and you will see a browser window open and perform the test steps.

- **From the Command Line:**
  You can also run the test directly with Maven from the project's root directory.
  ```sh
  mvn test
  ```

## 4. Pushing Changes to Git

If you make changes to the project, here is how you can commit and push them to your GitHub repository.

1.  **Stage your changes:**
    ```sh
    git add .
    ```

2.  **Commit your changes with a message:**
    ```sh
    git commit -m "feat: Describe the change you made"
    ```

3.  **Push the changes to GitHub:**
    ```sh
    git push origin main
    ```

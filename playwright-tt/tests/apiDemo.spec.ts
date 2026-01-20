import { test, expect } from '@playwright/test';

test.describe('API Automation Demo @api', () => {
  // Using jsonplaceholder.typicode.com as a stable dummy API to demonstrate API testing
  // Documentation: https://jsonplaceholder.typicode.com/users
  const baseURL = 'https://jsonplaceholder.typicode.com';

  test('GET - Fetch list of users', async ({ request }) => {
    let response: any;
    let responseBody: any;
    await test.step('Send GET request to fetch users', async () => {
      response = await request.get(`${baseURL}/users`);
      responseBody = await response.json();
    });

    await test.step('Verify response status code', async () => {
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
    });

    await test.step('Verify response body structure and content', async () => {
      expect(Array.isArray(responseBody)).toBeTruthy();
      expect(responseBody.length).toBeGreaterThan(0);
      expect(responseBody[0]).toEqual(expect.objectContaining({
        id: expect.any(Number),
        name: expect.any(String),
        username: expect.any(String),
        email: expect.any(String),
        address: expect.objectContaining({
          street: expect.any(String),
          suite: expect.any(String),
          city: expect.any(String),
          zipcode: expect.any(String),
          geo: expect.objectContaining({
            lat: expect.any(String),
            lng: expect.any(String)
          })
        })
      }));
    });
  });

  test('POST - Create a new user', async ({ request }) => {
    let response: any;
    let responseBody: any;
    await test.step('Send POST request to create a new user', async () => {
      response = await request.post(`${baseURL}/users`, {
        data: {
          name: 'Test',
          username: 'Test_qa',
          email: 'Test@test.com'
        },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      });
      responseBody = await response.json();
    });

    await test.step('Verify response status and body', async () => {
      expect(response.status()).toBe(201);
      expect(responseBody.name).toBe('Test');
      expect(responseBody.username).toBe('Test_qa');
      expect(responseBody.id).toBeDefined();
    });
  });

  test('PUT - Update user details', async ({ request }) => {
    let response: any;
    let responseBody: any;
    await test.step('Send PUT request to update user details', async () => {
      response = await request.put(`${baseURL}/users/1`, {
        data: {
          id: 1,
          name: 'Tester Test',
          username: 'tester_updated',
          email: 'test@test.com'
        },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      });
      responseBody = await response.json();
    });

    await test.step('Verify response status and updated data', async () => {
      expect(response.status()).toBe(200);
      expect(responseBody.name).toBe('Tester Test');
      expect(responseBody.username).toBe('tester_updated');
    });
  });

  test('DELETE - Remove a user', async ({ request }) => {
    const response = await request.delete(`${baseURL}/users/1`);
    // JSONPlaceholder returns 200 OK for delete, not 204
    expect(response.status()).toBe(200);
  });
});
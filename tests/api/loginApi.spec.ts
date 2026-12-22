import { test, expect } from '@playwright/test'
import user from '../../src/data/user.json';

for (const u of user) {
    test(`Verify login api for ${u.role}`, async ({ request }) => {
        const responseData = await request.post("http://64.227.160.186:9000/v1/login", {
            data: {
                username: u.username,
                password: "password"
            },
            headers: {
                'content-type': 'application/json'
            }
        })

        const repsonseJson = await responseData.json();
        expect(responseData.status()).toBe(200);
        expect(repsonseJson.data.token).toBeTruthy();

    })
}
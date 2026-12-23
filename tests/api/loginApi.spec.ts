import { test, expect } from '@playwright/test'
import user from '../../src/data/user.json';
import { validateJsonSchema } from '../../src/utils/validateJsonSchema';
import loginResponseSchema from '../../src/schema/login-response-schema.json'

for (const u of user) {
    test(`Verify login api for ${u.role}`, async ({ request }) => {
        const responseData = await request.post("v1/login", {
            data: {
                username: u.username,
                password: "password"
            },
            headers: {
                'content-type': 'application/json'
            }
        })

        const repsonseJson = await responseData.json();
        console.log(repsonseJson);
        expect(responseData.status()).toBe(200);
        expect(repsonseJson.data.token).toBeTruthy();
        const result = validateJsonSchema(repsonseJson, loginResponseSchema)
        console.log(result)
        expect(result.result,result.errors).toBe(true);

    })
}
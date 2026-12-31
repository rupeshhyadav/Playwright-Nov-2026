import { test, expect } from '@playwright/test'
import userDetailsSchema from '../../src/schema/userDetails-schema.json'
import { validateJsonSchema } from '../../src/utils/validateJsonSchema'
import {attachTestInfo} from '../../src/utils/testInfo_util'

test('Verify user details is working for FD', async ({ request }) => {
    //to get the FD token first call login api
    const loginResponse = await request.post('v1/login', {
        data: {
            username: 'iamfd',
            password: 'password'
        },
        headers: {
            'content-type': 'application/json'
        }

    })
    const loginResponseJson = await loginResponse.json();
    const tokendata = loginResponseJson.data.token;
    const userDetails = await request.get('v1/userdetails',
        {
            headers:
                { 'Authorization': tokendata }
        });
    const userDetailsJson = await userDetails.json();
    expect(userDetails.status()).toBe(200);
    expect(userDetailsJson.message).toEqual('Success');
    expect(userDetailsJson).toHaveProperty('message', 'Success');
    const schemaData = validateJsonSchema(userDetailsJson, userDetailsSchema);
    expect(schemaData.result).toBe(true);

     const apiInfoData = {
                requestURl:userDetails.url(), 
                body : JSON.stringify(userDetails,null,2)
            }
    
            await attachTestInfo('Login test api info',apiInfoData)
})
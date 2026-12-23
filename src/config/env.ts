import { error } from "node:console";

type envInfo = 'qa' | 'uat'
const environments = {
    qa: {
        apiBaseUrl: "http://64.227.160.186:9000/",
        uiBaseUrl: "http://phoenix.techwithjatin.com/sign-in"

    },
    uat: {
        apiBaseUrl: "http://64.227.160.186:9000/",
        uiBaseUrl: "http://phoenix.techwithjatin.com/sign-in"

    }
}

const envName = (process.env.ENV ?? 'qa') as envInfo
console.log(environments[envName]);
if(environments[envName]== undefined){
    throw new Error('Please select correct env');
}
export const ENV = environments[envName]
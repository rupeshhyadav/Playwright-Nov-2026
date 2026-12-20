import {test,expect} from 'playwright/test';
import { getJsonData } from '../src/utils/readjson';
const users= getJsonData('src/data/user.json')

for( const u of users){
test(`Verify ${u.role} page title`,{tag:'@smoke'},async({page})=>{
    await page.goto('http://phoenix.techwithjatin.com/sign-in');
    await page.getByRole('textbox',{name:"username"}).clear();
    await page.getByRole('textbox',{name:"username"}).fill(u.username);
    await page.getByRole('textbox',{name:"Password"}).fill('password');
    await page.getByRole('button',{name:'Sign in'}).click();
    await expect(page).toHaveURL(new RegExp(u.url));
});
}
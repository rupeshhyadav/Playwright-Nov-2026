// Fixtures - Browser, Context, Page
// Before Hooks, After Hooks
// Before Hooks - beforeAll, beforeEach ( used for fixuters and setup)
// After Hooks - afterEach, afterAll ( used for clear set-up, closing the fixture)
// Browser fixture remains open and it is not closed


// Locators in Playwright - 
/*
 1. getByRole
 2. getByLabel
 3. getByPlaceholder
 4. getByText
 4. getByAltText
 5. getByTitle
 6. getByTestId
 7. CSS
 8. xpath
*/

/* how to run on multiple envs
  1. make base url configurable
  2. use config file env.ts for fetching all env properties and 
      export that data and use it in playwright config
*/

/* how to validate json schema
  1. install ajv library
  2. it gives a validate checker function - pass your schema(generate schema from online generator) and response body to that function
  3. It returns a boolean true or false ( returns error also)
  4. write a new file in util folder as validateJsonSchema.ts and call it from your test
  */
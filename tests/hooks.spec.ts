import { test } from "@playwright/test";

test.beforeAll('running before all',()=>
    console.log("this is just run once before all the test methods")
);
test.beforeEach('the is the before each',()=>{
   console.log('excuting the beforeEach');
});
test('this a test 1',()=>{
console.log("this is the first test");
})
test('this a test 2',()=>{
console.log("this is the second test");
})
//test.afterEach()

test.afterAll('running before all',()=>
    console.log("this is just run once after all the test methods")
);
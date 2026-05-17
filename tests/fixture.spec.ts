import { test } from "../fixtures/CustomFixture.js";

test("this is test 1 using fixture", ({ fixture1, workerFixture1 }) => {
    console.log(fixture1)
    console.log(workerFixture1)
});
test("this is test 2 using fixture", ({ fixture1 }) => {
    console.log(fixture1)
});
test("", ({ dependentOnFixture1 }) => { 
    console.log(dependentOnFixture1);
});
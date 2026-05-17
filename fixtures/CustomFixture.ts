import { test as baseTest } from "@playwright/test";

type MyFixtures = {
    fixture1: any;
    dependentOnFixture1: any;
}
type MyworkerFixture = {
    workerFixture1: any;
}

export const test =  baseTest.extend<MyFixtures, MyworkerFixture>({
    
    fixture1: async ({ }, use) => {
        let fixture1 = "this is fixture1";
        
        console.log("before part of fixture1");//this maybe thought of like before the beforetest
        
        await use(fixture1);//this maybe of be thought of like executed before each test
        
        console.log("after part of fixture");//this maybe of be thought of like executed after each test
    },
    workerFixture1: [async ({ }, use) => {
        let workerFixture1 = "this is worker fixture1";
        console.log("before part of worker fixture1");
        await use(workerFixture1);
        console.log("after part of worker fixture");
    }, { scope: "worker" }],
    dependentOnFixture1: async ({ fixture1 }, use) => {
        let someresult = "this is result from dependent fixture";
        console.log("this is before part of dependent fixture1");
        console.log(`Accessing parent data ${fixture1}`);
        await use(someresult);
        console.log("this is after part of dependent fixture1");
    }
});

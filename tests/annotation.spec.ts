import { test } from "@playwright/test";
//Test annotations
 const n = 5;
// test.skip(n>5,'skip this test') // this will skip all the test beyond this line

test.describe('Testing annotations',()=>{
test('test 1', ()=>{
console.log('this is test 1')
});
 test('test 2', ()=>{
console.log('this is test 2')
});
test('test 3', ()=>{
console.log('this is test 3')
});
test('test 4', ()=>{
console.log('this is test 4')
});
});

//test.only and test.desc.only
// test.describe.only('Testing annotations',()=>{
// test('test only 1', ()=>{
// console.log('this is test 1 only')
// });
//  test('test only 2', ()=>{
// console.log('this is test 2 only')
// });
// test('test only 3', ()=>{
// console.log('this is test 3 only')
// });
// test('test onyl 4', ()=>{
// console.log('this is test 4 only')
// });
// });

// test.only('test only 1', ()=>{
// console.log('this is test only only')
// });

//test.skips() //skips the test and disables the skips
test.skip('test skip 1', ()=>{
console.log('this is test skip')
});
//skip a group
test.describe('Testing annotations',()=>{
test.skip();
test('test 1 skip', ()=>{
console.log('this is test 1')
});
 test('test 2 skip', ()=>{
console.log('this is test 2')
});
test('test 3 skip', ()=>{
console.log('this is test 3')
});
test('test 4 skip', ()=>{
console.log('this is test 4')
});
});

//skip based on condition
test('test skip conditionally', ()=>{
    test.skip(n>5,'skip this test')
console.log(`this is test skip based on value of ${n}`);
});
let browserCurrentName : string;
//skip based on conditional callback() for describe block
test.describe('Testing annotations',()=>{
test.skip(({browserName})=>{
browserCurrentName = browserName;
return browserName == 'chromium'
});
test(`test describtion 1 skip ${browserCurrentName}`, ()=>{
console.log(`this is skipped test 1 based on browser ${browserCurrentName}`)
});
 test(`test describtion 2 skip ${browserCurrentName}`, ()=>{
console.log(`this is skipped test 2 based on browser ${browserCurrentName}`)
});
test(`test describtion 3 skip ${browserCurrentName}`, ()=>{
console.log(`this is skipped test 3 based on browser ${browserCurrentName}`)
});
test(`test describtion 4 skip ${browserCurrentName}`, ()=>{
console.log(`this is skipped test 4 based on browser ${browserCurrentName}`)
});
});

//test.fixme()

//beyond this all test will be skipped

//test.slow() triples the timeout

//test.setTimeOut(50000)- changes the timeout for running the test. Zero means no timeout

//test.fail();


// In this section we see some example of External packages 

// 01. 
import _ from 'lodash'  // used to utility functions 
const { cloneDeep } = _

// From one array to make multiple chunked array 
// const arr = [1,2,3,4,5,6,7,8,9,10]
// const chunkedArr = _.chunk(arr, 3)
// console.log(chunkedArr)




// // // Make deep clone object 
// const obj = { a: 1, b: 2, c: { d: 3, e: 4 } };

// // Shallow copy: c still points to the same inner object
// const shallow = { ...obj };
// shallow.c.d = 99;
// console.log(obj.c.d); // 99  <-- original was affected!
// console.log(obj)  // Original Object
// console.log(shallow) // New Object

// // Deep copy: c is a separate object in memory
// const deep = structuredClone(obj);
// deep.c.d = 500;
// console.log(obj.c.d); // 99  <-- original stays untouched!
// console.log(obj)  // Original Object
// console.log(deep) // New Object
 





// 02. 
// import chalk from 'chalk' // Chalk is used to console styling

// console.log(chalk.blue('Hello from Node.js blue chalk'))
// console.log(chalk.red.italic('Hello from Node.js red chalk'))
// console.log(chalk.green.bold('This is green bold text using chalk.'))
// console.log(chalk.bgCyan('Here bg cyan applied'))





// 03. 
// import axios from 'axios'  // used for HTTP request
// import { response } from 'express'

// const url = 'https://jsonplaceholder.typicode.com/posts'

// axios.get(url)
// .then((response) => {
//     console.log(response.data)
// })
// .catch((err) => {
//     console.error('Error fetching data: ', err)
// })





// 04.
// import dayjs from 'dayjs'  // It's a third party library using for getting current date & time  

// console.log(dayjs().format('YYYY-MM-DD HH-mm-ss'))
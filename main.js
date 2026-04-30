import { LinkedList } from "./linkedList.js";

let myList = new LinkedList;

myList.prepend(14);
myList.append(1);
myList.append(2);
myList.append(4);
myList.append(6);
myList.append(13);
myList.prepend(0);

console.log(myList.findIndex(133));
console.log(myList.findIndex(13));

myList.toString();
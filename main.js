import { LinkedList } from "./linkedList.js";

let myList = new LinkedList;

myList.append(1);
myList.append(2);
myList.append(5);
myList.append(6);
myList.append(7);
myList.prepend(0);
myList.toString();

myList.insertAt(2, 3,4)
myList.toString();

myList.removeAt(3);
myList.toString();

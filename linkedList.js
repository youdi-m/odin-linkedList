class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
	}
}

export class LinkedList {
	constructor() {
		this.listHead = null;
		this.listTail = null;
	}

	// append a new node to the end of the list
	append(value) {
		let newNode = new Node(value);
		newNode.value = value;
		newNode.next = null;
		this.listTail = newNode;

		if(size() == 0) {
			this.listHead = newNode;
		}
	}

	// append a new node to the beginning of the list
	prepend(value) {
		let newNode = new Node(value);
		newNode.value = value;
		newNode.next = this.listHead;
		this.listHead = newNode;
	}

	// return the number of nodes in the list
	size() {
		

		return 'Number of nodes in the list: ' + size;
	}

	// return value of first node in the list
	head() {
		return 'Value of the head: ' + this.listHead;
	}

	// return value of last node in the list
	tail() {
		return 'Value of the tail: ' + this.listTail;
	}

	// return the value of the node at the given index
	at(index) {
		if (this.listHead == null) return undefined;

		let currentNode = this.listHead;
		
		for(let i = 0; i < index; i++) {
			currentNode = currentNode.next;
		}
		
		return 'value at index ' + index + ': ' + currentNode.value;
	}

	// remove the head node from the list and return its value
	pop() {
		let oldHead = this.listHead;
		let value = this.listHead.value;

		this.listHead = this.listHead.next;

		oldHead.value = undefined;
		oldHead.next = undefined;

		return 'Head moved, its value was: ' + value;
	}

	// returns true if the passed in value is in the list and otherwise returns false.
	contains(value) {

	}

	// returns the index of the node containing the given value. If the value can’t be found in the list, it should return -1.
	// If more than one node has a value matching the given value, it should return the index of the first node with the matching value.
	findIndex(value) {

	}

	// represents your LinkedList objects as strings, so you can print them out and preview them in the console.
	// If the list is empty, it should return an empty string. The format should be: ( value ) -> ( value ) -> ( value ) -> null.
	toString() {

	}

	// should insert new nodes with the given values at the given index.
	insertAt(index, ...values) {

	}

	// removes the node at the given index. If the given index is out of bounds (below 0 or greater than or equal to the list’s size), throw a RangeError
	removeAt(index) {

	}
}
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
		this.listSize = 0;
	}

	// append a new node to the end of the list
	append(value) {
		let newNode = new Node(value);
		newNode.value = value;
		newNode.next = null;
		this.listTail = newNode;

		if(this.listSize == 0) {
			this.listHead = newNode;
		}

		this.listSize++;
	}

	// append a new node to the beginning of the list
	prepend(value) {
		let newNode = new Node(value);
		newNode.value = value;
		newNode.next = this.listHead;
		this.listHead = newNode;
		this.listSize++
	}

	// return the number of nodes in the list
	size() {
		return this.listSize;
	}

	// return value of first node in the list
	head() {
		if (this.listHead == null) return undefined;

		return this.listHead;
	}

	// return value of last node in the list
	tail() {
		if (this.listTail == null) return undefined;

		return this.listTail;
	}

	// return the value of the node at the given index
	at(index) {
		let currentNode = this.listHead;
		
		for(let i = 0; i < index; i++) {
			currentNode = currentNode.next;
		}
		
		return currentNode.value;
	}

	// remove the head node from the list and return its value
	pop() {
		let oldHead = this.listHead;
		let value = this.listHead.value;

		this.listHead = this.listHead.next;

		oldHead.value = undefined;
		oldHead.next = undefined;

		this.listSize--;

		return value;
	}

	// returns true if the passed in value is in the list and otherwise returns false.
	contains(value) {
		let currentNode = this.listHead;

		for(let i = 0; i < this.listSize; i++) {
			if (currentNode.value == value) return true;

			currentNode = currentNode.next;
		}
		return false;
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
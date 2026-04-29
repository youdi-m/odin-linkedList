class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
	}
}

class LinkedList {
	constructor() {
		this.head = null;
		this.tail = null;
		this.size = 0;
	}

	// append a new node to the end of the list
	append(value) {
		let newNode = new Node(value);
		newNode.value = value;
		newNode.next = null;
		this.tail = newNode;
		this.size++;

		if(this.size == 0) {
			this.head = newNode;
		}
	}

	// append a new node to the beginning of the list
	prepend(value) {
		let newNode = new Node(value);
		newNode.value = value;
		newNode.next = this.head;
		this.head = newNode;
		this.size++
	}

	// return the number of nodes in the list
	size() {
		return this.size;
	}

	// return value of first node in the list, if empty return undefined
	head() {
		return this.head;
	}

	// return value of last node in the list, if empty return undefined
	tail() {
		return this.tail;
	}

	// should return the value of the node at the given index, if empty return undefined
	at(index) {

	}

	// should remove the head node from the list and return its value, if empty return undefined
	pop() {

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
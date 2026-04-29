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

	}
}
import Node from "./Node.js";

export default class Tree {
    constructor(array) {
        if (!Array.isArray(array) || array.length === 0)
            throw new Error("Must be initialized with non-empty arrays.");
        array = [...new Set(array)].sort((a, b) => a - b);
        this.root = this.buildTree(array);
    }
    buildTree(array, start = 0, end = array.length - 1) {
        if (start > end) return null;
        const mid = Math.floor((start + end) / 2);
        const node = new Node(array[mid]);
        node.left = this.buildTree(array, start, mid - 1);
        node.right = this.buildTree(array, mid + 1, end);
        return node;
    }
    includes(value) {
        let root = this.root;
        while (root !== null) {
            if (root.data === value) return true;
            value < root.data ? (root = root.left) : (root = root.right);
        }
        return false;
    }
    insert(value) {
        let root = this.root;
        let prev = null;
        while (root !== null) {
            if (root.data === value) return;
            if (value < root.data) {
                prev = root;
                root = root.left;
            } else {
                prev = root;
                root = root.right;
            }
        }
        const node = new Node(value);
        value < prev.data ? (prev.left = node) : (prev.right = node);
    }
    deleteItem(root, value) {
        if (!root) return root;
        if (root.data > value) root.left = this.deleteItem(root.left, value);
        else if (root.data < value) root.right = this.deleteItem(root.right, value);
        else {
            if (!root.left) return root.right;
            if (!root.right) return root.left;

            const pred = getPredecessor(root);
            root.data = pred.data;
            root.left = this.deleteItem(root.left, pred.data);
        }
        return root;
    }
    levelOrderForEach(callback) {
        if (!callback || typeof callback !== "function")
            throw new Error("Callback function is required.");
        let curr = this.root;
        let nodeQueue = [curr];
        while (nodeQueue.length !== 0) {
            callback(curr.data);
            if (curr.left) nodeQueue.push(curr.left);
            if (curr.right) nodeQueue.push(curr.right);
            nodeQueue.shift();
            curr = nodeQueue[0];
        }
    }
    inOrderForEach(callback) {
        if (!callback || typeof callback !== "function")
            throw new Error("Callback function is required.");
        inOrderTrav(this.root, callback);
    }
    preOrderForEach(callback) {
        if (!callback || typeof callback !== "function")
            throw new Error("Callback function is required.");
        preOrderTrav(this.root, callback);
    }
    postOrderForEach(callback) {
        if (!callback || typeof callback !== "function")
            throw new Error("Callback function is required.");
        postOrderTrav(this.root, callback);
    }
    height(value) {
        let root = this.root;
        while (root !== null) {
            if (root.data === value) return findLeaf(root);
            value < root.data ? (root = root.left) : (root = root.right);
        }
        return;
    }
    depth(value) {
        let root = this.root;
        let depthCounter = 0;
        while (root !== null) {
            if (root.data === value) return depthCounter;
            value < root.data ? (root = root.left) : (root = root.right);
            depthCounter++;
        }
        return;
    }
    isBalanced() {
        let node = this.root;
        if (checkBalance(node)) return true;
        else return false;
    }
    rebalance() {
        const newTreeData = [];
        this.inOrderForEach((value) => {
            newTreeData.push(value);
        });
        this.root = this.buildTree(newTreeData);
    }
}

const getPredecessor = (curr) => {
    curr = curr.left;
    while (curr && curr.right) {
        curr = curr.right;
    }
    return curr;
};

const inOrderTrav = (node, callback) => {
    if (!node) return;
    inOrderTrav(node.left, callback);
    callback(node.data);
    inOrderTrav(node.right, callback);
};

const preOrderTrav = (node, callback) => {
    if (!node) return;
    callback(node.data);
    preOrderTrav(node.left, callback);
    preOrderTrav(node.right, callback);
};

const postOrderTrav = (node, callback) => {
    if (!node) return;
    postOrderTrav(node.left, callback);
    postOrderTrav(node.right, callback);
    callback(node.data);
};

const findLeaf = (node) => {
    if (!node) return -1;

    let leftCounter = 1;
    let rightCounter = 1;

    leftCounter += findLeaf(node.left);
    rightCounter += findLeaf(node.right);

    if (leftCounter > rightCounter) return leftCounter;
    else return rightCounter;
};

const checkBalance = (node) => {
    if (!node) return;
    checkBalance(node.left);
    checkBalance(node.right);
    let leftHeight = 1;
    let rightHeight = 1;
    leftHeight += findLeaf(node.left);
    rightHeight += findLeaf(node.right);
    if (Math.abs(leftHeight - rightHeight) > 1) return false;
    else return true;
};

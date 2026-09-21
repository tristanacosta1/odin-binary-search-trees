import Tree from "./Tree.js";

const extractValues = () => {
    tree.levelOrderForEach((value) => {
        levelOrder.push(value);
    });
    tree.preOrderForEach((value) => {
        preOrder.push(value);
    });
    tree.postOrderForEach((value) => {
        postOrder.push(value);
    });
    tree.inOrderForEach((value) => {
        inOrder.push(value);
    });
};

const createArray = () => {
    return Array.from({ length: 10 }, () => Math.floor(Math.random() * 100));
};

const values = createArray();
const tree = new Tree(values);

console.log(`Array of values to make a tree from: ${values}`);
console.log(`Tree made with the array: ${tree}`);
console.log("Confirm that tree is balanced upon creation:", tree.isBalanced());

// Extract values from tree
const levelOrder = [];
const preOrder = [];
const postOrder = [];
const inOrder = [];
extractValues();

// Print values in level, pre, post, and in order
console.log(`Values in level-order: ${levelOrder}`);
console.log(`Values in pre-order: ${preOrder}`);
console.log(`Values in post-order: ${postOrder}`);
console.log(`Values in order: ${inOrder}`);

// Unbalance the tree by adding several nodes
tree.insert(100);
tree.insert(101);
tree.insert(102);
tree.insert(103);
tree.insert(104);

console.log("Confirm that tree is unbalanced upon adding nodes:", tree.isBalanced());

// Balance the tree by calling rebalance()
tree.rebalance();

console.log("Confirm that the tree is balanced upon rebalancing:", tree.isBalanced());

// Extract values from tree
levelOrder.length = 0;
preOrder.length = 0;
postOrder.length = 0;
inOrder.length = 0;
extractValues();

// Print values in level, pre, post, and in order
console.log(`Values in level-order: ${levelOrder}`);
console.log(`Values in pre-order: ${preOrder}`);
console.log(`Values in post-order: ${postOrder}`);
console.log(`Values in order: ${inOrder}`);

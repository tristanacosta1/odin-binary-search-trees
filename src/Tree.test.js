import Tree from "./Tree.js";

describe("Tree Class", () => {
    describe("constructor", () => {
        test("throws for empty arrays and non-array values", () => {
            const invalidInputs = [42, "foo", { foo: "bar" }, null, undefined, []];
            invalidInputs.forEach((input) => {
                expect(() => new Tree(input)).toThrow("Must be initialized with non-empty arrays.");
            });
        });
    });

    describe("root", () => {
        test("is set when array is valid", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.root).toBeDefined();
        });
        test("sets the middle element of the array as the root", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.root.data).toBe(2);
        });
        test("creates a node for each element and link them with each other", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.root.data).toBe(2);
            expect(tree.root.left.data).toBe(1);
            expect(tree.root.right.data).toBe(3);
        });
        // Test with arrays with duplicate and unsorted elements
        test("builds tree properly when passed an unsorted array with duplicates", () => {
            const tree = new Tree([5, 2, 4, 4, 3, 1]);
            const callback = jest.fn();
            tree.inOrderForEach(callback);
            const visited = callback.mock.calls.map(([data]) => data);
            expect(visited).toEqual([1, 2, 3, 4, 5]);
        });
    });

    describe("includes()", () => {
        test("returns false if value is not in the tree", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.includes("foo")).toBe(false);
        });
        test("returns true if value is in the tree", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.includes(1)).toBe(true);
        });
    });

    describe("insert()", () => {
        test("inserts value if it does not exist in the tree and retains binary search property", () => {
            const tree = new Tree([1, 2, 3]);
            tree.insert(4);
            expect(tree.root.right.right.data).toBe(4);
        });
        test("does nothing if the value already exists in the tree", () => {
            const tree = new Tree([1, 2, 3]);
            const initialTree = JSON.stringify(tree.root);
            expect(tree.insert(3)).toBeUndefined();
            expect(JSON.stringify(tree.root)).toBe(initialTree);
        });
    });

    describe("deleteItem()", () => {
        test("does nothing if the value does not exist in the tree", () => {
            const tree = new Tree([1, 2, 3]);
            const initialTree = JSON.stringify(tree.root);
            expect(tree.deleteItem(4)).toBeUndefined();
            expect(JSON.stringify(tree.root)).toBe(initialTree);
        });
        test("removes nodes with no children", () => {
            const tree = new Tree([1, 2, 3]);
            tree.deleteItem(tree.root, 3);
            expect(tree.root.right).toBeNull();
        });
        test("removes nodes with one child", () => {
            const tree = new Tree([1, 2, 3, 4]);
            tree.deleteItem(tree.root, 3);
            expect(tree.root.right.data).toBe(4);
        });
        test("removes nodes with two children", () => {
            const tree = new Tree([1, 2, 3]);
            tree.deleteItem(tree.root, 2);
            expect(tree.root.data).toBe(1);
            expect(tree.root.left).toBeNull();
            expect(tree.root.right.data).toBe(3);
        });
    });

    describe("leverOrderForEach()", () => {
        test("throws when provided a non-function or nothing", () => {
            const tree = new Tree([1, 2, 3]);
            expect(() => tree.levelOrderForEach()).toThrow("Callback function is required.");
            expect(() => tree.levelOrderForEach("foo")).toThrow("Callback function is required.");
        });
        test("visits every node in level order", () => {
            const tree = new Tree([1, 2, 3, 4, 5]);
            const callback = jest.fn();
            tree.levelOrderForEach(callback);
            const visited = callback.mock.calls.map(([data]) => data);
            expect(visited).toEqual([3, 1, 4, 2, 5]);
        });
    });

    describe("inOrderForEach()", () => {
        test("throws when provided a non-function or nothing", () => {
            const tree = new Tree([1, 2, 3]);
            expect(() => tree.inOrderForEach()).toThrow("Callback function is required.");
            expect(() => tree.inOrderForEach("foo")).toThrow("Callback function is required.");
        });
        test("visits every node in order", () => {
            const tree = new Tree([1, 2, 3, 4, 5]);
            const callback = jest.fn();
            tree.inOrderForEach(callback);
            const visited = callback.mock.calls.map(([data]) => data);
            expect(visited).toEqual([1, 2, 3, 4, 5]);
        });
    });

    describe("preOrderForEach()", () => {
        test("throws when provided a non-function or nothing", () => {
            const tree = new Tree([1, 2, 3]);
            expect(() => tree.preOrderForEach()).toThrow("Callback function is required.");
            expect(() => tree.preOrderForEach("foo")).toThrow("Callback function is required.");
        });
        test("visits every node pre-order", () => {
            const tree = new Tree([1, 2, 3, 4, 5]);
            const callback = jest.fn();
            tree.preOrderForEach(callback);
            const visited = callback.mock.calls.map(([data]) => data);
            expect(visited).toEqual([3, 1, 2, 4, 5]);
        });
    });

    describe("postOrderForEach()", () => {
        test("throws when provided a non-function or nothing", () => {
            const tree = new Tree([1, 2, 3]);
            expect(() => tree.postOrderForEach()).toThrow("Callback function is required.");
            expect(() => tree.postOrderForEach("foo")).toThrow("Callback function is required.");
        });
    });

    describe("height()", () => {
        test("returns undefined if the value does not exist", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.height(4)).toBeUndefined();
        });
        test("returns the height node if match found", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.height(2)).toBe(1);
            expect(tree.height(1)).toBe(0);
        });
    });

    describe("depth()", () => {
        test("returns undefined if the value does not exist", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.depth(4)).toBeUndefined();
        });
        test("returns the depth of node if match found", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.depth(2)).toBe(0);
            expect(tree.depth(1)).toBe(1);
        });
    });

    describe("isBalanced()", () => {
        test("returns true if tree is balanced", () => {
            const tree = new Tree([1, 2, 3]);
            expect(tree.isBalanced()).toBe(true);
        });
        test("returns false if tree is unbalanced", () => {
            const tree = new Tree([1, 2, 3, 4]);
            tree.deleteItem(tree.root, 1);
            expect(tree.isBalanced()).toBe(false);
        });
    });

    describe("rebalance()", () => {
        test.only("rebalances the tree by creating a new tree", () => {
            const tree = new Tree([1, 2, 3, 4]);
            tree.deleteItem(tree.root, 1);
            expect(tree.isBalanced()).toBe(false);
            tree.rebalance();
            expect(tree.isBalanced()).toBe(true);
            expect(tree.root.data).toBe(3);
            expect(tree.root.left.data).toBe(2);
            expect(tree.root.right.data).toBe(4);
        });
    });
});

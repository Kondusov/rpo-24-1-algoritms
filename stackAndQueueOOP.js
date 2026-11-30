class Stack{
    #items = [];
    constructor(arr = []){
        this.#items = arr;
    }
    set(item){
        return this.#items.push(item);
    }
    get(){
        return this.#items.pop();
    }
    show(){
        return this.#items;
    }
}
class Queue{
    #items = [];
    constructor(arr = []){
        this.#items = arr;
    }
    set(item){
        return this.#items.unshift(item);
    }
    get(){
        return this.#items.pop();
    }
    show(){
        return this.#items;
    }
}
let arr1 = [1,2]
let stack = new Stack(arr1);
stack.set(3);
console.log(stack.show());

let arrQueue = [1,2,3];
let queue = new Queue(arrQueue);
queue.set(4);
console.log(queue.show());
queue.get();
console.log(queue.show());
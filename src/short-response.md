# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

Encapsulation refers to the grouping of an object’s properties (data) and behaviours (methods) together in a single entity (such as a class). Encapsulation prevents direct access to an object’s internal property value and thus prevents accidental or unwanted modifications to the value. Traditionally, encapsulated objects keep some of their properties as “private” and openly allow access to; all modifications occur via method calls on the encapsulated object’s instance. Encapsulation also keeps a programmer’s code organized, safe from unintended modification, and easier to maintain.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1, 2, 3, 4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

A closure is when a function remembers and can use variables from the scope where it was created, even after that scope has finished running. In this example, the callback function inside map has access to the multiplier variable from the outer function. Even though map runs the callback separately, it can still use the multiplier because of closure. This allows each number to be multiplied correctly without passing the multiplier directly into the callback.

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () {
      console.log(`${this.name} the ${this.species} says ${sound}`);
    }
  };
  return animal;
};

const betty = makeAnimal("betty", "cat", "meow");
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal("bugs", "bunny", "whatsup doc");
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

When you run a JavaScript Function, you can use the `this` Keyword to find out which object called the function. In the above example, we created an arrow function called `makeNoise`, which cannot define its own value of `this`. Therefore, all references to `this.name` and `this.species` inside the `makeNoise` function will be referenced against the nearest enclosing scope instead of the Animal Object. You can fix this problem by changing `makeNoise` to be a regular Function. With a regular function, you can define your own context for this, thereby giving `makeNoise` the ability to reference Animal Object’s properties.

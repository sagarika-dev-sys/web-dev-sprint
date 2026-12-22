/* ============================================================================
   1. FACTORY FUNCTION (Reference Only — Creates Duplicate Methods)
   What it's about: Returns a brand-new object on every call, including a new
   copy of talk() at a different memory address, so p1.talk === p2.talk is
   false. Kept commented out so the file runs cleanly down through classes.
   ============================================================================ */
// function PersonMaker(name, age) {
//   const person = {
//     name: name,
//     age: age,
//     talk() {
//       console.log(`Hi, my name is ${this.name}`);
//     },
//   };
//   return person;
// }
//
// let f1 = PersonMaker("adam", 25);
// let f2 = PersonMaker("eve", 25);
// console.log(f1.talk === f2.talk);

/* ============================================================================
   2. CONSTRUCTOR FUNCTION + NEW OPERATOR (Reference Only)
   What it's about: Defines shared methods on Person.prototype so instances
   created with "new" share one talk() function in memory (p1.talk === p2.talk
   is true). Kept commented out to avoid redeclaring "Person" with Section 3.
   ============================================================================ */
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }
//
// Person.prototype.talk = function () {
//   console.log(`Hi, my name is ${this.name}`);
// };
//
// let c1 = new Person("adam", 25);
// let c2 = new Person("eve", 25);
// console.log(c1.talk === c2.talk);

/* ============================================================================
   3. ES6 CLASS (Recommended Blueprint Syntax)
   What it's about: Syntactic sugar over constructor functions and prototypes.
   talk() is written inside the class body for readability, and JavaScript
   still shares it via Person.prototype so p1.talk === p2.talk is true.
   ============================================================================ */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  talk() {
    console.log(`Hi, my name is ${this.name}`);
  }
}

let p1 = new Person("adam", 25);
let p2 = new Person("eve", 25);
console.log(p1.talk === p2.talk);

/* ============================================================================
   4. INHERITANCE WITH EXTENDS & SUPER (Person -> Student, Teacher)
   What it's about: Student and Teacher inherit name, age, and talk() from
   Person. Calling super(name, age) invokes the parent constructor first and
   must run before referencing "this" inside a child class constructor.
   ============================================================================ */
class Student extends Person {
  constructor(name, age, marks) {
    super(name, age);
    this.marks = marks;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
}

let s1 = new Student("Sagarika", 19, 92);
let t1 = new Teacher("Shradha", 28, "Web Dev");
s1.talk();
t1.talk();

/* ============================================================================
   5. METHOD OVERRIDING (Mammal -> Dog, Cat)
   What it's about: Dog and Cat inherit from Mammal, add their own methods
   (bark and meow), and override eat() with child-specific behavior.
   ============================================================================ */
class Mammal {
  constructor(name) {
    this.name = name;
    this.type = "warm-blooded";
  }

  eat() {
    console.log("I am eating");
  }
}

class Dog extends Mammal {
  constructor(name) {
    super(name);
  }

  bark() {
    console.log("wooff..");
  }

  eat() {
    console.log("dog is eating");
  }
}

class Cat extends Mammal {
  constructor(name) {
    super(name);
  }

  meow() {
    console.log("meow..");
  }

  eat() {
    console.log("cat is eating");
  }
}

let dog1 = new Dog("Tuffie");
let cat1 = new Cat("Kitty");
dog1.eat();
dog1.bark();
cat1.eat();
cat1.meow();
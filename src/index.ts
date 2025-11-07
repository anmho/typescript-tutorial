// let sales: number = 123_456_789;
// let course = "Typescript";
// let is_published: boolean = true;

// function render(document: any) {
//   console.log(document);
// }

// let numbers = [1, 2, "3"];

// let user: [number, string] = [1, "Mosh"];
// user[1] = "1";
// user.push(1);

// console.log(user);

// const small = 1;
// const medium = 2;
// const large = 3;

// const enum Size {
//   Small = 1,
//   Medium,
//   Large,
// }

// console.log(Size.Large);

// function calculateTax(income: number, taxYear: number = 2022): number {
//   if (taxYear < 2022) return income * 1.2;
//   // undefined
//   return income * 1.3;
// }

// calculateTax(10_000, 2022, 1);

// type Employee = {
//   readonly id: number;
//   name: string;
//   retire: (date: Date) => void;
// };

// let employee: Employee = {
//   id: 1,
//   name: "Mosh",
//   retire: (date: Date) => console.log(date),
// };

// function kgToLbs(weight: number | string): number {
//   if (typeof weight === "number") {
//     return weight * 2.2;
//   } else {
//     return parseInt(weight) * 2.2;
//   }
// }

// type Draggable = {
//   drag: () => void;
// };

// type Resizable = {
//   resize: () => void;
// };

// type UIWidget = Draggable & Resizable;

// let textBox: UIWidget = {
//   drag() {},
//   resize() {},
// };

// type Quantity = 50 | 100;
// let quantity: Quantity = 50;
// type Metric = "cm" | "inch";

// function greet(name: string | null) {
//   if (name) console.log(name.toUpperCase());
//   else console.log("Hola!");
// }

// type Customer = {
//   birthday: Date | null;
// };

// function getCustomer(id: number): Customer | null {
//   return id === 0 ? null : { birthday: null };
// }

// let customer = getCustomer(0);
// // Optional property access operator
// console.log(customer?.birthday?.getFullYear());

// // Optional element access operator
// // customers?.[0]

// // Optional call operator
// // let log: any = (message: string) => console.log(message)
// let log: any = null;
// log?.("a");

// let speed: number | null = null;
// let ride = {
//   // Falsy (undefined, null, "", false, 0)
//   // speed: speed !== null ? speed : 30,
//   speed: speed ?? 30,
// };

// let phone = document.getElementById("phone") as HTMLInputElement;
// let phone = <HTMLInputElement>document.getElementById("phone");
// // HTMLElement
// // HTMLInputElement

// phone.value;

// function render(document: unknown) {
//   if (document instanceof WordDocument) {
//     document.toUpperCase();
//   }
//   document.fly();
//   document.whateverWeWant();
// }

// function reject(message: string): never {
//   throw new Error(message);
// }

// function processEvents(): never {
//   while (true) {
//     // Read msg from q
//   }
// }

// // processEvents();
// reject("...");
// console.log("hello");

// type User = {
//   name: string;
//   age: number;
//   occupation?: string;
// };

// let users: User[] = [
//   { name: "John Smith", age: 30, occupation: "Software engineer" },
//   { name: "Kate Müller", age: 28 },
// ];

// type Bird = {
//   fly: () => void;
// };

// type Fish = {
//   swim: () => void;
// };

// type Pet = Bird | Fish;

// type DaysOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thurday" | "Friday";

// let getUser = () => {
//   return { address: { street: "a" } };
// };
// let user = getUser();

// console.log(user?.address?.street);

// let foo;
// let bar = () => {}
// let x = foo ?? bar?.();

// // Value must first be type narrowed to have access to string to have toUpperCase method

// class Account {
//   nickname?: string;

//   constructor(
//     public readonly id: number,
//     public owner: string,
//     private _balance: number
//   ) {}

//   deposit(amount: number): void {
//     if (amount <= 0) throw new Error("Invalid amount");
//     // Record a transaction
//     this._balance += amount;
//   }

//   private calculateTax() {}

//   get balance(): number {
//     return this._balance;
//   }
// }

// let account = new Account(1, "Mosh", 0);
// // console.log(account.balance);
// console.log(typeof account, account instanceof Account);
// console.log(account.balance);

// class SeatAssignment {
//   // A1, A2, ...
//   // Mosh, John, ...
//   // Index signature property
//   [seatNumber: string]: string;
// }

// let seats = new SeatAssignment();
// seats.A1 = "Mosh";
// seats.A2 = "John";

// class Ride {
//   // passenger
//   // pickupLocation
//   // dropOffLocation

//   private static _activeRides: number = 0;

//   start() {
//     Ride._activeRides++;
//   }
//   stop() {
//     Ride._activeRides--;
//   }

//   static get activeRides() {
//     return Ride._activeRides;
//   }
// }

// let ride1 = new Ride();
// ride1.start();
// let ride2 = new Ride();
// ride2.start();

// console.log(Ride.activeRides);
// // console.log(ride2.activeRides);

// class Person {
//   constructor(public firstName: string, public lastName: string) {}

//   get fullName() {
//     return this.firstName + " " + this.lastName;
//   }

//   protected walk() {
//     console.log("walking");
//   }

//   protected talk() {
//     console.log("talking");
//   }
// }

// class Student extends Person {
//   constructor(public studentId: number, firstName: string, lastName: string) {
//     super(firstName, lastName);
//   }
// }

// class Teacher extends Person {
//   override get fullName() {
//     // without override, will disconnect from super class
//     return `Professor ${super.fullName}`;
//   }
// }

// function printNames(people: Person[]) {
//   for (let [i, person] of people.entries()) {
//     console.log(i, person.fullName);
//   }
// }

// printNames([
//   new Person("Joe", "Mama"),
//   new Student(1, "John", "Smith"),
//   new Teacher("Mary", "Jane"),
// ]);

// let student = new Student(1, "A", "B");

// abstract class Shape {
//   constructor(public color: string) {}

//   abstract render(): void;
// }

// class Circle extends Shape {
//   constructor(public radius: number, color: string) {
//     super(color);
//   }

//   override render(): void {}
// }

// let shape: Shape = new Shape('red');

// abstract class Calendar {
//   constructor(public name: string) {}

//   abstract addEvent(): void;
//   abstract removeEvent(): void;
// }

// interface Calendar {
//   name: string;
//   addEvent(): void;
//   removeEvent(): void;
// }

// interface CloudCalendar extends Calendar {
//   sync(): void;
// }

// class GoogleCalendar implements Calendar {
//   constructor(public name: string) {}
//   addEvent(): void {
//     throw new Error("Method not implemented.");
//   }
//   removeEvent(): void {
//     throw new Error("Method not implemented.");
//   }
// }

// class Logger {
//   constructor(public logFile: string) {}

//   log(message: string) {}
// }

// class Person {
//   constructor(public firstName: string, public lastName: string) {}

//   get fullName() {
//     return `${this.firstName} ${this.lastName}`;
//   }
// }

// class Employee extends Person {
//   constructor(firstName: string, lastName: string, public salary: number) {
//     super(firstName, lastName);
//   }
// }

// // Private members are only accessible within the class they are defined

// // protected members are inherited
// // protected members are only accessible within the class they are defined, as well as any subclasses inheriting from it

// interface Address {
//   // distinct type rather than alias
//   street: string;
//   city: string;
//   zipCode: number;
// }

// interface Employee {
//   name: string;
//   salary: number;
//   address: Address;
// }

// class ArrayUtils {
//   wrapInArray<T>(value: T) {
//     return [value];
//   }
// }

// let numbers = new ArrayUtils().wrapInArray(1);

// interface Result<T> {
//   data: T | null;
//   error: string | null;
// }

// function fetch<T>(url: string): Result<T> {
//   url;
//   return { data: null, error: null };
// }

// interface User {
//   username: string;
// }

// interface Product {
//   title: string;
// }

// let result = fetch<User>("url");
// console.log(result?.data?.username);

// clean car
// gift wrap

// ikea returns

// class Person {
//   constructor(public name: string) {}
// }

// class Customer extends Person {}

// function echo<T extends Person>(value: T): T {
//   return value;
// }

// echo(new Person("a"));
// echo(new Customer("a"));

// interface Product {
//   name: string;
//   price: number;
// }

// class Store<T> {
//   protected _objects: T[] = [];
//   add(obj: T): void {
//     this._objects.push(obj);
//   }

//   find(property: keyof T, value: unknown): T | undefined {
//     return this._objects.find((obj) => obj[property] === value);
//   }
// }

//   compress() {}
// }

// class SearchableStore<T extends { name: string }> extends Store<T> {
//   override find(name: string): T | undefined {
//     return this._objects.find((obj) => obj.name === name);
//   }
// }

// class ProductStore extends Store<Product> {
//   filterByCategory(category: string): Product[] {
//     category;
//     return [];
//   }
// }

// interface Product {
//   name: string;
//   price: number;
// }

// type ReadOnly<T> = {
//   readonly // copy the keynames
//   [K in keyof T]: T[K]; // value types
// };

// type Optional<T> = {
//   [K in keyof T]?: T[K];
// };

// type Nullable<T> = {
//   [K in keyof T]: T[K] | null;
// };

// let product: ReadOnly<Product> = { name: "a", price: 1 };

// let optional: Optional<Product> = {
//   name: "b",
// };

// enforces consistent generic type throughout
// any and unknown do not
// function echo<T>(arg: T): T {
//   return arg;
// }

// // keyof
// // index signature

// // generic constraints
// function printName<T extends { name: string }>(obj: T): void {
//   console.log(obj.name);
// }

// class Entity<T> {
//   constructor(public identifier: T) {}
// }

// // {userId, username}
// // union of user properties userId | username

// type ComponentOptions = {
//   selector: string;
// };

// function Component(options: ComponentOptions) {
//   return (constructor: Function) => {
//     console.log("Component decorator called");
//     constructor.prototype.uniqueId = Date.now();

//     constructor.prototype.options = options;

//     constructor.prototype.insertInDOM = () => {
//       console.log("Inserting the component in the DOM");
//     };
//   };
// }

// function Pipe(constructor: Function) {
//   console.log("Pipe decorator called");
//   constructor.prototype.pipe = true;
// }

// @Component({ selector: "#my-profile" })
// @Pipe
// // Component(Pipe(ProfileComponent))
// class ProfileComponent {}

// function Log(target: any, methodName: string, descriptor: PropertyDescriptor) {
//   [target, methodName];
//   const original = descriptor.value as Function;
//   descriptor.value = function (...args: any) {
//     console.log("Before");
//     original.call(this, ...args);
//     console.log("After");
//   };
// }

// class Person {
//   @Log
//   say(message: string) {
//     console.log("Person says " + message);
//   }
// }

// // let person = new Person();
// // person.say("Hello");

// function Capitalize(
//   target: any,
//   methodName: string,
//   descriptor: PropertyDescriptor
// ) {
//   [target, methodName];
//   const original = descriptor.get;

//   descriptor.get = function () {
//     // extend or modify the behavior of the original function
//     const result = original?.call(this);

//     return typeof result === "string" ? result.toUpperCase() : result;
//   };
// }

// class Person {
//   constructor(public firstName: string, public lastName: string) {}

//   @Capitalize
//   get fullName() {
//     return `${this.firstName} ${this.lastName}`;
//     // return 0;
//     // return null;
//   }
// }

// let person = new Person("Mosh", "Hamedani");

// console.log(person.fullName);

// function MinLength(length: number) {
//   return (target: any, propertyName: string) => {
//     // define additional functionality to basic property
//     let value: string;

//     const descriptor: PropertyDescriptor = {
//       get() {
//         return value;
//       },
//       set(newValue: string) {
//         if (newValue.length < length)
//           throw new Error(
//             `Property should be at least ${length} characters long`
//           );

//         value = newValue; // set the value
//       },
//     };

//     // define the property on the target object
//     Object.defineProperty(target, propertyName, descriptor);
//   };
// }

// class User {
//   // password: string;

//   @MinLength(4)
//   password: string;

//   constructor(password: string) {
//     this.password = password;
//   }
// }

// let user = new User("1234");

// user.password = user.password.slice(-1);

// type WatchedParameter = {
//   methodName: string;
//   parameterIndex: number;
// };

// const watchedParameters: WatchedParameter[] = [];

// function Watch(target: any, methodName: string, parameterIndex: number) {
//   watchedParameters.push({ methodName, parameterIndex });

//   console.log(watchedParameters);
// }

// class Vehicle {
//   move(@Watch speed: number) {}
// }

// const vehicle = new Vehicle();

// vehicle.move(10);

// function Sauce(sauce: string) {
//   return (constructor: Function) => {
//     constructor.prototype.sauce = sauce;
//   };
// }

// @Sauce("pesto")
// class Pizza {
//   sauce?: string;
// }

// const pizza: Pizza = new Pizza();
// console.log(pizza.sauce);

// import { calculateTax } from "./tax";

// const tax = calculateTax(10_000);

// console.log(tax);

// import/export only works with browsers in final compilation

import * as _ from "lodash";

_.clone([1, 2, 3])
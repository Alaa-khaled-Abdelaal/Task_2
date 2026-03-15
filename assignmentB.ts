export {};

// ======= Interfaces =======
interface User {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
}

interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

// ======= Data Arrays =======
const users: User[] = [
  { id: 1, name: "Malak", age: 21, isActive: true },
  { id: 2, name: "Omar", age: 24, isActive: false },
  { id: 3, name: "Lina", age: 20, isActive: true }
];

const products: Product[] = [
  { id: 101, name: "Laptop", price: 25000, inStock: true },
  { id: 102, name: "Headphones", price: 1800, inStock: false },
  { id: 103, name: "Mouse", price: 650, inStock: true }
];

// ======= Functions =======
function getUserById(id: number): User | undefined {
  return users.find(user => user.id === id);
}

function getActiveUsers(list: User[]): User[] {
  return list.filter(user => user.isActive);
}

function getProductNames(items: Product[]): string[] {
  return items.map(item => item.name);
}

function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

function printUser(user: User): string {
  return `${user.name} is ${user.age} years old`;
}

// ======= Variables =======
let selectedUser: User | undefined = getUserById(1);
let activeUsers: User[] = getActiveUsers(users);
let productNames: string[] = getProductNames(products);
let total: number = calculateTotal(650, 3);

// ======= Example usage =======
if (selectedUser) {
  console.log(printUser(selectedUser));
}

console.log("Active Users:", activeUsers);
console.log("Product Names:", productNames);
console.log("Total:", total);
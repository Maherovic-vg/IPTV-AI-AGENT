export const users = [
  { name: "Alice", email: "alice@example.com", password: "password123", role: "user" },
  { name: "Bob", email: "bob@example.com", password: "password123", role: "user" },
  { name: "Charlie", email: "charlie@example.com", password: "password123", role: "admin" },
];

export const services = [
  { name: "Standard Pack", description: "100+ channels, basic VOD", duration: 1, price: 9.99 },
  { name: "Premium Pack", description: "250+ channels, VOD, HD channels", duration: 1, price: 19.99 },
  { name: "Premium 3-Months", description: "250+ channels, VOD, HD channels, 3 months plan", duration: 3, price: 54.99 },
  { name: "Ultra Pack", description: "All channels, VOD, HD+ channels, international channels", duration: 1, price: 29.99 },
];

export const subscriptions = [
  // userId and serviceId will be filled after inserting users/services
];

export const payments = [
  // userId will be filled after inserting users
];

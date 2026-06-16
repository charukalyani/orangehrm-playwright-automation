export function generateEmployee() {
  const random = Math.floor(Math.random() * 10000);

  return {
    firstName: `John${random}`,
    lastName: `Doe${random}`
  };
}
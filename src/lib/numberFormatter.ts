export const formatJackpot = (amount: number) => {
  // Convert to string and handle potential decimal points
  const [integerPart, decimalPart] = amount.toFixed(2).split(".");

  // Add commas to the integer part
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  // Reconstruct with decimal if it exists
  return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
};

function deliveryEstimate(order) {
  const days = order.express ? 1 : 4;
  return `Arrives in ${days} business day${days === 1 ? "" : "s"}`;
}

module.exports = { deliveryEstimate };

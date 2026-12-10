function savedAddress(customer) {
  return customer && customer.addresses ? customer.addresses.find((a) => a.default) || null : null;
}

module.exports = { savedAddress };

const SDK_VERSION = "5.0.0";

function charge(amount) {
  return { sdk: SDK_VERSION, amount, status: "pending" };
}

module.exports = { charge, SDK_VERSION };

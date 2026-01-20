const { mongoose, Schema } = require("mongoose");
const { DB_URL } = require("./server-config");
// console.log(DB_URL);

const connect = async () => {
  await mongoose.connect(DB_URL);
};

module.exports = connect;

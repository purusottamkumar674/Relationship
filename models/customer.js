const mongoose = require("mongoose");
const { Schema } = mongoose;

main()
  .then(() => console.log("MongoDB Connected..."))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationonDemo");
}

// Order Schema
const orderSchema = new Schema({
  item: String,
  price: Number,
});

// Customer Schema
const customerSchema = new Schema({
  name: String,
  orders: [{ type: Schema.Types.ObjectId, ref: "Order" }],
});

// Models
const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

// Function to create customer with orders
const addCustomerWithOrders = async () => {
  let cust1 = new Customer({ name: "John Doe" });

  let order1 = await Order.create({ item: "Laptop", price: 1500 });
  let order2 = await Order.create({ item: "Phone", price: 800 });

  cust1.orders.push(order1);
  cust1.orders.push(order2);

  let result = await cust1.save();
  console.log("Customer with Orders Added:", result);
};

// Function to fetch customer with populated orders
const findCustomer = async () => {
  let customer = await Customer.findOne({ name: "John Doe" }).populate("orders");
  console.log("Populated Customer:", customer);
};

// Run Functions
addCustomerWithOrders().then(() => {
  findCustomer();
});





   const addOrder = async () => {
     let res = await Order.insertMany([
        { item: 'Laptop', price: 1500 },
        { item: 'Phone', price: 800 },
        { item: 'Tablet', price: 600 },
   ]);
     console.log(res);
   };
   
   
   addOrder();
         
       
      
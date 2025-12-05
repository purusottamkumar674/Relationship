const mongoose = require("mongoose");

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/relationonDemo")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// User Schema define karo
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

// User Model
const User = mongoose.model("User", userSchema);

// Post Schema define karo (relation ke liye)
const postSchema = new mongoose.Schema({
    title: String,
    body: String,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
});

// Post Model
const Post = mongoose.model("Post", postSchema);

// Example data insert karna
async function addData() {
    const user1 = new User({
        name: "Amit",
        email: "amit@example.com",
        age: 25,
    });

    await user1.save();

    const post1 = new Post({
        title: "My first post",
        body: "This is my first post content",
        user: user1._id
    });

    await post1.save();

    console.log("User Saved:", user1);
    console.log("Post Saved:", post1);
}

addData();

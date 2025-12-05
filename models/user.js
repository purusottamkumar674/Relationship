const mongoose = require('mongoose');
const { Schema } = mongoose;




main()
    .then(() => console.log('MongoDB Connected...'))
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/relationonDemo");
}

const userSchema = new Schema({

    username: String,
    address: [
        {
            _id: false,
            location: String,
            city: String,
            age: Number,
            email: String,
            address: String
        },
    ],
});

const User = mongoose.model('User', userSchema);

const addUsers = async () => {
    let user1 = new User({
        username: 'JohnDoe',
        address: [{
            location: 'New York',
            city: 'NYC',
        }]
    });
    user1.address.push({ location: 'Los Angeles', city: 'LA' });
    let result = await user1.save();
    console.log(result);
};

addUsers();

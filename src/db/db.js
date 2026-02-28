const mongoose = require('mongoose')

async function connectDB() {
    try {
        await mongoose.connect(
        "mongodb://yt:oqOhxOmCf0ce8orI@ac-izaalg3-shard-00-00.cn7fltd.mongodb.net:27017,ac-izaalg3-shard-00-01.cn7fltd.mongodb.net:27017,ac-izaalg3-shard-00-02.cn7fltd.mongodb.net:27017/halley?ssl=true&authSource=admin&retryWrites=true&w=majority"
        )

        console.log("Connected to DB")
    } catch (error) {
        console.log("Database Error:", error)
    }
}

module.exports = connectDB
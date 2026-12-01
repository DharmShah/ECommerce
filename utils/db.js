import mongoose from "mongoose";
const connection = {};

async function connectDb(){
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("Missing MONGODB_URI. Set it in .env.local before starting the app.");
    }

    if(connection.isConnected) {
        console.log("ready database");
        return;
    }

    if(mongoose.connection.readyState > 0) {
        connection.isConnected = mongoose.connection.readyState;
        if(connection.isConnected === 1 ) {
            console.log("use previous connection to the database");
            return;
        }
        await mongoose.disconnect();
    }

    const db = await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })

    console.log("new connection to the database")
    connection.isConnected = db.connections[0].readyState;

}

async function disconnectDb(){
    if(connection.isConnected) {
        if(process.env.NODE_ENV === "production"){
            await mongoose.disconnect();
            connection.isConnected = false;
        } else {
            console.log("not disconnected from the database")
        }
    }
}

const db = {connectDb, disconnectDb};
export default db;
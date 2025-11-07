import dotenv from 'dotenv'

import mongoose from 'mongoose'
import mongodb from 'mongodb'
dotenv.config();

//function for connectivity

const connectdb = () =>{
    try{
        mongoose.connect(process.env.MONGO_URL)// mongo will process env and connect with MONGO_URL
        console.log("Mongodb has been connected")

    }
    catch(err){ //for error handling
        console.error(err);

    }

}
export default connectdb
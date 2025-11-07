import mongoose from "mongoose";

const contact =mongoose.Schema({ //schema is a method with transfer the object

    name: {type: String, require: true},
    email: {type: String, require: true, unique: true},
    feedback: {type: String, require: true}
    
})
const contactCollection= mongoose.model("contacts", contact) // schema creation method

export default contactCollection; 
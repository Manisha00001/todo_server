import contactCollection from "../model/model.js";

export const contactPost = async(req, res) =>{ //load maintanence
    try{
        const data = new contactCollection(req.body)
        await data.save();
        res.status(201).json(data);

    }
    catch{
        res.status(400).json({err : err.message})
    }
    
}
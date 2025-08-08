const User = require('../Model/UserModel');

//Display all users
const getAllUsers = async(req,res,next)=>{
    let Users;
    //Get all users
    try{
        users = await User.find();
    }catch(err){
        console.error("Error fetching users:", err);
    }
    //not found
    if(!users){
        return res.status(404).json({message: "No users found"});
    }
    //Display all users
    return res.status(200).json({users});
}

//data insert
const addUsers = async (req,res,next)=>{
    const{ name, gmail, age, address } = req.body;
    let users;
    try{
        users = new User({
            name,
            gmail,
            age,
            address
        });
        await users.save();
    }catch(err){
        console.error("Error adding user:", err);
    }
    if(!users){
        return res.status(404).json({message: "Unable to add user"});
    }
    return res.status(200).json({users});

}

exports.getAllUsers = getAllUsers;
exports.addUsers = addUsers;
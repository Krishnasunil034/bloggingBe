const userModel = require("../model/userModel");

exports.registerUser = async (req, res) => {
  try {
    console.log("data recived to backend");
    let title = req.body.title;
    let content = req.body.content;
    let author = req.body.author;
    let date = req.body.date;
    let tags = req.body.tags;

    let newUser=new userModel({title,content,author,date,tags})
    await newUser.save()
    res.status(200).json({message:"successfully registered"})

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    let userDetails = await userModel.find();
    res.status(200).json(userDetails);
  } catch (error) {
    console.log(error);
    res.status(200).json({ message: "something went wrong in the server" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
  
  let { id } = req.params;
  let deletedUser = await userModel.findByIdAndDelete(id);
  res.status(200).json(deletedUser);


  } catch (error) {
    console.log(error);
    res.status(200).json({ message: "something went wrong in the server" });
  }
};

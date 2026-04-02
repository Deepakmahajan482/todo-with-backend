const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://deepak:password@100xapps.xqm6vqc.mongodb.net/Todo")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
  username: String,
  password: String
});

const TodoSchema = new mongoose.Schema({
  title: String,
  description: String,
  userId: mongoose.Types.ObjectId
});

const userModel = mongoose.model("user", UserSchema);
const todoModel = mongoose.model("todo", TodoSchema);

module.exports = {
  userModel,
  todoModel
};
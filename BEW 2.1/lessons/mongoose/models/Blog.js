//Da long way

// const mongoose = require("mongoose")
// const { Schema, model} = mongoose;

//The shorter way

const { Schema, model } = require("mongoose");

const blogSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  slug: {
    //readable part of a url lmao
    type: String,
    required: true,
    lowercase: true,
  },
  published: {
    type: Boolean,
    default: false,
  },
  author: {
    type: String,
    required: true,
  },
  content: String, //You don't need to put anything extra if you don't want advanced data specifications
  tags: [String],
  createdAt: {
    type: Date,
    default: () => Date.now(),
    immutable: true,
  },
  updatedAt: Date,
  comments: [
    {
      user: String,
      content: String,
      votes: Number,
    },
  ],
});

blogSchema.pre("save", async function () {
  this.updatedAt = Date.now();
});

//Remember Schema is just a ruleset. The one that actually interacts with your database is actually the model

const Blog = model("Blog", blogSchema);
module.exports = Blog;

// ================================================================================================================

//Another way you can see this kind of code
// const mongoose = require("mongoose")

//Sometimes, people will write their codes like this
// const blogSchema = new mongoose.Schema({
//     title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }]
// })

//Take note that I use mongoose.model here, so the one on top you should use...

// const Blog = mongoose.model('Blog', blogSchema)
// module.exports = Blog

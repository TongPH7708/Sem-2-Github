const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect(
    "mongodb+srv://phuohong26t_db_user:RH70qoj76KT8UUTF@b19-phuohong.y0keske.mongodb.net/mongoose-blog",
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const saveNewBlog = async () => {
  const article = new Blog({
    title: "Awesome Post!",
    slug: "awesome-post",
    published: true,
    content: "This is the best post ever",
    tags: ["featured", "announcement"],
  });
  await article.save();
};

const getAllBlogs = async () => {
  const allArticles = await Blog.find({});
  console.log(allArticles);
};

const getOneBlogs = async () => {
  const oneArticle = await Blog.findOne({});
  console.log(oneArticle);
};

const getOneBlogById = async () => {
  const article = await Blog.findById("6b1a13762f00f496cde1820e");
  console.log(article);
};

const updateBlogById = async () => {
  const article = await Blog.findById("6b1a13762f00f496cde1820e");
  article.title = "The Most Grammatically Correct Post Ever!!";
  article.save();
  console.log(article);
};

const deleteBlog = async () => {
  const article = await Blog.findByIdAndDelete("6b1a13762f00f496cde1820e");
};

const deleteManyBlogs = async () => {
  const deletedBlogs = await Blog.deleteMany({ title: "Awesome Post!" });
  console.log(deletedBlogs);
};

const createErrorBlog = async () => {
  const errorBlog = new Blog({
    title: "ABC123",
    slug: "This-IsA-New-Post",
    author: "Morgan Freeman",
  });

  await errorBlog.save();
  console.log(errorBlog);
};

//createErrorBlog();

//getAllBlogs();

//saveNewBlog();

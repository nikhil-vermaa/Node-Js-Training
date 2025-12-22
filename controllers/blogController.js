const Blog = require("../models/blogModel");

//fetch-blogs
async function fetchBlogs(request, response) {
  const blog = await Blog.find();
  response.json({
    blog: blog,
  });
}

//blog-register
async function blogRegister(request, response) {
  const title = request.body.title;
  const subtitle = request.body.subtitle;
  const description = request.body.description;
  // console.log(title, subtitle, description)

  await Blog.create({
    title: title,
    subtitle: subtitle,
    description: description,
  });

  response.json({
    message: "Information of the blog is registered!!!",
  });
}

//blog-deletion
async function deleteBlog(request, response) {
  const id = request.body.id;
  await Blog.findByIdAndDelete(id);
  response.json({
    message: "Data deleted for the given id!!!",
  });
}

//fetch blog data
async function fetchBlog(request, response) {
  const id = request.params.id;
  const blog = await Blog.findById(id).select(["-_id", "-__v"]);
  response.json({
    blog: blog,
  });
}

//update blog
async function updateBlog(request, response) {
  const id = request.params.id;
  const title = request.body.title;
  await Blog.findByIdAndUpdate(id, {
    title: title,
  });
  response.json({
    message: "Updated successfully!",
  });
}
module.exports = {
  fetchBlog,
  fetchBlogs,
  updateBlog,
  deleteBlog,
  blogRegister,
};

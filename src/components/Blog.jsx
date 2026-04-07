import React from "react";
import "../styles/Blog.css"
import images from "../assets/image.jpg";
const Blog = () => {
  const title = "10 Tips for Effective Time Management";
  const author = "John Doe";
  const description =
    "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";
  const image =images;

  const containerStyle = {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
    margin: "20px auto",
    textAlign: "center",
    backgroundColor: "#f9f9f9"
  };

  const titleStyle = {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "10px"
  };

  const authorStyle = {
    fontSize: "14px",
    color: "gray",
    marginBottom: "10px"
  };

  const descriptionStyle = {
    fontSize: "16px",
    lineHeight: "1.5"
  };

  return (
    <div className="blog-container" style={containerStyle}>
      <img src={image} alt="blog" className="blog-image" />
      <h2 style={titleStyle}>{title}</h2>
      <h4 style={authorStyle}>By {author}</h4>
      <p style={descriptionStyle}>{description}</p>
    </div>
  );
};

export default Blog;
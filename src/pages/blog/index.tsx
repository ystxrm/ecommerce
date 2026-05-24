import React from "react";
import "./blog.css";
import BlogHero from "../../components/ui/blog/blogHero";
import BlogFeatured from "../../components/ui/blog/blogFeatured";
import BlogGrid from "../../components/ui/blog/blogGrid";
import BlogSidebar from "../../components/ui/blog/blogSideBar";
import BlogTrustBar from "../../components/ui/blog/blogTrustBar";

const Blog: React.FC = () => {
  return (
    <main>
      <BlogHero />
      <div className="blog-page__body">
        <div className="blog-page__main">
          <BlogFeatured />
          <BlogGrid />
        </div>
        <BlogSidebar />
      </div>
      <BlogTrustBar />
    </main>
  );
};

export default Blog;
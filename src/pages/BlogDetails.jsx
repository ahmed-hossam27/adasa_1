import { Link, Navigate, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import { formatArabicDate, getPostBySlug, getRelatedPosts } from "../lib/data";

const renderContent = (content) => {
  const blocks = content.split("\n\n").filter(Boolean);

  return blocks.map((block, index) => {
    if (block.startsWith("## ")) {
      return (
        <h2 key={index} className="text-2xl font-bold text-white mt-10 mb-4">
          {block.replace("## ", "")}
        </h2>
      );
    }
    return (
      <p key={index} className="text-neutral-400 leading-loose mb-5">
        {block}
      </p>
    );
  });
};

const BlogDetails = () => {
  const { slug } = useParams();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return <Navigate to="/404" replace />;
  }

  const relatedPosts = getRelatedPosts(post.slug, post.category, 3);

  return (
    <article className="bg-[#0a0a0a]">
      {/* Hero image */}
      <div className="relative h-[45vh] md:h-[55vh] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-black/20" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-neutral-400 mb-6">
          <Link to="/" className="hover:text-orange-500 transition-colors">
            الرئيسية
          </Link>
          <i className="fa-solid fa-chevron-left text-[10px]" />
          <Link to="/blog" className="hover:text-orange-500 transition-colors">
            المدونة
          </Link>
          <i className="fa-solid fa-chevron-left text-[10px]" />
          <span className="text-neutral-600 truncate max-w-[200px]">
            {post.title}
          </span>
        </nav>

        <div className="flex items-center gap-3 mb-5">
          <Link
            to={`/blog?category=${encodeURIComponent(post.category)}`}
            className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20 hover:bg-orange-500/20 transition-colors"
          >
            {post.category}
          </Link>
          <span className="flex items-center gap-1 text-sm text-neutral-500">
            <i className="fa-regular fa-clock" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
          {post.title}
        </h1>

        {/* Author card */}
        <div className="flex items-center justify-between flex-wrap gap-4 pb-8 mb-8 border-b border-[#262626]">
          <div className="flex items-center gap-4">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-[#262626]"
            />
            <div>
              <p className="text-white font-semibold">{post.author.name}</p>
              <p className="text-sm text-neutral-500">{post.author.role}</p>
            </div>
          </div>
          <span className="text-sm text-neutral-500 flex items-center gap-2">
            <i className="fa-regular fa-calendar" />
            {formatArabicDate(post.date)}
          </span>
        </div>

        {/* Content */}
        <div className="mb-12">{renderContent(post.content)}</div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-16">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 bg-[#161616] border border-[#262626] text-neutral-400 text-sm rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-[#111111] border-t border-[#262626] py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title text-white mb-10">مقالات ذات صلة</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((related) => (
                <PostCard key={related.id} post={related} view="grid" />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default BlogDetails;

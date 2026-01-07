import { Link } from 'react-router-dom'

export default function BlogCard({ post }) {
  return (
    <article className="card p-5 flex flex-col">
      <div className="text-xs text-slate-500">{new Date(post.date).toLocaleDateString()}</div>
      <h3 className="mt-2 text-lg">
        <Link to={`/blog/${post.slug}`} className="hover:text-primary">{post.title}</Link>
      </h3>
      {post.image ? (
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="mt-3 w-full h-40 object-cover rounded-md"
        />
      ) : null}
      <p className="mt-2 text-slate-600 text-sm flex-1">{post.excerpt}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {post.tags?.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-700">{t}</span>
        ))}
      </div>
      <div className="mt-4">
        <Link to={`/blog/${post.slug}`} className="text-sm text-primary font-medium">Read more →</Link>
      </div>
    </article>
  )
}

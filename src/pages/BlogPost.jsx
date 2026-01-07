import { Link, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import Seo from '../components/Seo.jsx'

export default function BlogPost() {
  const { slug } = useParams()
  const { posts } = useApp()
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <section className="max-w-3xl mx-auto container-px py-12">
        <h1 className="text-2xl">Article not found</h1>
        <p className="mt-2 text-slate-600">The article you are looking for does not exist.</p>
        <div className="mt-6"><Link to="/blog" className="text-primary">Back to blog</Link></div>
      </section>
    )
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const shareImage = post.image || '/favicon.svg'

  return (
    <article className="max-w-3xl mx-auto container-px py-12">
      <Seo
        title={`${post.title} | Al-Falah Capital`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        image={shareImage}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          datePublished: post.date,
          dateModified: post.date,
          description: post.excerpt,
          image: origin ? origin + shareImage : undefined,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': origin ? origin + `/blog/${post.slug}` : undefined,
          },
          author: { '@type': 'Organization', name: 'Al-Falah Capital' },
          publisher: { '@type': 'Organization', name: 'Al-Falah Capital', logo: { '@type': 'ImageObject', url: origin ? origin + '/favicon.svg' : undefined } },
        }}
      />
      <div className="text-xs text-slate-500">{new Date(post.date).toLocaleDateString()}</div>
      <h1 className="text-3xl mt-2">{post.title}</h1>
      {post.image ? (
        <img
          src={post.image}
          alt={post.title}
          loading="eager"
          decoding="async"
          className="mt-4 w-full rounded-lg object-cover"
        />
      ) : null}
      <div className="mt-4 prose prose-slate max-w-none">
        {post.contentHtml ? (
          <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
        ) : (
          <p>{post.content}</p>
        )}
      </div>
      <div className="mt-6"><Link to="/blog" className="text-primary">← Back to blog</Link></div>
    </article>
  )
}

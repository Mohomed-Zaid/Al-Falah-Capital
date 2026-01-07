import BlogCard from '../components/BlogCard.jsx'
import Seo from '../components/Seo.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function Blog() {
  const { posts } = useApp()
  return (
    <section className="max-w-7xl mx-auto container-px py-12">
      <Seo
        title="Islamic Investing Blog | Al-Falah Capital"
        description="Insights on Shariah investing, sukuk, screening methodologies, purification, and ethical finance."
        path="/blog"
        type="website"
        image="/favicon.svg"
      />
      <h1 className="text-3xl">Blog</h1>
      <p className="mt-3 text-slate-600 max-w-prose">Insights on Shariah investing, sukuk, screening methodologies, and ethical finance.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => <BlogCard key={p.id} post={p} />)}
      </div>
    </section>
  )
}

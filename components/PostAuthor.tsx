import type { Author } from '@/lib/blog'

/** Author avatar, name and role, shown on blog post cards. */
export default function PostAuthor({ author }: { author: Author }) {
  return (
    <div className="post-card-author">
      <img src={author.avatar} alt="" width={40} height={40} loading="lazy" decoding="async" />
      <span>
        <strong>{author.name}</strong>
        <small>{author.role}</small>
      </span>
    </div>
  )
}

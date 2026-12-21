import { useState } from 'react';
import { ExternalLink, Camera } from 'lucide-react';
import InstagramIcon from '../components/InstagramIcon';
import SectionHeader from '../components/SectionHeader';
import { useScrollReveal } from '../hooks/useScrollReveal';
import instagramData from '../content/instagram.json';

const INITIAL_POSTS = 18;

const Gallery = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_POSTS);
  const statsRef = useScrollReveal();
  const gridRef = useScrollReveal();

  const truncateCaption = (caption, maxLength = 80) => {
    if (!caption) return '';
    if (caption.length <= maxLength) return caption;
    return caption.substring(0, maxLength).trim() + '...';
  };

  const { sectionTitle, handle, profileUrl, posts } = instagramData;

  const getPostImage = (post) => post.image || post.fetchedImage || '';
  const getPostCaption = (post) => post.caption || post.fetchedCaption || '';

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      {/* Hero Section */}
      <section className="container mx-auto px-4 mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 rounded-full mb-6 text-white shadow-lg shadow-red-500/20">
            <InstagramIcon size={32} />
          </div>
          <SectionHeader
            as="h1"
            eyebrow="Life at Best Solution"
            title={sectionTitle}
            description="Catch a glimpse of our vibrant student life, faculty sessions, and top achievers."
          />
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-[#D32F2F] font-bold hover:text-red-700 transition-colors bg-red-50 px-6 py-2 rounded-full border border-red-100 hover:border-red-200"
          >
            {handle}
            <ExternalLink size={18} />
          </a>
        </div>
      </section>

      {/* Stats Bar */}
      <section ref={statsRef} className="container mx-auto px-4 mb-12">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-black/10 p-6 flex flex-col sm:flex-row items-center justify-between bs-animate-hidden" data-animate>
          <div className="flex items-center gap-4 mb-4 sm:mb-0">
            <div className="bg-gray-100 p-3 rounded-xl text-gray-700">
              <Camera size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0A0A0A]">{posts?.length || 0}</p>
              <p className="text-gray-500 text-sm font-medium">Recent Posts</p>
            </div>
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D32F2F] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#b72424] transition-colors shadow-lg shadow-[#D32F2F]/20"
          >
            <InstagramIcon size={20} />
            Follow on Instagram
          </a>
        </div>
      </section>

      {/* Masonry Grid */}
      <section ref={gridRef} className="container mx-auto px-4">
        {(!posts || posts.length === 0) ? (
          <div className="max-w-2xl mx-auto text-center py-20 bg-white rounded-2xl border border-black/10 bs-animate-hidden" data-animate>
            <InstagramIcon className="mx-auto text-gray-300 mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-700 mb-2">No posts yet</h3>
            <p className="text-gray-500">Check back soon for updates from our Instagram feed.</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 max-w-7xl mx-auto">
            {posts.slice(0, visibleCount).map((post, index) => {
              const imageSrc = getPostImage(post);
              const caption = getPostCaption(post);
              return (
                <a
                  key={index}
                  href={post.instagramUrl || profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block break-inside-avoid relative rounded-2xl border border-black/10 overflow-hidden group hover:shadow-md transition-all bg-slate-100 bs-animate-hidden bs-stagger-${(index % 5) + 1}`}
                  data-animate
                >
                  {imageSrc ? (
                    <>
                      <img
                        src={imageSrc}
                        alt={caption ? truncateCaption(caption, 40) : 'Instagram Post'}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-102"
                        loading="lazy"
                        decoding="async"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        {caption && (
                          <p className="text-white text-sm font-medium mb-3 line-clamp-3 leading-relaxed">
                            {truncateCaption(caption, 120)}
                          </p>
                        )}
                        <div className="flex items-center justify-between text-xs text-white/90">
                          <div className="flex items-center gap-1.5 font-bold text-[#FFC107]">
                            <InstagramIcon size={16} />
                            <span>View on Instagram</span>
                          </div>
                          {post.date && (
                            <span className="text-white/60 font-medium">
                              {post.date}
                            </span>
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="aspect-square bg-gradient-to-br from-purple-100 via-pink-50 to-orange-50 flex flex-col items-center justify-center gap-3 p-6 text-center">
                      <InstagramIcon size={36} className="text-pink-400" />
                      {caption && <p className="text-xs text-gray-600 line-clamp-2 px-2">{caption}</p>}
                      <p className="text-xs text-gray-500 font-medium">View on Instagram</p>
                    </div>
                  )}
                </a>
              );
            })}
          </div>
        )}
      </section>

      {posts && posts.length > visibleCount && (
        <div className="container mx-auto px-4 mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 18)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] hover:bg-[#D32F2F] text-white px-8 py-3.5 text-sm font-bold transition-colors shadow-md"
          >
            Load More Posts ({posts.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;

export const categories = [
  "Technology", "Design", "Lifestyle", "Business", "Health", "Travel", "Food"
];

export const authors = [
  { id: 1, name: "Alex Rivera", avatar: "https://i.pravatar.cc/150?u=alex", role: "Chief Editor" },
  { id: 2, name: "Sarah Chen", avatar: "https://i.pravatar.cc/150?u=sarah", role: "Senior Writer" },
  { id: 3, name: "Marcus Thorne", avatar: "https://i.pravatar.cc/150?u=marcus", role: "Tech Specialist" }
];

export const ads = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  title: `Premium Ad ${i + 1}`,
  description: "Experience the next generation of digital products with our exclusive offer.",
  image: `https://picsum.photos/seed/ad${i + 1}/600/400`,
  cta: "Learn More",
  link: "#",
  animationType: ["fade", "slide", "zoom"][i % 3],
  delay: (i % 5) * 0.2,
  duration: 0.5 + (i % 3) * 0.2
}));

export const posts = Array.from({ length: 55 }).map((_, i) => ({
  id: i + 1,
  title: [
    "The Future of Artificial Intelligence in 2026",
    "Minimalist Design: Why Less is More",
    "A Guide to Sustainable Living in Modern Cities",
    "The Rise of Remote Work and Global Collaboration",
    "Digital Nomadism: Secrets to Success",
    "The Art of Modern Web Development",
    "Healthy Habits for Busy Professionals",
    "Exploring the Hidden Gems of Southeast Asia",
    "Mastering the Craft of Creative Writing",
    "The Impact of Blockchain on Modern Finance"
  ][i % 10] + (i > 10 ? ` - Part ${Math.floor(i / 10) + 1}` : ""),
  excerpt: "Discover how the latest trends are shaping our world and what you can do to stay ahead of the curve in this comprehensive guide.",
  content: `
    <h2>Introduction</h2>
    <p>In today's rapidly evolving landscape, staying informed is more critical than ever. This post explores the core concepts that are driving change across industries.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    
    <img src="https://picsum.photos/seed/post${i + 1}/1200/600" alt="Post Hero" />
    
    <h2>The Core Pillars</h2>
    <p>Sustainability and innovation are the two main pillars of our current era. Companies that fail to adapt are finding it increasingly difficult to compete.</p>
    <ul>
      <li>Innovative Thinking</li>
      <li>User-Centric Design</li>
      <li>Global Connectivity</li>
      <li>Environmental Responsibility</li>
    </ul>
    
    <h2>Case Studies</h2>
    <p>Let's look at some real-world examples where these principles have been applied with remarkable success.</p>
    <blockquote>
      "The best way to predict the future is to create it." - Peter Drucker
    </blockquote>
    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    
    <h2>Conclusion</h2>
    <p>As we look forward, the integration of technology and human-centric values will continue to be the primary driver of growth and development.</p>
  `,
  category: categories[i % categories.length],
  author: authors[i % authors.length],
  date: new Date(2026, 0, 1 + i).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: `${5 + (i % 10)} min read`,
  image: `https://picsum.photos/seed/postimg${i + 1}/800/500`,
  tags: ["Innovation", "Trends", "Digital"],
  likes: 120 + (i * 5),
  featured: i < 5
}));

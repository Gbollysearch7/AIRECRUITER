'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Target, ArrowLeft, Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in Recruitment: 2024 Trends',
    excerpt: 'Explore how artificial intelligence is transforming the way companies find and hire talent. From semantic search to predictive analytics.',
    author: 'Gbolahan Alli',
    authorAvatar: '/team/gbolahan.jpg',
    date: 'Nov 20, 2024',
    readTime: '5 min read',
    category: 'AI & Technology',
    image: '/blog/ai-recruitment.jpg',
  },
  {
    id: 2,
    title: 'Why Passive Candidates Are Your Best Hires',
    excerpt: 'Learn why the best talent often isn\'t actively looking for jobs, and how to effectively reach and engage passive candidates.',
    author: 'Sarah Chen',
    authorAvatar: '/team/sarah.jpg',
    date: 'Nov 15, 2024',
    readTime: '4 min read',
    category: 'Recruiting Tips',
    image: '/blog/passive-candidates.jpg',
  },
  {
    id: 3,
    title: 'Building a Diverse Tech Team: A Practical Guide',
    excerpt: 'Diversity isn\'t just a buzzword—it\'s a competitive advantage. Here\'s how to build a truly diverse engineering team.',
    author: 'Michael Torres',
    authorAvatar: '/team/michael.jpg',
    date: 'Nov 10, 2024',
    readTime: '6 min read',
    category: 'Diversity & Inclusion',
    image: '/blog/diverse-team.jpg',
  },
  {
    id: 4,
    title: 'Semantic Search vs. Boolean: Why Context Matters',
    excerpt: 'Traditional Boolean search is limited. See how semantic search understands context and delivers better candidate matches.',
    author: 'Emily Zhang',
    authorAvatar: '/team/emily.jpg',
    date: 'Nov 5, 2024',
    readTime: '5 min read',
    category: 'AI & Technology',
    image: '/blog/semantic-search.jpg',
  },
  {
    id: 5,
    title: 'Reducing Time-to-Hire by 50%: A Case Study',
    excerpt: 'How one fast-growing startup used AI-powered recruiting to cut their time-to-hire in half while improving candidate quality.',
    author: 'Gbolahan Alli',
    authorAvatar: '/team/gbolahan.jpg',
    date: 'Oct 28, 2024',
    readTime: '7 min read',
    category: 'Case Studies',
    image: '/blog/case-study.jpg',
  },
  {
    id: 6,
    title: 'The Hidden Costs of Bad Hires (And How to Avoid Them)',
    excerpt: 'A bad hire can cost up to 30% of the employee\'s annual salary. Here\'s how to make better hiring decisions.',
    author: 'Sarah Chen',
    authorAvatar: '/team/sarah.jpg',
    date: 'Oct 20, 2024',
    readTime: '4 min read',
    category: 'Recruiting Tips',
    image: '/blog/bad-hires.jpg',
  },
];

const categories = ['All', 'AI & Technology', 'Recruiting Tips', 'Diversity & Inclusion', 'Case Studies'];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Talist.ai</span>
            </Link>
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary">
              Blog
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Insights on AI-Powered
              <span className="text-primary"> Recruitment</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tips, trends, and best practices to help you hire smarter and faster.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category, idx) => (
              <Button
                key={idx}
                variant={idx === 0 ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full overflow-hidden group cursor-pointer">
                  <div className="aspect-video bg-muted relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <Target className="w-12 h-12 text-primary/40" />
                    </div>
                  </div>
                  <div className="p-6">
                    <Badge variant="secondary" className="mb-3 text-xs">
                      {post.category}
                    </Badge>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={post.authorAvatar} />
                          <AvatarFallback>
                            {post.author.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Posts
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Get the latest recruitment insights and AI trends delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <Button className="bg-white text-primary hover:bg-white/90">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">Talist.ai</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              © 2024 Talist.ai. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
              <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

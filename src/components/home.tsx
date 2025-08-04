import React, { useState } from "react";
import FeaturedNewsCard from "./FeaturedNewsCard";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Search,
  Filter,
  TrendingUp,
  Globe,
  Users,
  Building,
} from "lucide-react";

interface HomeProps {
  featuredNews?: {
    title: string;
    description: string;
    imageUrl: string;
    source: string;
    timestamp: string;
    url: string;
  };
}

const Home: React.FC<HomeProps> = ({
  featuredNews = {
    title:
      "President Marcos Signs New Economic Recovery Act to Boost Philippine GDP",
    description:
      "President Ferdinand Marcos Jr. signed the comprehensive Economic Recovery and Growth Act today, aimed at accelerating the Philippines' post-pandemic recovery. The legislation includes tax incentives for local businesses, infrastructure investments, and support for overseas Filipino workers returning home.",
    imageUrl:
      "https://images.unsplash.com/photo-1555848962-6e79363ec5f1?w=1200&q=80",
    source: "Philippine Daily Inquirer",
    timestamp: "2 hours ago",
    url: "#",
  },
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = [
    "All",
    "Politics",
    "Economy",
    "International",
    "Local Government",
    "Elections",
    "Policy",
  ];

  const trendingTopics = [
    { name: "Economic Recovery", count: 45 },
    { name: "Infrastructure", count: 32 },
    { name: "Education Reform", count: 28 },
    { name: "Healthcare", count: 24 },
  ];

  const philippineNews = [
    {
      title: "Senate Approves Universal Healthcare Expansion Bill",
      description:
        "The Philippine Senate unanimously passed the Universal Healthcare Expansion Act, extending coverage to 5 million more Filipinos.",
      source: "Manila Bulletin",
      timestamp: "4 hours ago",
      category: "Healthcare",
      imageUrl:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&q=80",
    },
    {
      title: "ASEAN Summit: Philippines Hosts Regional Trade Discussions",
      description:
        "President Marcos leads crucial trade negotiations with Southeast Asian partners to strengthen regional economic cooperation.",
      source: "The Philippine Star",
      timestamp: "6 hours ago",
      category: "International",
      imageUrl:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80",
    },
    {
      title: "Metro Manila Traffic Solutions: New Railway Project Approved",
      description:
        "The Department of Transportation announces the approval of the Metro Manila Subway Phase 2, expected to reduce traffic by 30%.",
      source: "Rappler",
      timestamp: "8 hours ago",
      category: "Infrastructure",
      imageUrl:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Globe className="h-8 w-8" />
                Philippine News Hub
              </h1>
              <p className="text-blue-100 mt-1">
                Your trusted source for Philippine political news and analysis
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search news..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64 bg-white/10 border-white/20 text-white placeholder:text-blue-200"
                />
              </div>
              <Button
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Category Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-blue-600 hover:bg-blue-700"
                    : ""
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <section className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-slate-800 flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                  Featured Story
                </h2>
                <div className="text-sm text-slate-500">Updated every hour</div>
              </div>

              <FeaturedNewsCard
                title={featuredNews.title}
                description={featuredNews.description}
                imageUrl={featuredNews.imageUrl}
                source={featuredNews.source}
                timestamp={featuredNews.timestamp}
                articleUrl={featuredNews.url}
              />
            </section>

            <Separator className="my-8" />

            <section>
              <h2 className="text-2xl font-semibold text-slate-800 mb-6">
                Latest Philippine News
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {philippineNews.map((article, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="h-48 overflow-hidden">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {article.category}
                        </Badge>
                        <span className="text-xs text-slate-500">
                          {article.timestamp}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-slate-600 text-sm mb-3 line-clamp-3">
                        {article.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-slate-500 font-medium">
                          {article.source}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-blue-600 hover:text-blue-700"
                        >
                          Read more
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Trending Topics */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-red-500" />
                  Trending Topics
                </h3>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-slate-700">
                        {topic.name}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {topic.count}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">
                  Today's Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Users className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-800">
                        Active Readers
                      </div>
                      <div className="text-xs text-slate-500">
                        12,847 online
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Building className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-800">
                        Articles Published
                      </div>
                      <div className="text-xs text-slate-500">47 today</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg shadow-md p-6 text-white">
                <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
                <p className="text-blue-100 text-sm mb-4">
                  Get the latest Philippine political news delivered to your
                  inbox.
                </p>
                <div className="space-y-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-200"
                  />
                  <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-slate-800 text-slate-300 py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Globe className="h-6 w-6" />
                Philippine News Hub
              </h3>
              <p className="text-slate-400 mb-4">
                Your trusted source for Philippine political news, analysis, and
                insights. Committed to delivering accurate, timely, and unbiased
                reporting.
              </p>
              <div className="flex space-x-4">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  Facebook
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  Twitter
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  YouTube
                </Button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Categories</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Philippine Politics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Economy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    International Relations
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Local Government
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Elections
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Policy & Law
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Editorial Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Advertise
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-slate-400">
                © 2024 Philippine News Hub. All rights reserved.
              </p>
              <p className="text-sm text-slate-400 mt-2 md:mt-0">
                Proudly serving the Filipino community worldwide
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

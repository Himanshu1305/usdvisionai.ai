import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { List } from 'lucide-react';

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
}

export default function TableOfContents({ content }: TableOfContentsProps) {
  const [tocItems, setTocItems] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    // Extract headings from content
    const headingRegex = /^(#{2,3})\s+(.+)$/gm;
    const items: TOCItem[] = [];
    let match;

    while ((match = headingRegex.exec(content)) !== null) {
      const level = match[1].length;
      const text = match[2].trim();
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      
      items.push({ id, text, level });
    }

    setTocItems(items);

    // Set up intersection observer for active section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -80% 0px' }
    );

    // Observe all headings after a short delay to ensure they're rendered
    setTimeout(() => {
      items.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) {
          observer.observe(element);
        }
      });
    }, 100);

    return () => observer.disconnect();
  }, [content]);

  if (tocItems.length < 3) {
    return null; // Don't show TOC for short articles
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <Card className="luxury-card sticky top-24 border-[#c9a961]/30">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <List className="w-5 h-5 text-[#c9a961]" />
          <h3 className="text-lg font-semibold text-[#c9a961] font-serif">Table of Contents</h3>
        </div>
        <nav>
          <ul className="space-y-2">
            {tocItems.map((item) => (
              <li
                key={item.id}
                className={`${item.level === 3 ? 'ml-4' : ''}`}
              >
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left text-sm transition-colors hover:text-[#c9a961] ${
                    activeId === item.id
                      ? 'text-[#c9a961] font-semibold'
                      : 'text-gray-400'
                  }`}
                >
                  {item.text}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </CardContent>
    </Card>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';
import { TOOL_INDEX } from '@/lib/linkTargets';

/**
 * Cross link strip for the four free tools pages. The tools carried
 * only 2 to 3 inbound content links each in the Dec 11, 2026 link
 * audit; this strip (rendered on every tools page, listing the other
 * three) plus the SeoPageLayout tool cards are the structural fix.
 * Labels and text come from the linkTargets tool inventory, condensed
 * from each tool page's own meta description.
 */
export default function ToolsNav({ current }: { current: string }) {
  const others = TOOL_INDEX.filter((tool) => tool.href !== current);
  if (others.length === 0) return null;
  return (
    <section className="py-12 bg-white border-t border-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">More free fence tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {others.map((tool) => (
              <Link
                key={tool.href}
                to={tool.href}
                className="block bg-white rounded-lg p-5 shadow-sm border border-secondary hover:border-texas-terracotta transition-colors"
              >
                <span className="font-semibold text-foreground">{tool.label}</span>
                <span className="block text-sm text-muted-foreground leading-relaxed mt-1">{tool.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

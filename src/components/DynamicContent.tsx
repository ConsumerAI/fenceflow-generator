import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { ServiceType } from '@/lib/types';
import { SupabaseClient } from '@supabase/supabase-js';
import type { Database as GeneratedDatabase } from '@/integrations/supabase/types';
import SocialProof from '@/components/SocialProof';

type Database = {
  public: {
    Functions: {
      get_cached_content: {
        Args: { p_cache_key: string };
        Returns: string;
      };
      cache_content: {
        Args: { 
          p_cache_key: string;
          p_cache_content: string;
          p_expire_days: number;
        };
        Returns: void;
      };
    };
  };
};

interface DynamicContentProps {
  cityName: string;
  serviceName?: ServiceType;
  onContactClick?: () => void;
  // Remove the content prop as it's not required by how we're using the component
}

const typedSupabase = supabase as unknown as SupabaseClient<Database>;

const cleanContent = (content: string): string => {
  if (!content) return '';
  
  return content
    // Remove ```html tags and standalone backticks
    .replace(/```html\s*/g, '')
    .replace(/```\s*$/g, '')
    .replace(/^\s*```\s*$/gm, '')
    // Remove meta-comments about SEO/content/structure
    .replace(/This content is designed to be.*$/gm, '')
    .replace(/Note: This content is optimized.*$/gm, '')
    .replace(/This structured,? engaging content.*$/gm, '')
    .replace(/.*effectively communicates the value.*$/gm, '')
    .replace(/.*promoting convenience and time savings\..*$/gm, '')
    // Remove standalone dots and ellipsis
    .replace(/^\s*\.{3}\s*$/gm, '')
    .replace(/\s*\.{3}\s*$/g, '')
    // Clean up any extra newlines that might be left
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

const LoadingSkeleton = () => (
  <div className="animate-pulse space-y-8">
    <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto"></div>
    <div className="space-y-4">
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-4/6"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
    </div>
    <div className="space-y-4">
      <div className="h-6 bg-gray-200 rounded w-1/3"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-4/6"></div>
    </div>
    <div className="space-y-4">
      <div className="h-6 bg-gray-200 rounded w-1/3"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-4/6"></div>
    </div>
  </div>
);

const DynamicContent: React.FC<DynamicContentProps> = ({ 
  cityName, 
  serviceName = ServiceType.ResidentialFencing, 
  onContactClick 
}) => {
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Remove marked configuration since we're not using it anymore
  
  useEffect(() => {
    const fetchContent = async () => {
      if (!cityName) return;
      
      try {
        setIsLoading(true);
        
        // Generate a cache key based on city and optional service
        const cacheKey = serviceName !== ServiceType.ResidentialFencing 
          ? `${cityName.toLowerCase()}-${String(serviceName).toLowerCase().replace(/\s+/g, '-')}-dynamic`
          : `${cityName.toLowerCase()}-dynamic`;
        
        console.log('Attempting to fetch cached content for:', cacheKey);
        
        // Use RPC function to get cached content
        const { data: cachedContent, error: cacheError } = await typedSupabase
          .rpc('get_cached_content', { p_cache_key: cacheKey });
        
        if (!cacheError && cachedContent) {
          console.log('Found cached dynamic content for:', cacheKey);
          setContent(cleanContent(cachedContent));
          setIsLoading(false);
          return;
        }
        
        // No cached content, generate new content
        console.log(`No cache found. Attempting to generate new content for ${cityName} and ${serviceName}`);
        
        const promptTemplate = `You are an elite-level professional content writer specializing in fence installation and athletic court construction. Create rich, SEO-optimized content for ${cityName}, Texas focusing on ${String(serviceName)} that presents Fences Texas as the local estimate desk for fence work: a free estimate first, then one contractor call within one business day and a free measurement.

CRITICAL REQUIREMENTS:
1. ALWAYS use "Fences Texas" as the company name
2. NEVER include any CTAs, contact information, or form references
3. NEVER include internal notes about SEO or content strategy
4. NEVER mention being a contractor - we connect homeowners with contractors
5. Use the exact markdown structure provided below
6. STOP after the "Quality Installation" section - do not add any additional sections

FORMAT YOUR RESPONSE WITH THIS EXACT STRUCTURE AND MARKDOWN:

# ${String(serviceName)} Services in ${cityName}, Texas

For homeowners improving the beauty, security, and value of a property in **${cityName}, Texas**, Fences Texas connects you with one local ${String(serviceName).toLowerCase()} contractor. Send one form and that contractor calls within one business day to schedule your free measurement. With a deep understanding of ${cityName}'s unique needs, we help you get the right fence that complements your home while addressing local conditions and regulations.

## Why Choose Fences Texas for ${String(serviceName)}?

### Local Expertise
[Write a paragraph about local knowledge, mentioning specific neighborhoods, developments, or landmarks]

### Tailored Solutions for Local Conditions
[Write about local weather, soil conditions, and specific challenges]

#### Materials Our Contractors Specialize In
- **[Material 1]**: [Brief description of benefits]
- **[Material 2]**: [Brief description of benefits]
- **[Material 3]**: [Brief description of benefits]

## The Benefits of Professional ${String(serviceName)}

### Enhanced Privacy and Security
[Write about privacy and security benefits]

### Increased Property Value
[Write about property value benefits]

### Customization Options
[Write about customization possibilities]

## Our Comprehensive Process

### 1. Initial Consultation
[Describe the consultation process]

### 2. One Contractor Call
[Explain that one local contractor calls within one business day to schedule the free measurement]

### 3. Quality Installation
[Describe the installation process]`;
        
        // Try generate-city-content directly (removing the first attempt that always fails)
        try {
          console.log('Calling generate-city-content function...');
          const { data, error } = await supabase.functions.invoke('generate-city-content', {
            body: {
              cityName,
              serviceName: String(serviceName),
              prompt: promptTemplate
            }
          });

          if (error) {
            console.error("Error with generate-city-content:", error);
            return;
          }

          if (data?.content) {
            console.log("Successfully generated content, caching...");
            const cleanedContent = cleanContent(data.content);
            
            // Cache the cleaned content
            const { error: cachingError } = await typedSupabase
              .rpc('cache_content', { 
                p_cache_key: cacheKey,
                p_cache_content: cleanedContent,
                p_expire_days: 30
              });
            
            if (cachingError) {
              console.error("Error caching content:", cachingError);
            } else {
              console.log("Successfully cached content");
            }
            
            setContent(cleanedContent);
          } else {
            console.error("No content received from function");
          }
        } catch (invokeError) {
          console.error("Error invoking function:", invokeError);
        }
      } catch (error) {
        console.error("Error in dynamic content generation:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchContent();
  }, [cityName, serviceName]);

  const handleContactClick = () => {
    const quoteElement = document.getElementById('quote');
    if (quoteElement) {
      // Update URL with hash for page reloads
      window.location.hash = 'quote';
      quoteElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      // Add and remove shake class to trigger animation
      quoteElement.classList.add('animate-shake');
      setTimeout(() => {
        quoteElement.classList.remove('animate-shake');
      }, 2000);
    }
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {content ? (
            <article>
              <div 
                className="prose prose-lg max-w-none
                  prose-headings:font-display
                  prose-h1:text-4xl prose-h1:md:text-5xl prose-h1:font-bold prose-h1:text-center prose-h1:mb-8 prose-h1:text-foreground
                  prose-h2:text-3xl prose-h2:font-bold prose-h2:text-texas-earth prose-h2:mt-12 prose-h2:mb-6
                  prose-h3:text-2xl prose-h3:font-semibold prose-h3:text-texas-terracotta prose-h3:mt-8 prose-h3:mb-4
                  prose-h4:text-xl prose-h4:font-medium prose-h4:text-texas-earth/80 prose-h4:mt-6 prose-h4:mb-3
                  prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-4
                  prose-strong:text-foreground prose-strong:font-semibold
                  prose-em:text-texas-terracotta prose-em:font-medium
                  prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-6 prose-ul:space-y-2
                  prose-li:text-muted-foreground prose-li:marker:text-texas-terracotta
                  prose-a:text-texas-terracotta prose-a:no-underline hover:prose-a:text-texas-earth"
                dangerouslySetInnerHTML={{ __html: content }} 
              />
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  className="w-full sm:w-[240px] h-[48px] text-base bg-texas-terracotta text-white hover:bg-texas-earth transition-colors"
                  onClick={handleContactClick}
                >
                  Get My Free Estimate
                </Button>
                <SocialProof />
              </div>
            </article>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No content available.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DynamicContent;

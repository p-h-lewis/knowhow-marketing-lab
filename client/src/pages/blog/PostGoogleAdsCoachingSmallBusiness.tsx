// /blog/google-ads-coaching-for-small-business
// Design: White/light contemporary, Space Grotesk + DM Sans, amber #E98C28, teal #318599
// Target keyword: "google ads coaching for small business"
// Internal links: → /courses/google-ads, → /pricing, → /about, → /blog/google-ads-coaching-for-marketers, → /blog/seo-and-analytics-coaching-for-marketers, → /blog/the-ultimate-guide-to-google-ads-bidding-strategies, → /blog/the-ultimate-guide-to-google-ads-campaign-types
// Schema: BlogPosting, FAQPage, BreadcrumbList

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import Footer from '@/components/Footer';
import { Link } from 'wouter';

const POST_CONTENT = `<p>Google Ads can work really well for small businesses, but it can also drain your budget fast if you don't know what you're doing. The problem is that most Google Ads advice is written for big companies with big teams. Small businesses need something different: practical coaching that fits a smaller budget and a smaller team.</p>

<p>This post explains what Google Ads coaching for small business looks like, what it costs, and how to get the most out of it without wasting money.</p>

<h2 id="why-small-businesses-struggle-with-google-ads">Why Small Businesses Struggle with Google Ads</h2>

<p>Small businesses face a specific set of challenges with Google Ads that larger companies don't have:</p>

<ul class="wp-block-list">
<li><strong>Smaller budgets mean less room for error.</strong> If you're spending $500-$2,000 per month, every dollar matters. A poorly structured campaign or the wrong bidding strategy can burn through your budget in days with nothing to show for it.</li>
<li><strong>No dedicated ads team.</strong> In most small businesses, the person running Google Ads is also doing everything else, social media, email, the website, customer service. They don't have hours to spend learning the platform from scratch.</li>
<li><strong>Google's interface is designed to spend your money.</strong> The default settings in Google Ads, broad match keywords, Smart Bidding with no conversion data, auto-applied recommendations, are not optimized for small business budgets. They're optimized for Google's revenue.</li>
<li><strong>Conversion tracking is often broken or missing.</strong> Without accurate conversion tracking, Google's algorithm has no idea what a good result looks like. It will spend your budget, but it won't learn what's working.</li>
</ul>

<p>Good coaching addresses all of these problems directly. It gives you a clear setup that works for your budget, and it teaches you what to watch so you can manage the account yourself.</p>

<h2 id="what-google-ads-coaching-for-small-business-looks-like">What Google Ads Coaching for Small Business Looks Like</h2>

<p>The best coaching for small businesses is practical and account-specific. It is not a generic course, it is someone looking at your actual account and telling you what to fix.</p>

<p>A good coaching session for a small business typically covers:</p>

<ul class="wp-block-list">
<li><strong>Conversion tracking check:</strong> Is your conversion tracking set up correctly in Google Ads and GA4? This is the single most important thing to get right. Without it, nothing else works properly.</li>
<li><strong>Campaign structure review:</strong> Are your campaigns and ad groups set up in a way that gives Google clear signals? Small businesses often have too many keywords in a single ad group, which makes it hard to write relevant ads and hurts Quality Score.</li>
<li><strong>Budget allocation:</strong> Is your budget spread across too many campaigns? For small budgets, it is usually better to focus on one or two campaigns that are working rather than spreading thin across five.</li>
<li><strong>Bidding strategy:</strong> Are you on the right bidding strategy for your conversion volume? Most small businesses should start with Manual CPC or Maximize Clicks until they have at least 30 conversions per month. Moving to Target CPA or Target ROAS too early is one of the most common mistakes.</li>
<li><strong>Negative keywords:</strong> Are you blocking irrelevant searches? Without a solid negative keyword list, broad match and phrase match keywords will show your ads to people who will never buy from you.</li>
</ul>

<h2 id="how-much-does-google-ads-coaching-cost-for-small-businesses">How Much Does Google Ads Coaching Cost for Small Businesses?</h2>

<p>This is where a lot of small businesses get stuck. One-on-one Google Ads coaching from a specialist typically costs $150-$500 per hour. For a small business spending $1,000 per month on ads, that can feel like a lot.</p>

<p>There are a few options depending on your budget:</p>

<ul class="wp-block-list">
<li><strong>One-on-one coaching ($150-$500/hour):</strong> The most personalized option. A specialist looks at your account, gives you specific recommendations, and answers your questions. Best for businesses that need fast results and have a budget for it.</li>
<li><strong>Group coaching ($29-$99/month):</strong> You join a group session where a specialist reviews accounts and answers questions live. Less personalized than one-on-one, but you still get specific feedback on your account. This is what The Lab offers, live Wednesday sessions where Phelan looks at real accounts for $29.99 CAD/month.</li>
<li><strong>Self-directed learning:</strong> A good course can teach you the fundamentals so you can manage your own account. The <a href="/courses/google-ads" style="color:#318599;text-decoration:underline;">KnowHow Google Ads course</a> (included in The Lab, $29.99 CAD/mo) covers everything from campaign types to bidding strategies.</li>
</ul>

<p>For most small businesses, the best approach is to start with the free course to understand the basics, then use group coaching to get feedback on your specific account. This gives you the knowledge to manage the account yourself while still getting expert eyes on what you're doing.</p>

<h2 id="the-most-important-things-to-fix-first">The Most Important Things to Fix First</h2>

<p>If you're a small business running Google Ads right now, here are the highest-priority things to check before anything else:</p>

<h3 class="wp-block-heading">1. Fix Your Conversion Tracking</h3>
<p>Go to your Google Ads account → Tools → Conversions. Do you have at least one conversion action set up and recording data? If not, this is your first job. Without conversion tracking, Google has no idea what a good outcome looks like for your business. It will spend your budget, but it won't optimize for results.</p>

<h3 class="wp-block-heading">2. Check Your Search Terms Report</h3>
<p>Go to Keywords → Search Terms. Look at what searches are actually triggering your ads. If you see a lot of irrelevant searches, you need to add negative keywords. This is one of the fastest ways to stop wasting budget.</p>

<h3 class="wp-block-heading">3. Check Your Bidding Strategy</h3>
<p>If you have fewer than 30 conversions per month, you should probably be on Manual CPC or Maximize Clicks, not Target CPA or Target ROAS. Smart Bidding needs data to work. Without enough conversions, it will make poor decisions. See our <a href="/blog/the-ultimate-guide-to-google-ads-bidding-strategies" style="color:#318599;text-decoration:underline;">complete guide to Google Ads bidding strategies</a> for more detail on when to switch.</p>

<h3 class="wp-block-heading">4. Check Your Campaign Type</h3>
<p>Are you running the right type of campaign for your goal? Search campaigns are usually the best starting point for small businesses because they show ads to people who are actively searching for what you offer. Performance Max can work well once you have conversion data, but it is harder to control and diagnose. Read our <a href="/blog/the-ultimate-guide-to-google-ads-campaign-types" style="color:#318599;text-decoration:underline;">guide to Google Ads campaign types</a> to understand the differences.</p>

<h2 id="how-knowhow-marketing-lab-helps-small-businesses">How KnowHow Marketing Lab Helps Small Businesses</h2>

<p>KnowHow Marketing Lab was built specifically for small and medium-sized businesses that want to manage their own marketing without paying agency fees. The <a href="/courses/google-ads" style="color:#318599;text-decoration:underline;">Google Ads course</a> (included in The Lab, $29.99 CAD/mo) covers the foundations, campaign types, bidding, ad groups, and performance analysis, at a level that is easy to understand even if you have never run ads before.</p>

<p>For businesses that want live coaching on their actual accounts, <a href="/pricing" style="color:#318599;text-decoration:underline;">The Lab membership</a> includes a live Wednesday session every week where Phelan reviews real accounts and gives specific recommendations. At $29.99 CAD/month, it is designed to be accessible for small businesses.</p>

<p>If you are also looking for help with your website's SEO and analytics alongside your Google Ads, see our post on <a href="/blog/seo-and-analytics-coaching-for-marketers" style="color:#318599;text-decoration:underline;">SEO and analytics coaching for marketers</a>. And if you are a marketing professional rather than a business owner, the <a href="/blog/google-ads-coaching-for-marketers" style="color:#318599;text-decoration:underline;">Google Ads coaching for marketers</a> post covers what to look for in a coach at a more advanced level.</p>

<h2 id="frequently-asked-questions">Frequently Asked Questions</h2>

<h3 class="wp-block-heading">Can Google Ads work for a small business with a $500/month budget?</h3>
<p>Yes, but you need to be focused. At $500/month, you should run one Search campaign targeting your highest-value keywords with exact match or tight phrase match. Spread across too many campaigns or keywords, $500 disappears quickly. A coach can help you identify the two or three keywords most likely to convert for your specific business.</p>

<h3 class="wp-block-heading">How long does it take to see results from Google Ads coaching?</h3>
<p>There is no set timeline and no guaranteed result. Fixing conversion tracking and adding negative keywords take effect quickly; bidding changes need time for the algorithm to learn. How much your results change depends on your account, budget and market.</p>

<h3 class="wp-block-heading">Do I need to hire someone to manage my Google Ads, or can I do it myself?</h3>
<p>Most small businesses can manage their own Google Ads with the right training and occasional coaching. The platform is complex, but the core tasks, checking the Search Terms report, adjusting bids, testing new ads, are manageable once you understand what you're looking at. Coaching gives you the knowledge to do this confidently without paying ongoing agency fees.</p>

<h3 class="wp-block-heading">What is the difference between Google Ads coaching and a Google Ads agency?</h3>
<p>An agency manages your account for you. Coaching teaches you to manage it yourself. For small businesses, coaching is often the better long-term investment because you build skills you keep forever. An agency relationship ends when you stop paying; the knowledge from coaching stays with you.</p>

<h3 class="wp-block-heading">Is Google Ads coaching worth it if my campaigns are already running?</h3>
<p>Yes, especially if you are not sure whether your campaigns are set up correctly. Most small business Google Ads accounts have at least one significant issue (broken conversion tracking, wrong bidding strategy, too-broad keywords) that is quietly wasting budget. A single coaching session often pays for itself by identifying and fixing one of these issues.</p>`;

export default function PostGoogleAdsCoachingSmallBusiness() {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "Google Ads Coaching for Small Business, What It Costs and How to Get Results",
      "description": "What Google Ads coaching for small business looks like, what it costs, and how to get the most out of it without wasting budget. Covers conversion tracking, bidding strategy, campaign structure, and the best coaching options for smaller budgets.",
      "datePublished": "2026-03-24",
      "dateModified": "2026-03-24",
      "author": {
        "@type": "Person",
        "name": "Phelan Lewis",
        "url": "https://knowhowmarketinglab.com/about"
      },
      "publisher": {
        "@type": "Organization",
        "name": "KnowHow Marketing Lab",
        "url": "https://knowhowmarketinglab.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://d2xsxph8kpxj0f.cloudfront.net/310419663028389518/RfGSqQsChvaaheLhAWutyi/knowhow-logo-og-Bx3mKpQnVtYeCfRsLwDuJA.png"
        }
      },
      "image": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://knowhowmarketinglab.com/blog/google-ads-coaching-for-small-business"
      },
      "keywords": ["google ads coaching for small business", "google ads small business", "google ads help small business", "ppc coaching small business", "google ads training small business"]
    });
    document.head.appendChild(script);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Can Google Ads work for a small business with a $500/month budget?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, but you need to be focused. At $500/month, run one Search campaign targeting your highest-value keywords with exact match or tight phrase match. A coach can help you identify the two or three keywords most likely to convert for your specific business." } },
        { "@type": "Question", "name": "How long does it take to see results from Google Ads coaching?", "acceptedAnswer": { "@type": "Answer", "text": "There is no set timeline and no guaranteed result. Fixing conversion tracking and adding negative keywords take effect quickly; bidding changes need time for the algorithm to learn. How much your results change depends on your account, budget and market." } },
        { "@type": "Question", "name": "Do I need to hire someone to manage my Google Ads, or can I do it myself?", "acceptedAnswer": { "@type": "Answer", "text": "Most small businesses can manage their own Google Ads with the right training and occasional coaching. Coaching gives you the knowledge to do this confidently without paying ongoing agency fees." } },
        { "@type": "Question", "name": "What is the difference between Google Ads coaching and a Google Ads agency?", "acceptedAnswer": { "@type": "Answer", "text": "An agency manages your account for you. Coaching teaches you to manage it yourself. For small businesses, coaching is often the better long-term investment because you build skills you keep forever." } },
        { "@type": "Question", "name": "Is Google Ads coaching worth it if my campaigns are already running?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, especially if you are not sure whether your campaigns are set up correctly. Most small business Google Ads accounts have at least one significant issue quietly wasting budget. A single coaching session often pays for itself by identifying and fixing one of these issues." } }
      ]
    });
    document.head.appendChild(faqScript);

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://knowhowmarketinglab.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://knowhowmarketinglab.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Google Ads Coaching for Small Business", "item": "https://knowhowmarketinglab.com/blog/google-ads-coaching-for-small-business" }
      ]
    });
    document.head.appendChild(breadcrumbScript);

    document.title = 'Google Ads Coaching for Small Business, What It Costs and How to Get Results | KnowHow Marketing Lab';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', 'What Google Ads coaching for small business looks like, what it costs, and how to get results without wasting budget. Covers conversion tracking, bidding strategy, campaign structure, and the best coaching options for smaller budgets.');
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://knowhowmarketinglab.com/blog/google-ads-coaching-for-small-business');

    return () => {
      document.head.removeChild(script);
      document.head.removeChild(faqScript);
      document.head.removeChild(breadcrumbScript);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <ReadingProgressBar />
      <Navbar />
      <main className="pt-28 pb-20">
        <article className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
            <Link href="/" className="hover:text-[#318599]">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#318599]">Blog</Link>
            <span>/</span>
            <span className="text-slate-700 truncate">Google Ads Coaching for Small Business</span>
          </nav>

          {/* Category + Date */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold px-3 py-1 rounded-full text-white" style={{ backgroundColor: '#E98C28' }}>
              Coaching
            </span>
            <time className="text-sm text-slate-500" dateTime="2026-03-24">March 24, 2026</time>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Google Ads Coaching for Small Business, What It Costs and How to Get Results
          </h1>

          {/* Author */}
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-slate-200">
            <div className="w-10 h-10 rounded-full bg-[#E98C28] flex items-center justify-center text-white font-bold text-sm">PL</div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Phelan Lewis</p>
              <p className="text-xs text-slate-500">KnowHow Marketing Lab</p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-64 md:h-96 overflow-hidden rounded-2xl mb-10">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80"
              alt="Small business owner reviewing Google Ads performance on a laptop at their desk"
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Table of Contents */}
          <nav className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-10">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">In This Article</h2>
            <ol className="list-decimal list-inside space-y-1.5">
              <li><a href="#why-small-businesses-struggle-with-google-ads" className="text-[#318599] hover:underline text-sm">Why Small Businesses Struggle with Google Ads</a></li>
              <li><a href="#what-google-ads-coaching-for-small-business-looks-like" className="text-[#318599] hover:underline text-sm">What Google Ads Coaching for Small Business Looks Like</a></li>
              <li><a href="#how-much-does-google-ads-coaching-cost-for-small-businesses" className="text-[#318599] hover:underline text-sm">How Much Does Google Ads Coaching Cost?</a></li>
              <li><a href="#the-most-important-things-to-fix-first" className="text-[#318599] hover:underline text-sm">The Most Important Things to Fix First</a></li>
              <li><a href="#how-knowhow-marketing-lab-helps-small-businesses" className="text-[#318599] hover:underline text-sm">How KnowHow Marketing Lab Helps Small Businesses</a></li>
              <li><a href="#frequently-asked-questions" className="text-[#318599] hover:underline text-sm">Frequently Asked Questions</a></li>
            </ol>
          </nav>

          {/* Article Content */}
          <div
            className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-slate-700 prose-p:leading-relaxed prose-a:text-[#318599] prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-ul:text-slate-700 prose-ol:text-slate-700 prose-li:mb-1 prose-img:rounded-xl prose-img:shadow-md prose-blockquote:border-l-[#E98C28] prose-blockquote:text-slate-600"
            dangerouslySetInnerHTML={{ __html: POST_CONTENT }}
          />

          {/* CTA */}
          <div className="mt-16 bg-gradient-to-br from-[#E98C28] to-[#d47d20] rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-3">Get coaching on your real Google Ads account</h2>
            <p className="text-white/80 mb-6">Join The Lab and bring your Google Ads account to a live session every Wednesday. Phelan will look at your campaigns, tell you what to fix, and explain exactly why. $29.99 CAD/month, cancel anytime.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/pricing" className="inline-block bg-white text-[#E98C28] font-bold px-8 py-3 rounded-full hover:bg-slate-100 transition-colors">Join The Lab, $29.99 CAD/mo →</a>
              <a href="/courses/google-ads" className="inline-block bg-white/20 text-white font-bold px-8 py-3 rounded-full hover:bg-white/30 transition-colors">See the Google Ads course</a>
            </div>
          </div>

          {/* Related posts */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h2 className="text-lg font-bold text-slate-800 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Related Articles</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/blog/google-ads-coaching-for-marketers" className="block p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                <span className="text-xs font-semibold text-[#E98C28] uppercase tracking-wide">Coaching</span>
                <p className="text-sm font-semibold text-slate-800 mt-1">Google Ads Coaching for Marketers</p>
              </Link>
              <Link href="/blog/seo-and-analytics-coaching-for-marketers" className="block p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                <span className="text-xs font-semibold text-[#318599] uppercase tracking-wide">Coaching</span>
                <p className="text-sm font-semibold text-slate-800 mt-1">SEO and Analytics Coaching for Marketers</p>
              </Link>
            </div>
          </div>

          {/* Back to blog */}
          <div className="mt-8 text-center">
            <Link href="/blog" className="text-[#318599] hover:underline text-sm font-medium">Back to all articles</Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

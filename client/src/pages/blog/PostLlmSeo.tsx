// Blog Post: LLM SEO: How to Get Your Business Named in AI Answers (2026)
// Slug: /blog/llm-seo
// Author: Pip Seymour | Date: December 11, 2026
// Primary keyword: llm seo (70 searches a month in Canada, Google Ads data via DataForSEO, read 11 Dec 2026)
// Secondary: ai seo, answer engine optimization, chatgpt seo
// Prompted by Shopify's "What Is LLM SEO" (Dec 8, 2026). Every stat checked against its primary source on 11 Dec 2026.
// Sources read 11 Dec 2026:
//   Shopify, What Is LLM SEO: https://www.shopify.com/blog/llm-seo
//   Google, Optimizing your website for generative AI features (updated 2 Dec 2026): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
//   AirOps, The Fan-Out Effect (13 Apr 2026): https://www.airops.com/report/the-fan-out-effect-what-happens-between-a-query-and-a-citation
//   AirOps, The 2026 State of AI Search (2 Dec 2025): https://airops.com/report/the-2026-state-of-ai-search
//   Google Analytics Help, default channel group: https://support.google.com/analytics/answer/9756891
//   Search Console Help, Generative AI performance report: https://support.google.com/webmasters/answer/16984139
// FAQPage schema matches the FAQ visible on this page only (kernel hard rule 21).
// Internal links: /blog/ai-seo-course, /blog/how-to-set-up-google-search-console, /blog/ga4-explained-for-business-owners

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import Footer from '@/components/Footer';
import { Link } from 'wouter';
import { FREE_COURSE_URL, LAB_TRIAL_URL } from '@/lib/ghlLinks';

const PAGE_URL = 'https://knowhowmarketinglab.com/blog/llm-seo';
const HERO_IMAGE = 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&q=70';

const SRC = {
  shopify: 'https://www.shopify.com/blog/llm-seo',
  google: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
  fanout: 'https://www.airops.com/report/the-fan-out-effect-what-happens-between-a-query-and-a-citation',
  state: 'https://airops.com/report/the-2026-state-of-ai-search',
  ga4: 'https://support.google.com/analytics/answer/9756891',
  gsc: 'https://support.google.com/webmasters/answer/16984139',
};

const faqs = [
  {
    q: 'What is LLM SEO?',
    a: 'LLM SEO is the work of getting your business named and linked in answers from AI tools like ChatGPT, Gemini, Perplexity, Claude, Copilot and Google\'s AI Overviews and AI Mode. LLM stands for large language model, the tech behind those tools. You will also hear it called AI SEO, GEO (generative engine optimization) or AEO (answer engine optimization). They all mean the same idea.',
  },
  {
    q: 'Is LLM SEO different from regular SEO?',
    a: 'Less than people think. Google says its AI features are built on its normal ranking and quality systems, so good SEO is still the base. What changes is what you measure: you also watch whether AI tools name you, link to you, and describe you correctly.',
  },
  {
    q: 'Do I need an llms.txt file or special schema for AI search?',
    a: 'Not for Google. Google\'s guide says Google Search does not use llms.txt, and no special AI markup is needed. Normal structured data is still useful for rich results. Whether other AI tools use llms.txt, we don\'t know yet.',
  },
  {
    q: 'How do I know if ChatGPT mentions my business?',
    a: 'Ask it. Pick five real questions your customers ask, ask each one in ChatGPT, Gemini, Perplexity and Google AI Mode three times, and write down who gets named and which sites get linked. Then check the AI Assistant channel in GA4 and the Generative AI report in Search Console.',
  },
  {
    q: 'Is SEO dead because of AI?',
    a: 'No. In one study of ChatGPT, the top search result was cited far more often than the tenth. Ranking well still helps you get picked. SEO now also includes being named and cited in AI answers.',
  },
];

export default function PostLlmSeo() {
  useEffect(() => {
    document.title = 'LLM SEO: How to Get Your Business Named in AI Answers (2026) | KnowHow Marketing Lab';

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'LLM SEO in plain English: what it is, what Google says you can skip, and 6 steps to get your business named in ChatGPT, Gemini and AI Overviews.');

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "LLM SEO: How to Get Your Business Named in AI Answers (2026)",
      "description": "LLM SEO in plain English: what it is, what Google says you can skip, and 6 steps to get your business named in ChatGPT, Gemini and AI Overviews.",
      "author": { "@type": "Person", "name": "Pip Seymour", "url": "https://knowhowmarketinglab.com/about" },
      "publisher": { "@type": "Organization", "name": "KnowHow Marketing Lab", "url": "https://knowhowmarketinglab.com" },
      "datePublished": "2026-12-11",
      "dateModified": "2026-12-11",
      "mainEntityOfPage": { "@type": "WebPage", "@id": PAGE_URL },
      "image": { "@type": "ImageObject", "url": HERO_IMAGE },
      "articleSection": "SEO",
      "keywords": ["llm seo", "ai seo", "answer engine optimization", "generative engine optimization", "chatgpt seo", "ai overviews"]
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://knowhowmarketinglab.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://knowhowmarketinglab.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "LLM SEO", "item": PAGE_URL }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(({ q, a }) => ({
        "@type": "Question",
        "name": q,
        "acceptedAnswer": { "@type": "Answer", "text": a }
      }))
    };

    const scripts = [articleSchema, breadcrumbSchema, faqSchema].map(schema => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.text = JSON.stringify(schema);
      document.head.appendChild(s);
      return s;
    });

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', PAGE_URL);

    return () => scripts.forEach(s => { if (document.head.contains(s)) document.head.removeChild(s); });
  }, []);

  const ext = (href: string, text: string) => (
    <a href={href} target="_blank" rel="noopener noreferrer">{text}</a>
  );

  return (
    <div className="min-h-screen bg-white">
      <ReadingProgressBar />
      <Navbar />
      <main className="pt-28 pb-20">
        <article className="container max-w-3xl" itemScope itemType="https://schema.org/Article">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-gray-400" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <li><Link href="/" className="hover:text-[#318599] transition-colors">Home</Link></li>
              <li>/</li>
              <li><Link href="/blog" className="hover:text-[#318599] transition-colors">Blog</Link></li>
              <li>/</li>
              <li className="text-gray-600">LLM SEO</li>
            </ol>
          </nav>

          {/* Category + Meta */}
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-[#e8f4f7] text-[#318599] text-xs font-bold px-3 py-1 rounded-full" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>SEO</span>
            <span className="text-sm text-gray-500" style={{ fontFamily: 'DM Sans, sans-serif' }}>December 11, 2026</span>
            <span className="text-sm text-gray-500" style={{ fontFamily: 'DM Sans, sans-serif' }}>9 min read</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828] leading-tight mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }} itemProp="headline">
            LLM SEO: How to Get Your Business Named in AI Answers (2026)
          </h1>

          <p className="text-lg text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Shopify just published a guide to LLM SEO. We read it, then opened every study it leans on to check the numbers. Here's what holds up, what Google says you can skip, and six things any business can do this month. You don't need to sell online for this to apply to you.
          </p>

          {/* Author */}
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
            <div>
              <p className="text-sm font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Pip Seymour</p>
              <p className="text-xs text-gray-500" style={{ fontFamily: 'DM Sans, sans-serif' }}>Founder, KnowHow Marketing Lab</p>
            </div>
          </div>

          {/* Hero Image */}
          <figure className="mb-10">
            <img
              src={HERO_IMAGE}
              alt="Laptop screen showing an AI chat tool answering a search question"
              className="w-full rounded-2xl"
              width={1200}
              loading="eager"
              fetchPriority="high"
              itemProp="image"
            />
          </figure>

          {/* Table of Contents */}
          <nav aria-label="Article sections" className="bg-gray-50 rounded-2xl p-6 mb-10 border border-gray-100">
            <p className="text-sm font-bold text-gray-700 mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>In this post:</p>
            <ol className="space-y-2 text-sm text-[#318599]" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <li><a href="#what-is-llm-seo" className="hover:underline">1. What is LLM SEO?</a></li>
              <li><a href="#still-seo" className="hover:underline">2. Is LLM SEO different from regular SEO?</a></li>
              <li><a href="#skip" className="hover:underline">3. What Google says you can skip</a></li>
              <li><a href="#six-steps" className="hover:underline">4. Six things to do</a></li>
              <li><a href="#measure" className="hover:underline">5. How to tell if it's working</a></li>
              <li><a href="#start-here" className="hover:underline">6. Where we'd start</a></li>
              <li><a href="#faq" className="hover:underline">7. Questions people ask</a></li>
            </ol>
          </nav>

          {/* Article Body */}
          <div className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-[#101828] prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-slate-700 prose-p:leading-relaxed prose-a:text-[#318599] prose-a:underline prose-strong:text-slate-900 prose-li:mb-1 prose-blockquote:border-l-[#318599] prose-blockquote:text-slate-600" style={{ fontFamily: 'DM Sans, sans-serif' }}>

            <h2 id="what-is-llm-seo">What is LLM SEO?</h2>
            <p><strong>LLM SEO is the work of getting your business named, linked and described correctly in AI answers.</strong> Think ChatGPT, Gemini, Perplexity, Claude, Copilot, and Google's AI Overviews and AI Mode. LLM stands for large language model. That's the tech behind those tools.</p>
            <p>You'll also hear it called AI SEO, GEO (generative engine optimization) or AEO (answer engine optimization). Same idea, different labels. At KnowHow we just say AI SEO.</p>
            <p>There are two wins to aim for:</p>
            <ul>
              <li><strong>A mention:</strong> the AI names your business in its answer.</li>
              <li><strong>A citation:</strong> the AI links to your page as a source.</li>
            </ul>

            <h2 id="still-seo">Is LLM SEO different from regular SEO?</h2>
            <p>Not as much as the hype says. In its {ext(SRC.google, 'guide to generative AI features')}, Google says its AI answers run on the same ranking and quality systems as normal search. Google calls AEO and GEO simply SEO for the search experience.</p>
            <p>Google also sets three basic rules before a page can show up in AI Overviews or AI Mode:</p>
            <ol>
              <li>The page is indexed by Google.</li>
              <li>The page is allowed to show a snippet in search.</li>
              <li>Your site is included in "Search generative AI features" in Search Console.</li>
            </ol>
            <p>And ranking still matters outside Google. AirOps and Kevin Indig studied 16,851 questions sent to ChatGPT, three times each. When ChatGPT searched the web, it cited the first result 58.4% of the time. The tenth result got cited 14.2% of the time. ({ext(SRC.fanout, 'AirOps, The Fan-Out Effect, April 2026')})</p>
            <p>So the paradigm shift isn't "forget SEO." It's "SEO, plus checking what the AI says about you."</p>

            <h2 id="skip">What Google says you can skip</h2>
            <p>This is the part that saves you money. Google's {ext(SRC.google, 'guide')} says none of these are needed for its AI features:</p>
            <ul>
              <li><strong>An llms.txt file.</strong> Google Search doesn't use it. It won't help or hurt you on Google.</li>
              <li><strong>Special "AI schema."</strong> There isn't any. Normal structured data still helps with rich results.</li>
              <li><strong>Chopping pages into small chunks.</strong> Google says there's no ideal page length.</li>
              <li><strong>Rewriting your site "for AI."</strong> AI tools understand synonyms and meaning just fine.</li>
            </ul>
            <p>What about ChatGPT, Perplexity and the rest? Google's guide only covers Google. If someone tells you llms.txt is a must for ChatGPT, ask them for the proof. We haven't seen it yet.</p>

            <h2 id="six-steps">Six things to do</h2>
            <p>Do one at a time. Each one has a "how" and a "skip this if."</p>

            <h3>1. Make sure AI tools can reach your pages</h3>
            <p>If a crawler can't read a page, no AI can cite it.</p>
            <ul>
              <li>Open Google Search Console and check your key pages are indexed. Our guide to {' '}<Link href="/blog/how-to-set-up-google-search-console">setting up Search Console</Link> walks you through it.</li>
              <li>Check Bing Webmaster Tools too. {ext(SRC.shopify, 'Shopify\'s guide')} suggests checking indexing in both.</li>
              <li>Check your robots.txt file isn't blocking pages you want found.</li>
            </ul>
            <p><em>Skip this if:</em> your key pages already show as indexed in both tools.</p>

            <h3>2. Use your customers' questions as headings</h3>
            <p>Write the question, then answer it in two or three short sentences right under it. Then add detail.</p>
            <p>The same AirOps study measured how closely a page's best heading matched the question. Pages with a very close match were cited 41.0% of the time. Pages with the weakest match were cited 30.2% of the time. ({ext(SRC.fanout, 'AirOps, The Fan-Out Effect')})</p>
            <p><strong>How:</strong> look at your last month of emails, calls and quote requests. Write down the five questions you hear most, in your customers' words. Those are your headings.</p>
            <p><em>Skip this if:</em> your main service pages already answer your top questions, word for word.</p>

            <h3>3. Say what only you can say</h3>
            <p>Google's guide asks for original, first-hand content over "commodity" content. Its example of commodity content is a generic "7 Tips for First-Time Homebuyers" post. Anyone could write that. An AI can write it too, so why would it quote you?</p>
            <p><strong>How:</strong> add one thing per page that comes from your own work. A real price range, a photo from a real job, a mistake you see customers make, a local detail.</p>
            <p><em>Skip this if:</em> every key page already has something a competitor couldn't copy.</p>

            <h3>4. Keep your important pages fresh</h3>
            <p>AirOps found pages that weren't updated at least every three months were more than three times as likely to lose AI visibility. ({ext(SRC.state, 'AirOps, The 2026 State of AI Search')}) Note: AirOps doesn't share its sample size for this one, so treat it as a strong hint, not a law.</p>
            <p><strong>How:</strong> put a reminder in your calendar every three months. Check prices, hours, services, staff names and service areas on your top pages. Fix anything out of date.</p>
            <p><em>Skip this if:</em> you've checked your top pages in the last three months.</p>

            <h3>5. Get talked about on other sites, honestly</h3>
            <p>Your own site is only part of the picture. For early brand discovery in shopping-type searches, AirOps found about 85% of brand mentions came from other websites. ({ext(SRC.state, 'AirOps, The 2026 State of AI Search')})</p>
            <p><strong>How:</strong> ask happy customers for Google reviews. Get listed in the directories and associations for your trade. Say yes to local news, podcasts and partner features when the audience is really your buyer.</p>
            <p>Don't buy fake mentions or fake reviews. Google's guide says chasing made-up mentions isn't as helpful as it looks, and its spam systems are built to catch it.</p>
            <p><em>Skip this if:</em> you already have a steady flow of fresh reviews and real mentions.</p>

            <h3>6. Fill in your Google profiles and feeds</h3>
            <p>Google's guide points local businesses to Google Business Profile and online stores to Merchant Center product feeds. Keep them complete and matching your website.</p>
            <p><strong>If you sell on Shopify:</strong> {ext(SRC.shopify, 'Shopify\'s guide')} also covers Shopify Catalog (which shares your product data with AI platforms) and the store knowledge base (your policies and store facts). Clear titles, detailed descriptions and barcodes (GTINs) help there.</p>
            <p><em>Skip this if:</em> your Business Profile or product feed was checked against your site this month.</p>

            <h2 id="measure">How to tell if it's working</h2>

            <h3>Ask the AI tools yourself</h3>
            <p>Take your five customer questions from step 2. Ask each one in ChatGPT, Gemini, Perplexity and Google AI Mode. Do it three times each, because answers change. AirOps found only 30% of brands stayed visible from one answer to the next. ({ext(SRC.state, 'AirOps, The 2026 State of AI Search')})</p>
            <p>Write down: were you named, were you linked, was what it said about you correct, and which sites did it link instead. Those other sites are your outreach list.</p>

            <h3>Check GA4's AI Assistant channel</h3>
            <p>Google Analytics now has an "AI Assistant" channel for visits from tools like ChatGPT and Gemini. Find it in Reports, Acquisition, Traffic acquisition. One catch: {ext(SRC.ga4, 'Google\'s help page')} says clicks from AI Overviews and AI Mode are not in it. Those count as Organic Search. New to GA4? Start with {' '}<Link href="/blog/ga4-explained-for-business-owners">GA4 explained for business owners</Link>.</p>

            <h3>Check Search Console's Generative AI report</h3>
            <p>For AI Overviews and AI Mode, use the {ext(SRC.gsc, 'Generative AI performance report')} in Search Console. It shows clicks, impressions and click rate from those features. Google says it's open to all sites since August 31, 2026, as long as your site isn't excluded from Search generative AI features.</p>

            <blockquote>
              <strong>About the "80% better" number:</strong> Shopify says AI-referred shopping sessions on its stores converted 80% better than organic search from April to June 2026. That's Shopify's own data on Shopify stores. It's a good sign, but it isn't a promise for your business. Measure your own.
            </blockquote>

            <h2 id="start-here">Where we'd start</h2>
            <p>Our recommendation, if you only have an hour this week:</p>
            <ol>
              <li>Check your top five pages are indexed in Search Console.</li>
              <li>Ask ChatGPT and Google AI Mode your top three customer questions, three times each. Write down what you see.</li>
              <li>Pick the page that should have been cited and wasn't. Add the customer's question as a heading with a short, clear answer under it.</li>
            </ol>
            <p>Then check again in a month. One page at a time is how this gets done.</p>
            <p>Want the deeper version? Our {' '}<Link href="/blog/ai-seo-course">AI SEO course post</Link> goes further.</p>
          </div>

          {/* CTA */}
          <div className="bg-[#FEF3E2] border border-[#f6d9b3] rounded-2xl p-8 my-12 text-center">
            <h3 className="text-2xl font-extrabold text-[#101828] mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Want us to look at your answers with you?</h3>
            <p className="text-gray-700 mb-6" style={{ fontFamily: 'DM Sans, sans-serif' }}>Bring what ChatGPT and Google said about your business to a Tuesday Lab session (12 to 1 pm Pacific). We'll tell you what we'd fix first. The Lab is $29.99 CAD a month, with a 14-day free trial.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={LAB_TRIAL_URL} className="bg-[#E98C28] hover:bg-[#d47d20] text-[#101828] font-bold px-8 py-3 rounded-xl transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Start your 14-day free trial
              </a>
              <a href={FREE_COURSE_URL} className="border border-[#101828] text-[#101828] font-bold px-8 py-3 rounded-xl hover:bg-white transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Or start the free course
              </a>
            </div>
          </div>

          {/* FAQ (visible; matches the FAQPage schema above) */}
          <div id="faq" className="mt-12">
            <h2 className="text-2xl font-extrabold text-[#101828] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Questions people ask</h2>
            <div className="space-y-6">
              {faqs.map(({ q, a }) => (
                <div key={q} className="border border-gray-100 rounded-xl p-6">
                  <h3 className="font-bold text-[#101828] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{q}</h3>
                  <p className="text-gray-600 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>{a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sources */}
          <div className="mt-12 pt-8 border-t border-gray-100" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            <h2 className="text-lg font-bold text-[#101828] mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Sources (all read December 11, 2026)</h2>
            <ul className="space-y-2 text-sm text-gray-600 list-disc pl-5">
              <li>{ext(SRC.shopify, 'Shopify: What Is LLM SEO and How to Do It (2026)')}, December 8, 2026</li>
              <li>{ext(SRC.google, 'Google Search Central: Optimizing your website for generative AI features on Google Search')}, updated December 2, 2026</li>
              <li>{ext(SRC.fanout, 'AirOps with Kevin Indig: The Fan-Out Effect')} (ChatGPT, 16,851 queries, 353,799 pages), April 13, 2026</li>
              <li>{ext(SRC.state, 'AirOps: The 2026 State of AI Search')}, December 2, 2025</li>
              <li>{ext(SRC.ga4, 'Google Analytics Help: Default channel group')}</li>
              <li>{ext(SRC.gsc, 'Search Console Help: Generative AI performance report (Search)')}</li>
            </ul>
          </div>

          {/* Related Posts */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-sm font-bold text-gray-500 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Related reading</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/blog/ai-seo-course" className="block p-4 rounded-xl border border-gray-100 hover:border-[#318599] transition-colors">
                <p className="text-xs text-[#318599] font-bold mb-1">SEO</p>
                <p className="font-bold text-[#101828] text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>AI SEO Course: How to Rank on Google and in ChatGPT</p>
              </Link>
              <Link href="/blog/how-to-set-up-google-search-console" className="block p-4 rounded-xl border border-gray-100 hover:border-[#318599] transition-colors">
                <p className="text-xs text-[#318599] font-bold mb-1">SEO</p>
                <p className="font-bold text-[#101828] text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>How to Set Up Google Search Console</p>
              </Link>
            </div>
          </div>

        </article>
      </main>
      <Footer />
    </div>
  );
}

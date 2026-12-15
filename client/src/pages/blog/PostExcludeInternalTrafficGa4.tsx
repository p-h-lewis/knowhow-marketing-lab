// Blog Post: How to Exclude Your Own Visits from GA4 (Internal Traffic Filter)
// Slug: /blog/exclude-internal-traffic-ga4
// Cluster: GA4 / Data-Driven SEO
// Internal links: /blog/ga4-set-up-guide, /blog/ga4-explained-for-business-owners, /blog/how-to-set-up-google-search-console, /courses/seo
// External links: Google Analytics Help only (read 15 Dec 2026)
// Images: /blog/ga4-internal-traffic/*.webp, all under 100 KB, screenshots of the KnowHow GA4 property (nothing saved)
// FAQ schema matches the visible FAQ section on this page only (kernel hard rule 21)
// Author: Pip Seymour & Phelan Lewis

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import Footer from '@/components/Footer';
import { Link } from 'wouter';
import { FREE_COURSE_SUMMARY } from '@/lib/freeCourse';

const SLUG = 'exclude-internal-traffic-ga4';
const URL = `https://knowhowmarketinglab.com/blog/${SLUG}`;
const IMG = '/blog/ga4-internal-traffic';
const IMG_ABS = `https://knowhowmarketinglab.com${IMG}`;
const TITLE = 'How to Exclude Your Own Visits from GA4 (Internal Traffic Filter, Step by Step)';
const META_TITLE = 'Exclude Your Own Visits from GA4 (Step by Step) | KnowHow';
const DESCRIPTION = 'Stop your own visits counting in GA4. Find your IP address, define internal traffic, test the filter, then turn it on. Screenshots for every click.';

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is internal traffic in GA4?',
    a: 'Internal traffic is visits to your website from you and your team. You tell GA4 the IP addresses you work from. GA4 then adds a traffic_type label to every event from those addresses, and a data filter can keep them out of your reports.',
  },
  {
    q: 'Will the filter remove the visits I already have?',
    a: 'No. Google says data filters only work from the moment you create them. They do not change your old data.',
  },
  {
    q: 'Can I undo the filter once it is Active?',
    a: 'You can switch it off, but you cannot get the removed visits back. Google says data that an Active filter excludes is never processed, in GA4 or BigQuery. That is why you test it in Testing first.',
  },
  {
    q: 'Why does a Tag Manager panel open when I click Configure tag settings?',
    a: 'As of December 2026, GA4 opens your Google tag settings in a Tag Manager panel inside GA4. You are still in GA4. Click Settings on the left to find Define internal traffic. Any new rule waits under Pending Changes until you click Submit.',
  },
  {
    q: 'What if my IP address changes?',
    a: 'Google\'s help page does not cover this. Most home internet plans can change your IP address from time to time. If it changes, the rule stops matching. Our tip: check everyone\'s IP address every few months and update the rule.',
  },
  {
    q: 'Does this work for my app?',
    a: 'No. Google says you cannot filter out internal traffic from app users. It works for website data streams only.',
  },
  {
    q: 'What access do I need to set this up?',
    a: 'Google says you need the Editor role at the property level to define internal traffic and to create or change data filters.',
  },
];

const POST_CONTENT = `
<p><strong>Short answer:</strong> in GA4, go to Admin, Data streams, your web stream, Configure tag settings, then Define internal traffic. Add each IP address your team uses, then click Submit. Next, set the Internal Traffic data filter to Testing, check it in Explore after 24 to 36 hours, and switch it to Active.</p>

<p>You visit your own website a lot. So does your team. You check a page after you change it. You test the contact form. You show the site to someone on your phone. GA4 counts every one of those visits, so your numbers look bigger than they really are.</p>

<p>We set this up for our clients and our own sites, and we still find it half done. On one account this month, a rule had been added but never submitted, so it did nothing for 5 days. That is why every step below has a screenshot and a check.</p>

<p>Today you will tell GA4 which visits are yours, so they stop counting as customers. It takes about 10 minutes to set up, then a day or two of testing.</p>

<div style="background:#FEF3E2;border-left:6px solid #E98C28;border-radius:12px;padding:18px 22px;margin:24px 0">
<p style="margin:0 0 8px"><strong>Quick check: do you need this?</strong> Answer yes or no to each:</p>
<ul style="margin:0">
<li>Do you or your team visit your own website most weeks?</li>
<li>Do you test your contact form or check pages after changes?</li>
<li>Has nobody set up internal traffic in your GA4 yet?</li>
</ul>
<p style="margin:8px 0 0">One yes is enough. Grab your IP address and follow along.</p>
</div>

<h2 id="what-you-need">Before you start</h2>

<p>You need two things:</p>
<ol>
<li><strong>The Editor role (or Administrator) on the GA4 property.</strong> Google needs Editor at the property level for this (<a href="https://support.google.com/analytics/answer/10104470" target="_blank" rel="noopener noreferrer">Google Analytics Help: Filter out internal traffic</a>).</li>
<li><strong>The IP address for every place your team works from.</strong> Make a short list before you open GA4.</li>
</ol>

<h3 id="find-ip">How each person finds their IP address</h3>
<p>An IP address is the number your internet connection shows to the websites you visit. Your office Wi-Fi has one. Your home Wi-Fi has a different one.</p>
<ol>
<li>On the internet you use for work, open <a href="https://whatismyipaddress.com" target="_blank" rel="noopener noreferrer">whatismyipaddress.com</a>.</li>
<li>Copy the number next to <strong>IPv4</strong>. It looks like four groups of numbers with dots, like 203.0.113.25 (a made-up example).</li>
<li>Send it in with where it is from, like "office" or "Jen at home".</li>
</ol>
<p><strong>Watch out:</strong> a number that starts with 192.168 is the address inside your own Wi-Fi. GA4 never sees it, so it will not work. Use the IPv4 number from the website above.</p>

<h2 id="step-1">Step 1: Tell GA4 which IP addresses are yours</h2>
<p>This step adds a label to visits from your IP addresses. It does not remove anything yet.</p>
<ol>
<li>In GA4, click <strong>Admin</strong> (the gear, bottom left).</li>
<li>Under <strong>Data collection and modification</strong>, click <strong>Data streams</strong>, then click your website stream.</li>
</ol>
<figure><img src="${IMG}/ga4-internal-traffic-step-1-data-streams.webp" alt="GA4 Admin Data streams list with the website stream boxed in orange" width="1400" height="211" loading="lazy" decoding="async" /><figcaption>Click your website stream.</figcaption></figure>

<ol start="3">
<li>Scroll down to <strong>Google tag</strong> and click <strong>Configure tag settings</strong>.</li>
</ol>
<figure><img src="${IMG}/ga4-internal-traffic-step-2-configure-tag-settings.webp" alt="GA4 web stream details with Configure tag settings boxed under Google tag" width="1400" height="182" loading="lazy" decoding="async" /><figcaption>Configure tag settings is under Google tag.</figcaption></figure>

<ol start="4">
<li>A <strong>Tag Manager</strong> panel opens on top of GA4. You are still in GA4. Click <strong>Settings</strong> on the left.</li>
</ol>
<figure><img src="${IMG}/ga4-internal-traffic-step-3-tag-manager-panel-settings.webp" alt="Tag Manager panel open inside GA4 with Settings boxed in the left menu" width="1284" height="720" loading="lazy" decoding="async" /><figcaption>The Tag Manager panel is normal. Click Settings.</figcaption></figure>

<ol start="5">
<li>Click <strong>Show more</strong> under the Settings list, then click <strong>Define internal traffic</strong>.</li>
</ol>
<figure><img src="${IMG}/ga4-internal-traffic-step-4-define-internal-traffic.webp" alt="Google tag settings list with Define internal traffic boxed" width="1400" height="472" loading="lazy" decoding="async" /><figcaption>Define internal traffic is in the longer list.</figcaption></figure>

<ol start="6">
<li>Click <strong>Create</strong>.</li>
</ol>
<figure><img src="${IMG}/ga4-internal-traffic-step-5-create-rule-button.webp" alt="Internal traffic rules list with the blue Create button boxed" width="1250" height="210" loading="lazy" decoding="async" /><figcaption>Create a new rule.</figcaption></figure>

<ol start="7">
<li>Fill in the form:
<ul>
<li><strong>Rule name:</strong> who or where this is, like "Office Wi-Fi" or "Jen at home".</li>
<li><strong>traffic_type value:</strong> leave it as <code>internal</code>.</li>
<li><strong>Match type:</strong> the form starts on "IP address is in range (CIDR notation)". For one address, pick <strong>IP address equals</strong>, or keep the range and add <code>/32</code> to the end of the address.</li>
<li><strong>Value:</strong> paste the IP address.</li>
<li>More than one address for this rule? Click <strong>Add condition</strong>. GA4 marks a visit as internal if it matches any one of them.</li>
</ul>
</li>
<li>Click <strong>Create</strong> (top right).</li>
</ol>
<figure><img src="${IMG}/ga4-internal-traffic-step-6-rule-form-match-type.webp" alt="Create internal traffic rule form with the Match type dropdown boxed" width="1250" height="600" loading="lazy" decoding="async" /><figcaption>Check the match type before you save. This example was not saved.</figcaption></figure>

<ol start="9">
<li>Close the rules list and click <strong>Submit</strong> (top right of the panel), then <strong>Publish</strong>. Until you do, your rule sits under Pending Changes and does nothing. We found one waiting there for 5 days.</li>
</ol>

<div style="background:#e8f4f7;border-left:6px solid #318599;border-radius:12px;padding:18px 22px;margin:24px 0">
<p style="margin:0"><strong>Checkpoint:</strong> open Define internal traffic again. Do you see one rule for every place on your list, and did you click Submit? If yes, you're halfway there.</p>
</div>

<h2 id="step-2">Step 2: Turn on the filter in Testing</h2>
<p>Step 1 only labels your visits. The <strong>data filter</strong> is what keeps them out of your reports.</p>
<ol>
<li>Go back to <strong>Admin</strong>. Under <strong>Data collection and modification</strong>, click <strong>Data filters</strong>.</li>
<li>Many GA4 properties already have a filter called <strong>Internal Traffic</strong>. If you see it, click it. If not, click <strong>Create filter</strong> and choose <strong>Internal traffic</strong>.</li>
</ol>
<figure><img src="${IMG}/ga4-internal-traffic-step-7-data-filters-testing.webp" alt="GA4 Data filters list with the Internal Traffic filter in Testing boxed" width="1400" height="251" loading="lazy" decoding="async" /><figcaption>The Internal Traffic filter, still in Testing.</figcaption></figure>

<ol start="3">
<li>Check that <strong>Filter operation</strong> is <strong>Exclude</strong> and the parameter value is <code>internal</code>. It must match the traffic_type value from Step 1 word for word.</li>
<li>Set <strong>Filter state</strong> to <strong>Testing</strong> for now, and click <strong>Save</strong> if you changed anything.</li>
</ol>
<figure><img src="${IMG}/ga4-internal-traffic-step-8-filter-state-active.webp" alt="GA4 data filter state options with Testing and Active boxed" width="1400" height="170" loading="lazy" decoding="async" /><figcaption>Testing first. Active later.</figcaption></figure>

<h3 id="filter-states">What the three filter states mean</h3>
<table>
<thead><tr><th>State</th><th>What it does</th></tr></thead>
<tbody>
<tr><td>Testing</td><td>Marks your visits so you can check them. Nothing is removed yet.</td></tr>
<tr><td>Active</td><td>Removes your visits from GA4 from now on. You cannot get them back.</td></tr>
<tr><td>Inactive</td><td>The filter does nothing.</td></tr>
</tbody>
</table>
<p>Source: <a href="https://support.google.com/analytics/answer/10104470" target="_blank" rel="noopener noreferrer">Filter out internal traffic</a> and <a href="https://support.google.com/analytics/answer/13296761" target="_blank" rel="noopener noreferrer">Data filters</a> (Google Analytics Help).</p>

<h2 id="step-3">Step 3: Check it works, then switch it to Active</h2>
<p>Do not skip this step. Once a filter is Active, the visits it removes are gone for good.</p>
<ol>
<li>Visit your website from each place on your list. Click around for a minute.</li>
<li>Wait. Google says the data can take 24 to 36 hours to show up.</li>
<li>In GA4, click <strong>Explore</strong>, then start a <strong>Free form</strong> exploration.</li>
<li>Rows: <strong>Test data filter name</strong>, then <strong>Event name</strong>. Values: <strong>Event count</strong>. Filter: Test data filter name contains <strong>Internal Traffic</strong>.</li>
<li>See your events? It works. See nothing? Wait another day, then check your IP addresses again.</li>
<li>When it works, go back to <strong>Admin</strong>, <strong>Data filters</strong>, open <strong>Internal Traffic</strong>, choose <strong>Active</strong>, and click <strong>Save</strong>.</li>
</ol>

<h2 id="mistakes">Mistakes we see</h2>
<ul>
<li><strong>Leaving the match type as a range</strong> without adding /32.</li>
<li><strong>Not clicking Submit.</strong> The rule does nothing until it is published.</li>
<li><strong>Sending a 192.168 number.</strong> That is the address inside your Wi-Fi, not the one GA4 sees.</li>
<li><strong>Forgetting home internet.</strong> Each home your team works from needs its own address.</li>
<li><strong>Going Active on day one.</strong> Test first.</li>
</ul>

<p>Want help checking yours? Bring your Explore screenshot to <a href="/community">The Lab</a>, or start with our free <a href="/courses/seo">SEO course</a>, where we set up GA4 and Search Console together.</p>

<p>New to GA4? Start with <a href="/blog/ga4-explained-for-business-owners">GA4 Explained for Business Owners</a>, or set it up from scratch with our <a href="/blog/ga4-set-up-guide">GA4 set-up guide</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
${FAQS.map(f => `<h3>${f.q}</h3>\n<p>${f.a}</p>`).join('\n')}

<h2 id="sources">Sources</h2>
<p>Google Analytics Help pages read on 15 December 2026:</p>
<ul>
<li><a href="https://support.google.com/analytics/answer/10104470" target="_blank" rel="noopener noreferrer">Filter out internal traffic</a></li>
<li><a href="https://support.google.com/analytics/answer/13296761" target="_blank" rel="noopener noreferrer">Data filters</a></li>
<li><a href="https://support.google.com/analytics/answer/12131703" target="_blank" rel="noopener noreferrer">Configure your Google tag settings</a></li>
</ul>
<p>Screenshots were taken in the KnowHow Marketing Lab GA4 property. Nothing was changed there.</p>
`;

export default function PostExcludeInternalTrafficGa4() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "How to Exclude Your Own Visits from GA4",
      "description": DESCRIPTION,
      "author": [
        { "@type": "Person", "name": "Pip Seymour", "url": "https://knowhowmarketinglab.com/about" },
        { "@type": "Person", "name": "Phelan Lewis", "url": "https://knowhowmarketinglab.com/about" }
      ],
      "publisher": { "@type": "Organization", "name": "KnowHow Marketing Lab", "url": "https://knowhowmarketinglab.com" },
      "datePublished": "2026-12-15T12:00:00-08:00",
      "dateModified": "2026-12-15T12:00:00-08:00",
      "inLanguage": "en-CA",
      "mainEntityOfPage": { "@type": "WebPage", "@id": URL },
      "image": [`${IMG_ABS}/ga4-internal-traffic-hero-16x9.webp`, `${IMG_ABS}/ga4-internal-traffic-hero-4x3.webp`, `${IMG_ABS}/ga4-internal-traffic-hero-1x1.webp`],
      "about": [{ "@type": "Thing", "name": "Google Analytics 4" }, { "@type": "Thing", "name": "Internal traffic filter" }],
      "articleSection": "GA4",
      "keywords": ["exclude internal traffic GA4", "GA4 internal traffic filter", "filter out internal traffic Google Analytics 4", "GA4 IP filter", "define internal traffic GA4"]
    };
    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://knowhowmarketinglab.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://knowhowmarketinglab.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Exclude Your Own Visits from GA4", "item": URL }
      ]
    };
    // Built from the same FAQS array as the visible FAQ section, so the two always match.
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": FAQS.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
    };
    const scripts = [schema, breadcrumb, faqSchema].map(s => {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.text = JSON.stringify(s);
      document.head.appendChild(el);
      return el;
    });
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', URL);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', DESCRIPTION);
    for (const [sel, val] of [
      ['meta[property="og:title"]', META_TITLE],
      ['meta[property="og:description"]', DESCRIPTION],
      ['meta[property="og:url"]', URL],
      ['meta[property="og:type"]', 'article'],
      ['meta[name="twitter:title"]', META_TITLE],
      ['meta[name="twitter:description"]', DESCRIPTION],
      ['meta[property="og:image"]', `${IMG_ABS}/ga4-internal-traffic-hero.webp`],
      ['meta[name="twitter:image"]', `${IMG_ABS}/ga4-internal-traffic-hero.webp`],
      ['meta[property="og:image:alt"]', 'KnowHow Marketing Lab: Stop your own visits counting in GA4'],
      ['meta[name="twitter:image:alt"]', 'KnowHow Marketing Lab: Stop your own visits counting in GA4'],
    ] as const) { document.querySelector(sel)?.setAttribute('content', val); }
    document.title = META_TITLE;
    return () => { scripts.forEach(el => document.head.removeChild(el)); };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <ReadingProgressBar />
      <Navbar />
      <main className="pt-28 pb-20">
        <article className="container max-w-3xl" itemScope itemType="https://schema.org/Article">

          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-gray-400" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <li><Link href="/" className="hover:text-[#318599] transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/blog" className="hover:text-[#318599] transition-colors">Blog</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-gray-600">Exclude Your Own Visits from GA4</li>
            </ol>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-[#e8f4f7] text-[#318599] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>GA4</span>
            <span className="text-sm text-gray-400" style={{ fontFamily: 'DM Sans, sans-serif' }}>December 15, 2026</span>
            <span className="text-sm text-gray-400" style={{ fontFamily: 'DM Sans, sans-serif' }}>7 min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828] leading-tight mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }} itemProp="headline">
            {TITLE}
          </h1>

          <p className="text-lg text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Your own visits make your GA4 numbers look bigger than they are. Here is how to keep them out, with a screenshot for every click.
          </p>

          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
            <div>
              <p className="text-sm font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Pip Seymour &amp; Phelan Lewis</p>
              <p className="text-xs text-gray-500" style={{ fontFamily: 'DM Sans, sans-serif' }}>KnowHow Marketing Lab</p>
            </div>
          </div>

          <figure className="mb-10">
            <img
              src={`${IMG}/ga4-internal-traffic-hero.webp`}
              alt="KnowHow Marketing Lab header: Stop your own visits counting in GA4, with the GA4 internal traffic rule form"
              width={1200}
              height={630}
              className="w-full rounded-2xl shadow-md"
              loading="eager"
              fetchPriority="high"
              itemProp="image"
            />
          </figure>

          <nav aria-label="Article sections" className="bg-gray-50 rounded-2xl p-6 mb-10 border border-gray-100">
            <p className="text-sm font-bold text-gray-700 mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>In this guide:</p>
            <ol className="space-y-2 text-sm text-[#318599]" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <li><a href="#what-you-need" className="hover:underline">1. Before you start</a></li>
              <li><a href="#step-1" className="hover:underline">2. Step 1: Tell GA4 which IP addresses are yours</a></li>
              <li><a href="#step-2" className="hover:underline">3. Step 2: Turn on the filter in Testing</a></li>
              <li><a href="#step-3" className="hover:underline">4. Step 3: Check it works, then switch it to Active</a></li>
              <li><a href="#mistakes" className="hover:underline">5. Mistakes we see</a></li>
              <li><a href="#faq" className="hover:underline">6. Frequently asked questions</a></li>
            </ol>
          </nav>

          <div
            className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-[#101828] prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-slate-700 prose-p:leading-relaxed prose-a:text-[#318599] prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-img:rounded-xl prose-img:shadow-md prose-figcaption:text-sm"
            itemProp="articleBody"
            dangerouslySetInnerHTML={{ __html: POST_CONTENT }}
          />

          <div className="mt-12 bg-[#0f2236] rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-extrabold text-white mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Did your numbers change? Tell us.
            </h2>
            <p className="text-white/80 mb-6 text-base" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Post how many places your team works from in Business Marketing Mixer, our free Facebook group, and we'll tell you what we'd look at next. {FREE_COURSE_SUMMARY}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://www.facebook.com/groups/businessmarketingmixer" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#E98C28] text-white font-bold px-8 py-3 rounded-full hover:bg-[#d4791f] transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Join the free group</a>
              <a href="/courses/seo" className="inline-block bg-white/20 text-white font-bold px-8 py-3 rounded-full hover:bg-white/30 transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Start the free course</a>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-xl font-extrabold text-[#101828] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Related articles</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { href: '/blog/ga4-set-up-guide', title: 'How to Set Up Google Analytics 4 (Step by Step)', category: 'GA4' },
                { href: '/blog/ga4-explained-for-business-owners', title: 'GA4 Explained for Business Owners', category: 'GA4' },
                { href: '/blog/how-to-set-up-google-search-console', title: 'How to Set Up Google Search Console', category: 'SEO' },
              ].map(post => (
                <Link key={post.href} href={post.href} className="block bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors border border-gray-100">
                  <span className="text-xs font-bold text-[#318599] uppercase tracking-wide block mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{post.category}</span>
                  <p className="text-sm font-bold text-gray-800 leading-snug" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{post.title}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-gray-100">
            <Link href="/blog" className="text-[#318599] hover:underline text-sm font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>Back to all articles</Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

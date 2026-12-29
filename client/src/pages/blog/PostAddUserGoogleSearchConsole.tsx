// Blog Post: How to Add a User to Google Search Console (Owner vs Full vs Restricted)
// Slug: /blog/add-user-google-search-console
// Cluster: Google Search Console / Data-Driven SEO
// Internal links: /blog/how-to-set-up-google-search-console, /blog/ga4-set-up-guide, /blog/exclude-internal-traffic-ga4, /courses/seo, /community
// External links: Google Search Console Help and Google Analytics Help only (read 18 Dec 2026)
// Built from a real question an office manager asked us in December 2026 (no client named)
// Images: hero (HTML-built, KnowHow fonts and K mark) and 4 screenshots from KnowHow's own Search Console, taken 29 Dec 2026
// FAQ schema matches the visible FAQ section on this page only (kernel hard rule 21)
// Author: Pip Seymour & Phelan Lewis

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import Footer from '@/components/Footer';
import { Link } from 'wouter';
import { FREE_COURSE_SUMMARY } from '@/lib/freeCourse';

const SLUG = 'add-user-google-search-console';
const URL = `https://knowhowmarketinglab.com/blog/${SLUG}`;
const TITLE = 'How to Add a User to Google Search Console (Owner, Full or Restricted?)';
const META_TITLE = 'Add a User to Google Search Console: Owner vs Full | KnowHow';
const DESCRIPTION = 'Add your marketing agency to Google Search Console the right way. What Owner, Full and Restricted mean, which to give, and why agencies need Owner.';

const IMG = '/blog/gsc-add-user';
const IMG_ABS = `https://knowhowmarketinglab.com${IMG}`;
const HELP_USERS = 'https://support.google.com/webmasters/answer/7687615';
const HELP_VERIFY = 'https://support.google.com/webmasters/answer/9008080';
const HELP_ASSOC = 'https://support.google.com/webmasters/answer/9419894';
const HELP_GA_LINK = 'https://support.google.com/analytics/answer/10737381';

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is the difference between Owner and Full access in Search Console?',
    a: 'Google says an Owner has full control: they can add and remove users, change settings, see all data and use all tools. A Full user can see all data and take some actions, but cannot add or remove users.',
  },
  {
    q: 'I removed our marketing person as an Owner. Why can I only add them back as Owner?',
    a: 'Google says that when Search Console tells you a person "may only be added as Owner", that person already owns a parent property. For example, an Owner of the Domain property for your whole website. Check the parent property too. A former owner can also stay owner-only while they still have edit rights in your Google Analytics or Publish rights in Tag Manager, because Google can use those to verify them again. To add them as Full, every one of those has to go first.',
  },
  {
    q: 'Why can I not change a verified owner to Full user?',
    a: 'Google says a verified owner can be removed but not downgraded. Remove them, take every verification token off your website, and take away their Analytics edit and Tag Manager Publish rights. Then you can add them back at a lower level.',
  },
  {
    q: 'I removed an owner. Why did they come back?',
    a: 'Google says a removed owner can verify again as long as their token is still on your site, such as an HTML file, a meta tag, a DNS record, or Google Analytics or Tag Manager access. Look under Unused ownership tokens on the Users and permissions page.',
  },
  {
    q: 'Does my marketing agency need Owner access?',
    a: 'Our recommendation: yes, while you work together. Google only lets an Owner link Search Console to Google Analytics, approve links to other Google tools and add or remove people. Your agency\'s reporting and audit tools also sign in with their own email. You stay a verified owner the whole time, and you remove them and their tokens when the work ends.',
  },
  {
    q: 'What does a Restricted user see?',
    a: 'Google says a Restricted user has view access to most data. It suits someone who only needs to look, like a bookkeeper or a business partner.',
  },
  {
    q: 'How many users can a Search Console property have?',
    a: 'Google says up to 100 users who are not owners (Full, Restricted or associate) per property.',
  },
];

const POST_CONTENT = `
<p><strong>Short answer:</strong> in Search Console, open your property, click <strong>Settings</strong>, then <strong>Users and permissions</strong>, then <strong>Add user</strong>. Type their Google email, pick the level, and click <strong>Add</strong>. Only an Owner can do this. Your marketing agency needs <strong>Owner</strong> while you work together, because linking Search Console to GA4 and managing users are Owner-only jobs. Full or Restricted suits people who only need to look.</p>

<p>This one comes straight from our inbox.</p>

<p>We work with a family-run painting company. Their office manager looks after all their Google accounts, and she does it well. When a new agency starts, she gives them the access they need. When the setup work is done, she moves them back down. That's a habit we wish every business had.</p>

<p>So in December, she went into Search Console to move us from Owner to Full user. She removed our Owner access, clicked Add user, typed our email and picked Full. Search Console said no. The only choice it would give her for our email was Owner.</p>

<p>Her question to us was simple: "If you know a way to add yourself back with only Full access, please let me know." We said we'd find out. Here is what we found, what it means for any business, and what you can actually do about it.</p>

<div style="background:#FEF3E2;border-left:6px solid #E98C28;border-radius:12px;padding:18px 22px;margin:24px 0">
<p style="margin:0 0 8px"><strong>Quick check: is this you?</strong> Answer yes or no to each:</p>
<ul style="margin:0">
<li>Is someone outside your business working on your website or Google search?</li>
<li>Do you know who is an Owner of your Search Console right now?</li>
<li>Has anyone left your team, or stopped working with you, this year?</li>
</ul>
<p style="margin:8px 0 0">A yes to the first or last, or a no to the middle one? Open Search Console and follow along.</p>
</div>

<h2 id="levels">The access levels, in plain words</h2>
<p>Google has three levels for people, plus a fourth for linked tools (<a href="${HELP_USERS}" target="_blank" rel="noopener noreferrer">Search Console Help: Managing owners, users, and permissions</a>):</p>
<table>
<thead><tr><th>Level</th><th>What they can do</th><th>Who it suits (our view)</th></tr></thead>
<tbody>
<tr><td><strong>Owner</strong></td><td>Full control. Adds and removes users, changes settings, sees all data and uses all tools.</td><td>You, and your marketing agency while you work together.</td></tr>
<tr><td><strong>Full user</strong></td><td>Sees all data and can take some actions. Cannot add or remove users.</td><td>Someone who needs to see everything but not change users or links.</td></tr>
<tr><td><strong>Restricted user</strong></td><td>Can view most data.</td><td>Someone who only needs to look.</td></tr>
<tr><td><strong>Associate</strong></td><td>A linked account or tool that can do certain tasks for the site. It cannot open your Search Console.</td><td>Set up when you link tools, not added by hand.</td></tr>
</tbody>
</table>
<p>Your website must always have at least one verified owner. If every verified owner is removed, Google says everyone else loses access after a grace period (<a href="${HELP_USERS}" target="_blank" rel="noopener noreferrer">source</a>).</p>

<h3 id="two-owners">Two kinds of Owner</h3>
<p>This is the part that trips people up.</p>
<ul>
<li><strong>Verified owner:</strong> proved they own the site with a "token" on your website, like an HTML file, a meta tag, a DNS record, or your Google Analytics or Tag Manager code (<a href="${HELP_VERIFY}" target="_blank" rel="noopener noreferrer">Search Console Help: Verify your site ownership</a>).</li>
<li><strong>Delegated owner:</strong> was made an Owner by another Owner, with no token.</li>
</ul>
<p>Both have the same powers. The difference shows up when you want to change or remove them.</p>

<h2 id="add">How to add a user, step by step</h2>
<p>You need to be an Owner to do this.</p>
<figure><img src="${IMG}/gsc-users-step-1-users-and-permissions.webp" alt="Search Console Users and permissions page with the Add user button and Unused ownership tokens boxed in orange" width="1400" height="702" loading="lazy" decoding="async" /><figcaption>The Users and permissions page. Add user is on the left. Unused ownership tokens is on the right.</figcaption></figure>
<ol>
<li>Open <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer">Google Search Console</a> and pick your website from the list at the top left.</li>
<li>Click <strong>Settings</strong> (bottom of the left menu).</li>
<li>Click <strong>Users and permissions</strong>. You only see this page if you are an Owner.</li>
<li>Click <strong>Add user</strong>.</li>
<li>Type the person's Google account email. Google does not allow group emails here.</li>
<li>Pick <strong>Full</strong> or <strong>Restricted</strong> (or Owner if you mean it).</li>
<li>Click <strong>Add</strong>.</li>
</ol>
<figure><img src="${IMG}/gsc-users-step-2-add-user-permission.webp" alt="Search Console Add user box with the Permission menu open showing Owner, Full and Restricted" width="1200" height="612" loading="lazy" decoding="async" /><figcaption>The Permission menu. Full is picked for you unless you change it.</figcaption></figure>
<p>Steps from <a href="${HELP_USERS}" target="_blank" rel="noopener noreferrer">Managing owners, users, and permissions</a>, read 18 December 2026.</p>

<div style="background:#e8f4f7;border-left:6px solid #318599;border-radius:12px;padding:18px 22px;margin:24px 0">
<p style="margin:0"><strong>Checkpoint:</strong> look at the list on Users and permissions. Do you see the new person with the level you picked? Then ask them to open Search Console and check they can see your website.</p>
</div>

<h2 id="change">How to change someone's access</h2>
<ol>
<li>On <strong>Users and permissions</strong>, click the three dots next to the person.</li>
<li>Click <strong>Change permissions</strong>, pick the new level and save.</li>
</ol>
<figure><img src="${IMG}/gsc-users-step-3-change-permissions-greyed.webp" alt="Search Console three-dot menu for a user with Change permissions greyed out and boxed in orange" width="1400" height="315" loading="lazy" decoding="async" /><figcaption>Greyed out means you can't change this person here. On our own account it's greyed out because you can't change your own permission.</figcaption></figure>
<p><strong>No Change permissions option?</strong> Then that person is a <strong>verified owner</strong>. Google says verified owners can be removed, but not moved down to Full (<a href="${HELP_USERS}" target="_blank" rel="noopener noreferrer">source</a>). Remove them first, along with every token (see below), then add them back at the level you want.</p>

<h2 id="owner-only">Fix: "This user may only be added as Owner"</h2>
<p>This is the exact message the office manager hit. Here is what Google says, and what we think was going on.</p>

<h3 id="why-owner-only">What Google says</h3>
<ul>
<li>The message means <strong>the person already owns a parent property</strong>, and adding them as Full or Restricted would be a demotion, which isn't allowed (<a href="${HELP_USERS}" target="_blank" rel="noopener noreferrer">source</a>).</li>
<li>Verified owners <strong>can be removed but not downgraded</strong>.</li>
<li>When you remove a verified owner, <strong>their tokens stay behind</strong>, and unless those tokens are deleted they can verify again.</li>
<li>Some people verify through Google Analytics or Tag Manager. To switch that off for good, take away their <strong>edit, Publish or Admin</strong> rights there, or change the account your site uses.</li>
</ul>

<h3 id="our-read">What we think was happening</h3>
<p>This part is our read, not Google's words. Our agency still had <strong>Editor access in her Google Analytics</strong>, because we need it to do the work. Google can use that access as proof that we own the website. So even after she removed us, Search Console still treated our email as an owner it could not move down.</p>
<p>A parent property, like a Domain property that covers the whole site, can cause the same message. Check both.</p>

<h3 id="can-it-be-full">So can you add a former owner back as Full?</h3>
<p>Yes, but only if you take away <strong>everything</strong> that proves they own the site. That means:</p>
<ol>
<li>Remove them from every version of your website in Search Console, including any Domain property.</li>
<li>Take their verification tokens off your website: the HTML file, meta tag or DNS record listed under <strong>Unused ownership tokens</strong>.</li>
<li>Take away their <strong>edit</strong> rights in Google Analytics, and their <strong>Publish or Admin</strong> rights in Tag Manager.</li>
<li>Then add them back as Full.</li>
</ol>
<p>The catch: step 3 also stops them working on your Analytics and Tag Manager. For an agency that manages your tracking, that usually isn't what you want.</p>

<h3 id="your-options">Your three real options</h3>
<table>
<thead><tr><th>Option</th><th>What you give up</th></tr></thead>
<tbody>
<tr><td><strong>Keep your agency as Owner</strong> while you work together, and remove them when you stop.</td><td>Nothing, as long as you stay a verified owner and check the list.</td></tr>
<tr><td><strong>Add a different email</strong> from your agency, one that has never been an owner, as Full.</td><td>Their reports and tools often sign in with the original email, so those may stop.</td></tr>
<tr><td><strong>Strip all their tokens and access</strong>, then add them back as Full.</td><td>Their access to your Analytics and Tag Manager.</td></tr>
</tbody>
</table>
<p>Still stuck? Take a screenshot of the message and the property name, and bring it to <a href="/community">The Lab</a>. We'll look at it with you.</p>

<h2 id="remove">How to remove an owner for good</h2>
<p>Removing an owner on the screen is only half the job. Google says a removed owner can come back on their own as long as their token is still on your website (<a href="${HELP_USERS}" target="_blank" rel="noopener noreferrer">source</a>). Owners get an email when that happens.</p>
<ol>
<li>On <strong>Users and permissions</strong>, click the three dots next to the person and remove them.</li>
<li>A box lists their verification tokens. Write them down. You can also click the three dots, then <strong>Ownership verification details</strong>, to see how someone verified.</li>
<li>Take each one off your website: the HTML file, the meta tag, the DNS record, or their Google Analytics or Tag Manager access.</li>
<li>Back on Users and permissions, check <strong>Unused ownership tokens</strong> and click <strong>Verify removal</strong> (<a href="https://developers.google.com/search/blog/2024/04/search-console-ownership-token-management" target="_blank" rel="noopener noreferrer">Google Search Central Blog, Apr 2024</a>).</li>
</ol>
<figure><img src="${IMG}/gsc-users-step-4-verification-methods.webp" alt="Search Console Ownership verification details box showing an HTML tag verification method, boxed in orange" width="1200" height="740" loading="lazy" decoding="async" /><figcaption>Ownership verification details shows how each owner proved they own the site. Here it's an HTML tag (code blurred).</figcaption></figure>
<p><strong>Be careful:</strong> Google warns the same token can also prove ownership for other Google tools. Check before you delete anything from your website, or ask your web person.</p>

<h2 id="which">Which access does your marketing person need, and why?</h2>
<p>Our recommendation, from setting this up for our clients: <strong>give your agency Owner access while you work together.</strong> Here is why.</p>
<ul>
<li><strong>Linking your tools.</strong> Google says you must be a Search Console <strong>owner</strong>, with Editor access in Google Analytics, to link the two (<a href="${HELP_ASSOC}" target="_blank" rel="noopener noreferrer">Search Console Help: Associations</a>, <a href="${HELP_GA_LINK}" target="_blank" rel="noopener noreferrer">Analytics Help: Connect Search Console</a>). Requests to link other Google tools also go to Owners to approve.</li>
<li><strong>Adding and removing people.</strong> Only Owners can do this, so a Full user can't tidy up old access for you.</li>
<li><strong>Their tools sign in as them.</strong> Reporting dashboards and audit tools connect to Search Console with your marketing person's own email. If their access drops, those reports stop.</li>
<li><strong>Fixes don't wait.</strong> Search Console changes often. With Owner access, your agency can act the same day instead of booking a call to walk you through it.</li>
</ul>
<p>A Full or Restricted user is great for people who only need to look: a bookkeeper, a business partner, a new team member.</p>
<p>Giving Owner does not hand over your website. <strong>You</strong> stay a verified owner, you can see everyone on the list, and you can remove anyone at any time. When the work ends, remove your agency and their tokens (the steps above). Put both in your agreement: Owner while you work together, removed when you stop.</p>

<h2 id="habit">A 5-minute habit</h2>
<p>Every few months, open <strong>Users and permissions</strong> and ask: do I know every name on this list, and does each one still need it? Google suggests the same: give people only the access they need, and take it away when they stop working on the site (<a href="https://developers.google.com/search/blog/2023/02/search-console-user-permissions-update" target="_blank" rel="noopener noreferrer">Google Search Central Blog, Feb 2023</a>).</p>

<h2 id="videos">Watch next</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=Wf_LyiG0SgI" target="_blank" rel="noopener noreferrer">How to Set Up Google Search Console (step-by-step verification)</a></li>
<li><a href="https://www.youtube.com/watch?v=fAuyE8LEfNw" target="_blank" rel="noopener noreferrer">How to Link Google Search Console and GA4</a></li>
</ul>
<p>New to Search Console? Start with our <a href="/blog/how-to-set-up-google-search-console">Search Console set-up guide</a>. Setting up GA4 too? See our <a href="/blog/ga4-set-up-guide">GA4 set-up guide</a> and <a href="/blog/exclude-internal-traffic-ga4">how to keep your own visits out of GA4</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
${FAQS.map(f => `<h3>${f.q}</h3>\n<p>${f.a}</p>`).join('\n')}

<h2 id="sources">Sources</h2>
<p>Google Help pages read on 18 December 2026:</p>
<ul>
<li><a href="${HELP_USERS}" target="_blank" rel="noopener noreferrer">Managing owners, users, and permissions</a> (Search Console Help)</li>
<li><a href="${HELP_VERIFY}" target="_blank" rel="noopener noreferrer">Verify your site ownership</a> (Search Console Help)</li>
<li><a href="${HELP_ASSOC}" target="_blank" rel="noopener noreferrer">Manage property associations</a> (Search Console Help)</li>
<li><a href="${HELP_GA_LINK}" target="_blank" rel="noopener noreferrer">Connect Search Console to Google Analytics</a> (Analytics Help)</li>
<li><a href="https://developers.google.com/search/blog/2023/02/search-console-user-permissions-update" target="_blank" rel="noopener noreferrer">Updating Search Console users and permissions management</a> and <a href="https://developers.google.com/search/blog/2024/04/search-console-ownership-token-management" target="_blank" rel="noopener noreferrer">ownership token management</a> (Google Search Central Blog)</li>
</ul>
`;

export default function PostAddUserGoogleSearchConsole() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "How to Add a User to Google Search Console",
      "description": DESCRIPTION,
      "author": [
        { "@type": "Person", "name": "Pip Seymour", "url": "https://knowhowmarketinglab.com/about" },
        { "@type": "Person", "name": "Phelan Lewis", "url": "https://knowhowmarketinglab.com/about" }
      ],
      "publisher": { "@type": "Organization", "name": "KnowHow Marketing Lab", "url": "https://knowhowmarketinglab.com" },
      "datePublished": "2026-12-29T12:00:00-08:00",
      "dateModified": "2026-12-29T12:00:00-08:00",
      "inLanguage": "en-CA",
      "image": [`${IMG_ABS}/gsc-add-user-hero-16x9.webp`, `${IMG_ABS}/gsc-add-user-hero-4x3.webp`, `${IMG_ABS}/gsc-add-user-hero-1x1.webp`],
      "mainEntityOfPage": { "@type": "WebPage", "@id": URL },
      "about": [{ "@type": "Thing", "name": "Google Search Console" }, { "@type": "Thing", "name": "User permissions" }],
      "articleSection": "Search Console",
      "keywords": ["add user to Google Search Console", "Search Console owner vs full user", "Search Console permissions", "may only be added as owner", "remove owner Search Console"]
    };
    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://knowhowmarketinglab.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://knowhowmarketinglab.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Add a User to Google Search Console", "item": URL }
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
      ['meta[property="og:image"]', `${IMG_ABS}/gsc-add-user-hero.webp`],
      ['meta[name="twitter:image"]', `${IMG_ABS}/gsc-add-user-hero.webp`],
      ['meta[name="twitter:title"]', META_TITLE],
      ['meta[name="twitter:description"]', DESCRIPTION],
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
              <li className="text-gray-600">Add a User to Google Search Console</li>
            </ol>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-[#e8f4f7] text-[#318599] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>SEO</span>
            <span className="text-sm text-gray-400" style={{ fontFamily: 'DM Sans, sans-serif' }}>December 29, 2026</span>
            <span className="text-sm text-gray-400" style={{ fontFamily: 'DM Sans, sans-serif' }}>7 min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828] leading-tight mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }} itemProp="headline">
            {TITLE}
          </h1>

          <p className="text-lg text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Who should be an Owner, who should be Full, why your agency needs Owner, and why Search Console sometimes will only let you pick Owner. Plain steps, straight from Google's help pages.
          </p>

          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
            <div>
              <p className="text-sm font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Pip Seymour &amp; Phelan Lewis</p>
              <p className="text-xs text-gray-500" style={{ fontFamily: 'DM Sans, sans-serif' }}>KnowHow Marketing Lab</p>
            </div>
          </div>

          <figure className="mb-10">
            <img
              src={`${IMG}/gsc-add-user-hero.webp`}
              alt="KnowHow Marketing Lab header: Owner, Full or Restricted? with the Search Console Add user permission menu"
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
              <li><a href="#levels" className="hover:underline">1. The access levels, in plain words</a></li>
              <li><a href="#add" className="hover:underline">2. How to add a user, step by step</a></li>
              <li><a href="#change" className="hover:underline">3. How to change someone's access</a></li>
              <li><a href="#owner-only" className="hover:underline">4. Fix: "This user may only be added as Owner"</a></li>
              <li><a href="#remove" className="hover:underline">5. How to remove an owner for good</a></li>
              <li><a href="#which" className="hover:underline">6. Which access does your marketing person need?</a></li>
              <li><a href="#faq" className="hover:underline">7. Frequently asked questions</a></li>
            </ol>
          </nav>

          <div
            className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-[#101828] prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-slate-700 prose-p:leading-relaxed prose-a:text-[#318599] prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-img:rounded-xl prose-img:shadow-md prose-figcaption:text-sm"
            itemProp="articleBody"
            dangerouslySetInnerHTML={{ __html: POST_CONTENT }}
          />

          <div className="mt-12 bg-[#0f2236] rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-extrabold text-white mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              How many names are on your list? Tell us.
            </h2>
            <p className="text-white/80 mb-6 text-base" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Post how many Owners your Search Console has in Business Marketing Mixer, our free Facebook group, and we'll tell you what we'd check first. {FREE_COURSE_SUMMARY}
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
                { href: '/blog/how-to-set-up-google-search-console', title: 'How to Set Up Google Search Console', category: 'SEO' },
                { href: '/blog/ga4-set-up-guide', title: 'How to Set Up Google Analytics 4 (Step by Step)', category: 'GA4' },
                { href: '/blog/exclude-internal-traffic-ga4', title: 'How to Exclude Your Own Visits from GA4', category: 'GA4' },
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

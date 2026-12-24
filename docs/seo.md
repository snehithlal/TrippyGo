# SEO

The build writes a separate HTML page, with its own title, description and
canonical address, for the home page and every trip category. It also writes
`sitemap.xml` from the same list, so new categories appear without extra work.

## When the domain is ready

1. Connect the domain to the Worker (see
   [cloudflare-deployment.md](cloudflare-deployment.md)).
2. Set the `SITE_URL` build variable to the new address, such as
   `https://www.example.com/`, and redeploy. Canonical links, social previews,
   structured data, the sitemap and `robots.txt` all follow it.
3. Add the domain in Google Search Console, verify it with the DNS record it
   gives you, and submit `/sitemap.xml`. Bing Webmaster Tools can import it.
4. Turn off the GitHub Pages and Vercel copies, so search engines do not see the
   same site at several addresses.
5. Create or update a Google Business Profile with the same name, phone number
   and website, and link the new address from Instagram.

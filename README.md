# Arjun Rao's Blog site

A static personal blog for [blog.arjunrao.dev](https://blog.arjunrao.dev/).

- The homepage is in `index.html`, with its stylesheet in `public/styles.css`.
- Add quotes to `public/quotes.txt` with one quote per line. The page picks a line each time it loads and keeps it on screen for that visit. Blank lines are ignored.
- The three starter post pages in `public/posts/` display “Coming soon.” Add the articles there when they’re ready.
- The portrait is the supplied photo. The three post covers are generated illustrations.

Run `npm ci` and `npm run dev` for local preview. Run `npm run build` to build the static files. With access to the Cloudflare account that owns the domain, run `npm run deploy` to publish updates.

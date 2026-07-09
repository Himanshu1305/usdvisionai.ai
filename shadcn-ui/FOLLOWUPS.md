# Follow-ups

## OG Images — Blog Articles

All 10 blog articles currently use external Unsplash URLs for `featuredImage` / OG image:

```
https://images.unsplash.com/photo-XXXXXXXXXX?w=1200&h=600&fit=crop
```

These work today but rely on Unsplash hotlink policy and availability. For production hardening:

- Download and host each image in `/public/images/blog/<slug>.jpg`
- Update `src/data/blogArticles.ts` `featuredImage` values to point to `/images/blog/<slug>.jpg`
- Ensures OG images survive if Unsplash changes its hotlink policy or CDN

Priority: LOW (works fine today, pre-launch nicety).

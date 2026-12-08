# Asia Luxury Hotels & Resorts — Interactive Map

An interactive map application for discovering and tracking luxury hotels, ryokans, and resorts across Asia. Features 400+ hand-curated properties with Michelin Key ratings, Amex FHR status, Chase The Edit membership, and hotel loyalty chain information.

## Features

- **Interactive Map**: Leaflet.js-powered map with marker clustering, color-coded pins by program tier
- **Comprehensive Filtering**: Filter by country, region, property type, prestige programs, and loyalty chains
- **Auto-Fly Navigation**: Map automatically flies to show filtered results
- **List View**: Full-screen list view showing only properties in the current map viewport
- **Property Details**: Slide-over panel with photos, badges, ratings, and "Been There" tracking
- **My Stays**: Track visited hotels with 1-5 star ratings, export as CSV/JSON
- **Shortlist**: Save properties to a wishlist, export as CSV/JSON
- **Bilingual UI**: English and Traditional Chinese (auto-detects system language, manual toggle available)
- **Mobile Responsive**: Full mobile support with bottom-sheet detail panels and swipe-to-close

## Data Coverage

| Country | Properties | Michelin Key |
|---------|-----------|--------------|
| Japan | 203 | 145 |
| Thailand | 82 | 67 |
| Indonesia | 18 | 12 |
| Singapore | 23 | 15 |
| South Korea | 20 | 10 |
| Malaysia | 16 | 9 |
| Philippines | 9 | 9 |
| Vietnam | 10 | 7 |
| Taiwan | 17 | 9 |
| Cambodia | 4 | 3 |
| Laos | 1 | 1 |
| Bhutan | 1 | 0 |
| **Total** | **404** | **287** |

## Program Tags

- **Michelin Key** (1/2/3 Keys) — Michelin Guide hotel ratings (2026 edition)
- **Amex FHR** — American Express Fine Hotels + Resorts
- **Chase The Edit** — Chase Travel's curated hotel collection
- **Other Luxury** — Notable independent luxury properties

## Hotel Loyalty Chains

- World of Hyatt
- Marriott Bonvoy
- Hilton Honors
- IHG One Rewards
- Independent / Boutique

## File Structure

```
├── index.html              # Main HTML with embedded CSS
├── script.js               # Application JavaScript
├── data.js                 # Property dataset (JS array)
├── hotels-database.json    # Standalone JSON database
├── hotel-database-dump.json # Full database dump for verification
├── APP-SPECIFICATION.md    # Complete app specification
└── backups/                # Version backups for rollback
```

## Data Schema

Each property contains:

```javascript
{
  id: Number,           // Sequential unique ID
  name: String,         // Property name
  city: String,         // City name
  region: String,       // Region slug (e.g., "japan-tokyo")
  country: String,      // Country name
  type: String,         // "hotel" | "ryokan" | "resort"
  lat: Number,          // Latitude
  lng: Number,          // Longitude
  chains: String[],     // Loyalty chain affiliations
  programs: String[],   // Program tags
  michelinKeys: Number, // 0, 1, 2, or 3
  openYear: Number,     // Year opened (nullable)
  privateOnsen: Boolean,// Private onsen in room
  highlight: String,    // Description
  website: String       // Official website
}
```

## Data Sources

- **Michelin Key**: Michelin Guide 2026 (announced September 18, 2026)
- **Amex FHR**: Official Amex FHR property lists by country
- **Chase The Edit**: Chase Travel curated collection
- **Coordinates**: Verified via Google Maps
- **Open Years**: Brand websites, Wikipedia, news articles

## Local Development

Serve with any static file server:

```bash
# Python
python3 -m http.server 8380

# Node.js
npx serve -p 8380

# PHP
php -S localhost:8380
```

Then open `http://localhost:8380`

## Deployment

This is a static site with no backend. Deploy to:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Any static hosting service

## Language Support

- **English** (default for non-Chinese systems)
- **Traditional Chinese** (auto-detected for zh-TW/zh-HK/zh-Hant systems)
- Manual toggle via "EN / 繁" button in sidebar header
- Language preference saved to localStorage

## License

Data compiled from public sources for personal use. Property information belongs to respective owners.

## Version History

See `backups/` directory for previous versions. Latest updates:
- December 2026: Complete Michelin Key 2026 Japan list (145 properties)
- December 2026: Added Thailand, Malaysia, Singapore, South Korea, Taiwan expansions
- December 2026: Traditional Chinese language support
- December 2026: "Been There" tracking with ratings
- December 2026: List view with map viewport filtering
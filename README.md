# Terai Tigers — Official franchise website

A frontend-only, season-aware React website using the supported TanStack Start framework, Tailwind CSS and accessible Radix controls. The deployment framework uses TypeScript; all official franchise content is editable JSON. No database, authentication, admin area or messaging server is included.

## Run and check

Use `bun install`, then `bun run dev`. Run tests with `bun run test --maxWorkers=2`. Production output: `bun run build`.

## Content files

- `src/data/franchise.json`: permanent name, logo URL, description, tournament, organizer, navigation, contact email and social references.
- `src/data/seasons.json`: current season ID and registry. IDs are strings such as `"3"`, matching `/season/3`.
- `src/data/season1.json`, `season2.json`, `season3.json`: independent season hero, records, players, management, fixtures, auction, awards, photographs, news, sponsors and hall of fame.
- `src/data/season-utils.ts`: eager JSON discovery, fallback, role filtering and statistics.
- `src/components/franchise/`: reusable presentation modules.
- `src/routes/`: homepage and shareable season archive.
- `src/styles.css`: Midnight Tiger design system, layouts, mobile and reduced-motion rules.

Only verified facts are populated: Season 1 champions, Season 2 runners-up and Season 3 current with 13 purchased players. Dates, years, management names, players and scores are not invented. The stadium background is illustrative generated imagery, not a photograph of a verified team venue. The supplied official tiger logo is displayed in the navigation and footer and used for the browser icon. The supplied squad poster is a visual reference only: its player and management spaces are blank and provide no identities.

## Updating the current season

Set `currentSeasonId` in `seasons.json` to the chosen registry ID. Update its registry status and the season file’s `season.status` to `current`. Mark older seasons completed. `/` defaults to the current ID; direct `/season/{id}` links preserve the selected chapter. Unknown IDs display the current season safely.

## Adding players

Edit only the relevant season’s `squad`. Season 3 currently has exactly 13 reserved objects. Replace each `null` field with verified information. Keep stable unique IDs. Supported fields: `name`, `photo`, `jerseyNumber`, `role`, `battingStyle`, `bowlingStyle`, `category`, `auctionPrice`, `nationality`, `hometown`, `captain`, `viceCaptain`, `biography`, `socials`.

Roles must be `Batsman`, `Bowler`, `All-rounder` or `Wicketkeeper` to appear under the matching filter. Unknown roles stay null and appear only under All players. Clicking a card opens full details. Use false for noncaptains. Never add Season 3 players to earlier files unless independently verified there.

## Image and logo updates

Set `franchise.logo` to the official logo’s image URL. It is displayed without distortion in navigation and footer. Use optimized images uploaded through Lovable Assets and paste their URLs into player `photo`, management `photo`, gallery `src`, news `cover` or sponsor `logo`. Preserve original logo artwork and white details. The squad poster is a reference only and does not replace interactive player cards. Do not commit large original media into the repository.

## Ownership and management

The season `management` array accepts objects with `id`, `name`, `designation`, `photo`, `biography`. Designations can include owner, co-owner, manager, captain, vice-captain, coaches and support staff. Each file is separate and never overwrites another chapter. Management remains distinct from squad records.

## Fixtures, results and scorecards

Add a match object to `matches`:

```json
{
  "id": "unique-match-id",
  "opponent": "Verified opponent name",
  "status": "upcoming",
  "date": "Verified date",
  "time": "Verified time",
  "venue": "Verified venue"
}
```

Use `upcoming`, `live` or `completed`. Live is shown only when at least one live match is explicitly configured. Completed matches may include `score`, `opponentScore`, `result`, `summary`, `playerOfMatch`, and `scorecard` with `batting` rows (`name`, `runs`, `balls`) and `bowling` rows (`name`, `overs`, `wickets`, `runs`). Clicking a match opens its details and supplied scorecard. Never fabricate schedules or scorecards.

## Gallery

Add `{ "id": "unique-id", "src": "https://...", "caption": "Verified caption", "category": "Matchday" }` to the applicable season’s gallery. Category filters appear automatically. Images open in a keyboard-accessible lightbox with previous/next controls. Empty seasons show an honest placeholder rather than unrelated imagery.

## Sponsors

Add objects with `id`, `name`, `logo`, `category` and optional `website`, `description` to the season’s sponsors. Categories can be Title Sponsor, Main Sponsor, Associate Sponsor, Supporting Partner or Media Partner. Use verified agreements only.

## News

Add `id`, `title`, `description`, `content`, `category`, optional `cover` and `date` to a season’s `news`. News cards and full article dialogs appear automatically. Empty news is hidden.

## Achievements and auction

Update each season’s `achievement.title` and `achievement.description` only with verified results. Champions and Runners-up drive franchise title/final statistics. `awards` supports `id`, `title`, `recipient`; `hallOfFame` supports profile objects. `auction` supports `status`, `purchasedPlayers`, `date`, `photos`. No unknown price is shown.

## Contact

Set `franchise.contact.email` to the official recipient. The validated form opens the visitor’s email application with an encoded subject and message. It does **not** send or store anything itself, and the visitor must send the draft. With no recipient configured, the website clearly says the form is unconnected and never claims success. `contact.phone` and `socials` are reserved editable references; only verified information should be supplied.

## Adding Season 4 and beyond

1. Copy an existing season JSON to `src/data/season4.json`, remove all previous records, and update `season.id` and `season.name`.
2. Add `{ "id": "4", "name": "Season 4", "year": null, "status": "current", "dataFile": "season4.json" }` to the registry.
3. Set `currentSeasonId` to `"4"` if it becomes the current campaign.
4. Populate only verified data. Do not modify any React component. The eager glob discovers `season[0-9]*.json`; navigation, archives and timeline use the registry.
5. Update the verified-history tests when a real new season changes the expected season count.

## Verification

Regression tests cover default/fallback, exactly 13 unverified current players, historical squad separation, championship statistics, role filtering, independent empty records, contact draft encoding and future registry IDs. Browser checks should cover direct season links, dropdown selection, squad expansion/filtering/dialogs, fixtures tabs, email validation, mobile navigation and overflow. Gallery and scorecards need real records before actual franchise content can be verified.

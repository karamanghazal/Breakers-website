# BREAKERS website

React + JavaScript (no Next.js, no TypeScript). Vite runs and builds it. English and Arabic (RTL).

## Run it
Needs Node.js 20.19 or newer (https://nodejs.org).

    npm install
    npm run dev            # open the address it prints, usually http://localhost:5173

## Publish it
    npm run build          # upload the contents of dist/ to any static host
    npm run build:standalone   # also writes standalone/breakers.html (double-click to open)

Addresses look like `/#/teams/web`, so no server configuration is needed.

## Folders
    public/images/brand/          official logos
    public/images/teams/          team emblems and the group photo
    public/images/team-members/   portraits (placeholders for now)
    public/images/projects/       project screenshots
    src/data/                     everything you edit
    src/components/  src/pages/  src/styles/

## Replace a member or photo
1. Put the photo (square, about 600x600) in `public/images/team-members/`, e.g. `web-leader.jpg`.
   Use English letters, numbers and dashes in file names.
2. In `src/data/members.js`, edit that entry: `name`, `image: 'images/team-members/web-leader.jpg'`,
   `bio`, `skills`, `linkedin`, `github`, `portfolio`.
3. Delete `placeholder: true` from the entry.

Links must start with `https://`. An empty link is hidden.

- Add a member: copy an entry, give it a new `id`, set `team`. The circle rearranges itself (two rings above 9).
- Change a leader: give that person `role: 'leader'` and everyone else in the team `'member'`. One per team.
- Administrators: `src/data/leadership.js`. Add only people who officially hold an administrative role.

Do not run `generate-placeholders.py` after naming real photos `.svg`; it rewrites the placeholder files.

## Teams
`src/data/teams.js`: names, descriptions, responsibilities, colour, emblem (both languages).

## Projects and achievements
Add objects to `src/data/projects.js` and `src/data/achievements.js`; each file has an example.
`featured: true` puts an achievement on the home page. Counters appear on team pages automatically.

## Group photo
Replace `public/images/teams/breakers-group.jpg` (same name).

## Join form, contacts, notes
In `src/data/config.js`:
- `formEndpoint`: a form service URL that accepts JSON, such as a Formspree form. While empty,
  the site says applications are not being received. Send a test application after connecting it.
- `email`, `phone`, `social`: shown when filled in.
- `showDraftNotes`, `showPlaceholderNotes`: set to `false` once your content is final.

Interface text (buttons, headings, About text) is in `src/data/strings.js` as `[English, Arabic]`.

## Still needed from BREAKERS
Member names and roles, administrators, bios and links, portraits, projects, achievements,
contact details, approval of the draft wording, and a form endpoint.

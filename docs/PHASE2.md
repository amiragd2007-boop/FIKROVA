# FIKROVA — Phase 2 continuation

## Existing application preserved
- Phase 1 routes, service cards, floating dimensional illustration assets, tab structure, rounded layouts, and expansion transitions remain in place.
- One AccountProvider in app/_layout.tsx supplies every screen through useAccount.
- The existing AsyncStorage key `fikrova.phase1` is retained. migrateAccount extends old records without replacing the user's role, saved items, conversations, artwork, or appearance.

## Global appearance contract
- Dark background: #32327B. Dark text/icons: #7C5393.
- Light background: #7C5393. Light text/icons: #32327B.
- Both modes use #FBC348 for important actions, active navigation, selection, and progress. Golden controls use indigo foregrounds for contrast.
- Ordinary text is never faded; borders, surfaces, shadows, and overlays use brand opacity variations.
- The exact indigo/violet pair has limited contrast and cannot meet standard 4.5:1 body-text contrast. This limitation is disclosed in Settings. Do not claim accessibility conformance.
- Appearance persists across navigation, role switching, logout, and local account deletion.

## Connected prototype journeys
- Publish, edit, and delete startup summaries. Public data uses an explicit field whitelist; no pitch deck or attachment is included in discovery.
- Discover published summaries across Founder and Investor roles on the same device.
- Role-aware inboxes, persistent threads, file/image/pitch attachments, shared artwork/startup links, and explicit prototype reply previews.
- Local notifications and separately labeled example remote events, with individual and per-role read states.
- Visitor problem submissions are visible to Founder and Investor feeds. Likes, saved items, and comments share immediate context state.
- Search by name, role, industry, and interests; job search and type filters; five Masterclass categories, reusable templates, and saved reading progress.
- Fundability uses seven stored answers. Each is 0–4; total score is round(sum / 28 × 100). No random or guessed score.
- Insights start at zero and aggregate stored local views and actions. They include the user's own previews, not unique remote visitors. Current likes/interest and period-based activity are labeled separately.
- Artwork upload requires a selected image. Published artwork appears in Work and the local gallery. The viewer supports paging, likes, saves, comments, native sharing, and in-app chat sharing.
- On-device contact-name import uses explicit permission, is capped at 1,000 names, and supports disabling/removal. It is unavailable in web preview; no phone numbers are stored or uploaded.

## Prototype boundaries
- Authentication and social sign-in remain labeled demos, as agreed in Phase 1.
- AI Coach remains clearly labeled preset educational guidance, not real AI analysis.
- Community profiles, vacancies, lessons, and partnership records are sample content. Applications and connection requests are not delivered remotely.
- No backend, push delivery, cloud file storage, or encrypted multi-user messaging is connected.
- Private documents exist only as local cached attachments; operating systems may expire cached file URIs. Local storage is not a secure production document vault.
- Arabic applies to navigation, fields, and key controls. Sample content retains its original language.
- Native contact/photo permission descriptions require a new Expo native build. System permission and sharing dialogs are OS-controlled.

## Quality checks
`services/quality.ts` exports runPrototypeChecks for appearance contracts, legacy account migration, 0/100/mixed assessment math, funding parsing, unavailable match scores, zero analytics, and stripping private startup fields.

Code paths and state contracts were reviewed during implementation. No terminal test runner or physical-device session was available; the smoke-check function and following device journeys still need execution before production release:
1. Test welcome → all roles → demo registration → setup/interests → correct tab count.
2. Publish a startup as Founder; switch to Investor; search/open its public summary and express interest; switch back without losing data.
3. Send text and image/file/pitch attachments; preview a labeled reply; return to inbox and reload to verify history.
4. Publish Visitor artwork and a problem; verify Work, gallery, saved artwork, and Founder/Investor Suggestions.
5. Enter seven readiness answers, calculate, reload, reset, and verify the score.
6. Open owned artwork/startups and inspect local analytics without synthetic activity.
7. Switch modes on each role, navigate through details, reload, logout/resume, and verify persistence.
8. Test individual notification reads and role-specific mark-all behavior.
9. Check 320/375/414px phones, tablets, landscape, keyboard visibility, safe areas, search expansion, masonry paging, and cached attachment failures.
10. Test contact permission denial/grant and photo cancellation on iOS/Android; confirm web limitation feedback.

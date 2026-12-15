# Homebase daily schedule

The homepage renders its own schedule. There are no schedule iframes, API keys,
Google login requests, or third-party data services. The browser selects today's
date in America/Los_Angeles, checks the active period every 30 seconds, and rolls
over at midnight. Selecting another date stays in preview until Today is clicked.

## Verified sources (December 15, 2026)

- [O'Farrell High School Calendar 2026–27](https://docs.google.com/document/d/1h1nPdy65kUO00iMMrBa-03XHjn-oObtFqxROVySEanw/view): dated holidays, breaks, finals, rallies and exceptions. Read table cells and colors, not just flattened text.
- [Official Bell Schedules PDF](https://drive.google.com/file/d/1wki5iPsXuKvRetNRdT8tSDYBEzhit24x/view): regular A/B pages 1–2, minimum day page 4, six periods page 5, modified page 7, finals page 8, rally page 10, Luau page 13.
- Existing portal widget checked against December 9 (minimum A), December 14 (regular A), December 15 (regular B), December 16 (1A/1B finals), and December 17 (2A/2B finals).
- Weston confirmed December 15 that Falcon Flex Wednesdays keep the same minimum-day times but use different classes in Periods 1, 2, and 3 instead of A/B. Applied from the calendar's January 20 Falcon Flex start.

This is a checked copy of schedule facts, **not a live sync** of the school Doc.
Later calendar corrections must be reviewed and published. School announcements
take precedence. No private student or staff records are included.

## Updating

Edit `bell-schedule.mjs`. `calendar` holds closures, explicitly documented
Wednesday rotations, finals, rally dates, named special days awaiting times, and
date-specific `overrides`. Overrides take precedence over all other rules:

```js
'2027-01-13': {
  title: 'Confirmed special schedule', status: 'school', note: '',
  rows: [['Homebase', '08:30', '09:10'] /* add all confirmed periods */]
}
```

Do not infer a timetable merely from an event name or yellow calendar cell.
Unconfirmed special days display a clear message and no guessed bell times.
Outside the defined school year, the widget says the calendar is unavailable.
Monday/Thursday use regular A; Tuesday/Friday use regular B. Wednesday uses the
explicit pre-Falcon-Flex rotation or the confirmed generic minimum-day periods.

Run `node scripts/test-bell-schedule.mjs`, inspect desktop and phone layouts,
and publish the existing Homebase main branch. Update the `checked` date and the
homepage's source-details date when reviewing revised official sources.

Typography: Newsreader headings, Public Sans readable labels/times, IBM Plex Mono
small metadata; O'Farrell navy, gold and red. Keep future components in these roles.

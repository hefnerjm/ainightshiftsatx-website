/*
 * Wayside Chapel — ROOTS Ministry radiator data
 * -------------------------------------------------------
 * This is the ONLY file you edit to update the board.
 *
 * ⚠ SAMPLE DATA: every family below is fictional placeholder data.
 * Replace with real families before use. Privacy rules for real data:
 *   - Family surname or first names only. NEVER put a child's name,
 *     photo, school, case number, or CPS details in this file.
 *   - Do not commit real family data to a public GitHub repo.
 *
 * Dates are YYYY-MM-DD.
 */
window.RIVER_DATA = {
  sample: true,            // set to false once real data is in — hides the SAMPLE banner
  updated: "2026-12-03",   // shown in the footer
  // Footer line after "Want to help a family?". Use a ministry address, not a
  // personal one: this repo is public on GitHub.
  contact: "Talk with a ROOTS ministry leader.",

  // "Capacity signal" thresholds: how many AVAILABLE trained families
  // a stream should keep in reserve before we flag "recruit more".
  reserveTarget: { apn: 2, foster: 2, dga: 2 },

  /* ── UPSTREAM · Alliance Prevention Network (APN) ─────────────────
   * Trained families. `request` = the active CPS-referred request they
   * are serving (null = available). Each request opens a 6-month
   * follow-up support window starting on `opened`.
   */
  apn: [
    { family: "The Alvarez Family",  trained: "2025-09-13",
      request: { type: "Bed build", opened: "2026-07-18",
                 followUps: ["2026-08-15", "2026-09-26", "2026-11-07"], nextFollowUp: "2026-12-12" } },
    { family: "The Brooks Family",   trained: "2025-09-13",
      request: { type: "Groceries", opened: "2026-10-02",
                 followUps: ["2026-10-30"], nextFollowUp: "2026-12-06" } },
    { family: "The Nguyen Family",   trained: "2026-02-21",
      request: { type: "Bed build + bedding", opened: "2026-06-09",
                 followUps: ["2026-07-10", "2026-08-21", "2026-10-04", "2026-11-15"], nextFollowUp: "2026-12-08" } },
    { family: "The Patel Family",    trained: "2026-02-21",
      request: { type: "Home repair", opened: "2026-11-20",
                 followUps: [], nextFollowUp: "2026-12-18" } },
    { family: "The Okafor Family",   trained: "2026-05-16", request: null },
    { family: "The Reyes Family",    trained: "2026-05-16", request: null }
  ],

  /* ── IN THE RIVER · Foster families ───────────────────────────────
   * `placement` = current placement (null = licensed & open).
   * `needs` = ways the church can come alongside right now.
   * Keep child info to a count and an age range only.
   */
  foster: [
    { family: "The Carter Family",   licensed: "2024-03-01",
      placement: { since: "2026-09-12", children: 2, ages: "3 & 5" },
      needs: ["Meals", "Babysitting"] },
    { family: "The Delgado Family",  licensed: "2023-11-15",
      placement: { since: "2026-11-28", children: 1, ages: "Infant" },
      needs: ["Meals", "Diapers & formula", "Prayer"] },
    { family: "The Foster-Lee Family", licensed: "2025-01-20",
      placement: { since: "2026-04-03", children: 3, ages: "7–12" },
      needs: ["Rides to visits", "Tutoring"] },
    { family: "The Hall Family",     licensed: "2022-08-08",
      placement: { since: "2025-12-19", children: 1, ages: "15" },
      needs: ["Date-night babysitting"] },
    { family: "The Kim Family",      licensed: "2025-06-30",
      placement: { since: "2026-10-21", children: 2, ages: "Toddler & 4" },
      needs: ["Meals", "Laundry help", "Yard work"] },
    { family: "The Morales Family",  licensed: "2026-08-14", placement: null, needs: [] },
    { family: "The Turner Family",   licensed: "2026-10-01", placement: null, needs: [] }
  ],

  /* ── DOWNSTREAM · Don't Go Alone (DGA) mentor families ────────────
   * `match` = current youth mentoring relationship (null = available).
   * `focus` = life skills they're working on together.
   */
  dga: [
    { family: "The Bennett Family",  trained: "2025-04-12",
      match: { since: "2025-06-01", youthAge: 17, focus: ["Driving", "Budgeting"] } },
    { family: "The Garza Family",    trained: "2025-04-12",
      match: { since: "2026-01-14", youthAge: 18, focus: ["Job search", "Cooking"] } },
    { family: "The Wright Family",   trained: "2026-03-07",
      match: { since: "2026-09-03", youthAge: 16, focus: ["School / FAFSA"] } },
    { family: "The Ortiz Family",    trained: "2026-09-19", match: null }
  ]
};

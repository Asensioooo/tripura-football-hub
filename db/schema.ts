import { pgTable, serial, text, integer, boolean, timestamp, index } from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

export const teams = pgTable("teams", {
  id: serial().primaryKey(),
  name: text().notNull(),
  shortName: text("short_name"),
  description: text().notNull().default(""),
  logoKey: text("logo_key"),
  homeGround: text("home_ground"),
  coach: text(),
  founded: text(),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const players = pgTable(
  "players",
  {
    id: serial().primaryKey(),
    teamId: integer("team_id")
      .notNull()
      .references(() => teams.id, { onDelete: "cascade" }),
    name: text().notNull(),
    position: text(),
    shirtNumber: integer("shirt_number"),
    photoKey: text("photo_key"),
    bio: text().notNull().default(""),
    ...timestamps,
  },
  (t) => [index("players_team_idx").on(t.teamId)],
);

// Fixtures and results share one table: a fixture becomes a result once it is marked finished.
export const matches = pgTable(
  "matches",
  {
    id: serial().primaryKey(),
    competition: text(),
    homeTeam: text("home_team").notNull(),
    awayTeam: text("away_team").notNull(),
    kickoff: timestamp({ withTimezone: true }).notNull(),
    venue: text(),
    status: text().notNull().default("scheduled"), // scheduled | live | finished | postponed
    homeScore: integer("home_score"),
    awayScore: integer("away_score"),
    notes: text().notNull().default(""),
    ...timestamps,
  },
  (t) => [index("matches_kickoff_idx").on(t.kickoff)],
);

export const news = pgTable(
  "news",
  {
    id: serial().primaryKey(),
    title: text().notNull(),
    summary: text().notNull().default(""),
    body: text().notNull().default(""),
    imageKey: text("image_key"),
    published: boolean().notNull().default(false),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("news_published_idx").on(t.published, t.publishedAt)],
);

export const posters = pgTable("posters", {
  id: serial().primaryKey(),
  title: text().notNull(),
  caption: text().notNull().default(""),
  imageKey: text("image_key").notNull(),
  published: boolean().notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const standings = pgTable("standings", {
  id: serial().primaryKey(),
  competition: text().notNull().default("League"),
  team: text().notNull(),
  played: integer().notNull().default(0),
  won: integer().notNull().default(0),
  drawn: integer().notNull().default(0),
  lost: integer().notNull().default(0),
  goalsFor: integer("goals_for").notNull().default(0),
  goalsAgainst: integer("goals_against").notNull().default(0),
  points: integer().notNull().default(0),
  ...timestamps,
});

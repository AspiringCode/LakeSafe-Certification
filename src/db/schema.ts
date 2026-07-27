import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  real,
  pgEnum,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const userRole = pgEnum("user_role", ["teacher", "admin", "student"]);
export const windowStatus = pgEnum("window_status", ["scheduled", "open", "closed"]);
export const questionType = pgEnum("question_type", [
  "mc",
  "scenario",
  "tf_justify",
  "signage",
  "ordering",
]);
export const sessionStatus = pgEnum("session_status", ["open", "closed"]);
export const attemptStatus = pgEnum("attempt_status", [
  "in_progress",
  "submitted",
]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash"),
  name: text("name").notNull(),
  role: userRole("role").notNull().default("teacher"),
  orgName: text("org_name"),
  ageConfirmedAt: timestamp("age_confirmed_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const levels = pgTable("levels", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  levelNumber: integer("level_number").notNull(),
  name: text("name").notNull(),
  numQuestions: integer("num_questions").notNull(),
  timeLimitMinutes: integer("time_limit_minutes").notNull(),
  passPct: real("pass_pct").notNull(),
  poolMultiplier: real("pool_multiplier").notNull().default(3),
  windowed: boolean("windowed").notNull().default(false),
  topicWeights: jsonb("topic_weights"),
  active: boolean("active").notNull().default(true),
});

export const topics = pgTable("topics", {
  id: uuid("id").defaultRandom().primaryKey(),
  levelId: uuid("level_id")
    .notNull()
    .references(() => levels.id),
  name: text("name").notNull(),
});

export const questions = pgTable("questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  levelId: uuid("level_id")
    .notNull()
    .references(() => levels.id),
  topicId: uuid("topic_id")
    .notNull()
    .references(() => topics.id),
  questionSetId: uuid("question_set_id").references(() => questionSets.id),
  externalKey: text("external_key").notNull().unique(),
  type: questionType("type").notNull(),
  prompt: text("prompt").notNull(),
  imagePath: text("image_path"),
  options: jsonb("options").notNull(),
  correct: jsonb("correct").notNull(),
  sourceCitation: text("source_citation").notNull(),
  active: boolean("active").notNull().default(true),
});

export const questionSets = pgTable("question_sets", {
  id: uuid("id").defaultRandom().primaryKey(),
  levelId: uuid("level_id")
    .notNull()
    .references(() => levels.id),
  label: text("label").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const testingWindows = pgTable("testing_windows", {
  id: uuid("id").defaultRandom().primaryKey(),
  levelId: uuid("level_id")
    .notNull()
    .references(() => levels.id),
  questionSetId: uuid("question_set_id").references(() => questionSets.id),
  name: text("name").notNull(),
  opensAt: timestamp("opens_at").notNull(),
  closesAt: timestamp("closes_at").notNull(),
  status: windowStatus("status").notNull().default("scheduled"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const rosters = pgTable("rosters", {
  id: uuid("id").defaultRandom().primaryKey(),
  teacherId: uuid("teacher_id")
    .notNull()
    .references(() => users.id),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const rosterMembers = pgTable("roster_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  rosterId: uuid("roster_id")
    .notNull()
    .references(() => rosters.id),
  displayLabel: text("display_label").notNull(),
});

export const examSessions = pgTable("exam_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  rosterId: uuid("roster_id")
    .notNull()
    .references(() => rosters.id),
  levelId: uuid("level_id")
    .notNull()
    .references(() => levels.id),
  status: sessionStatus("status").notNull().default("open"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const sessionCodes = pgTable("session_codes", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: uuid("session_id")
    .notNull()
    .references(() => examSessions.id),
  rosterMemberId: uuid("roster_member_id")
    .notNull()
    .references(() => rosterMembers.id),
  code: text("code").notNull().unique(),
  used: boolean("used").notNull().default(false),
});

export const attempts = pgTable(
  "attempts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sessionId: uuid("session_id").references(() => examSessions.id),
    rosterMemberId: uuid("roster_member_id").references(
      () => rosterMembers.id
    ),
    levelId: uuid("level_id")
      .notNull()
      .references(() => levels.id),
    windowId: uuid("window_id").references(() => testingWindows.id),
    userId: uuid("user_id").references(() => users.id),
    band: integer("band"),
    status: attemptStatus("status").notNull().default("in_progress"),
    startedAt: timestamp("started_at").notNull().defaultNow(),
    expiresAt: timestamp("expires_at").notNull(),
    submittedAt: timestamp("submitted_at"),
    questionOrder: jsonb("question_order").notNull(),
    responses: jsonb("responses").notNull().default({}),
    rawScore: integer("raw_score"),
    topicBreakdown: jsonb("topic_breakdown"),
    passed: boolean("passed"),
  },
  (t) => ({
    oneAttemptPerWindow: uniqueIndex("attempts_window_user_unique").on(
      t.windowId,
      t.userId
    ),
  })
);

export const certificates = pgTable("certificates", {
  id: uuid("id").defaultRandom().primaryKey(),
  attemptId: uuid("attempt_id")
    .notNull()
    .references(() => attempts.id)
    .unique(),
  publicId: text("public_id").notNull().unique(),
  nameOnCert: text("name_on_cert").notNull(),
  levelSlug: text("level_slug").notNull(),
  levelName: text("level_name").notNull(),
  band: integer("band"),
  bandLabel: text("band_label"),
  issuedAt: timestamp("issued_at").notNull().defaultNow(),
});

export const feedback = pgTable("feedback", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  message: text("message").notNull(),
  context: text("context"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

CREATE TYPE "public"."window_status" AS ENUM('scheduled', 'open', 'closed');--> statement-breakpoint
ALTER TYPE "public"."user_role" ADD VALUE 'student';--> statement-breakpoint
CREATE TABLE "question_sets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"level_id" uuid NOT NULL,
	"label" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "testing_windows" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"level_id" uuid NOT NULL,
	"question_set_id" uuid,
	"name" text NOT NULL,
	"opens_at" timestamp NOT NULL,
	"closes_at" timestamp NOT NULL,
	"status" "window_status" DEFAULT 'scheduled' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "attempts" ALTER COLUMN "session_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "attempts" ALTER COLUMN "roster_member_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "window_id" uuid;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "user_id" uuid;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "band" integer;--> statement-breakpoint
ALTER TABLE "certificates" ADD COLUMN "band" integer;--> statement-breakpoint
ALTER TABLE "certificates" ADD COLUMN "band_label" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "question_set_id" uuid;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "age_confirmed_at" timestamp;--> statement-breakpoint
ALTER TABLE "question_sets" ADD CONSTRAINT "question_sets_level_id_levels_id_fk" FOREIGN KEY ("level_id") REFERENCES "public"."levels"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "testing_windows" ADD CONSTRAINT "testing_windows_level_id_levels_id_fk" FOREIGN KEY ("level_id") REFERENCES "public"."levels"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "testing_windows" ADD CONSTRAINT "testing_windows_question_set_id_question_sets_id_fk" FOREIGN KEY ("question_set_id") REFERENCES "public"."question_sets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "attempts" ADD CONSTRAINT "attempts_window_id_testing_windows_id_fk" FOREIGN KEY ("window_id") REFERENCES "public"."testing_windows"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "attempts" ADD CONSTRAINT "attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "questions" ADD CONSTRAINT "questions_question_set_id_question_sets_id_fk" FOREIGN KEY ("question_set_id") REFERENCES "public"."question_sets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "attempts_window_user_unique" ON "attempts" USING btree ("window_id","user_id");
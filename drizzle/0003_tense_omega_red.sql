ALTER TABLE "levels" ADD COLUMN "windowed" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "levels" ADD COLUMN "topic_weights" jsonb;
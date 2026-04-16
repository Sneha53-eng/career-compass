-- Add missing columns to Assessment table
ALTER TABLE "Assessment" ADD COLUMN "course" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Assessment" ADD COLUMN "answers" JSONB;
ALTER TABLE "Assessment" ADD COLUMN "score" DOUBLE PRECISION;

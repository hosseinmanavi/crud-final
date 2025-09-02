/*
  Warnings:

  - You are about to drop the column `lastName` on the `Users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Products" ALTER COLUMN "image" DROP NOT NULL;

-- AlterTable
ALTER TABLE "public"."Users" DROP COLUMN "lastName";

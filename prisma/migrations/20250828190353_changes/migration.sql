/*
  Warnings:

  - You are about to drop the column `description` on the `Products` table. All the data in the column will be lost.
  - You are about to drop the column `gallery` on the `Products` table. All the data in the column will be lost.
  - You are about to drop the column `url` on the `Products` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "public"."Products_url_key";

-- AlterTable
ALTER TABLE "public"."Products" DROP COLUMN "description",
DROP COLUMN "gallery",
DROP COLUMN "url";

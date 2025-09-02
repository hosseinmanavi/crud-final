/*
  Warnings:

  - You are about to drop the column `FirstName` on the `Users` table. All the data in the column will be lost.
  - Added the required column `firstName` to the `Users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Users" DROP COLUMN "FirstName",
ADD COLUMN     "firstName" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "public"."Users" (
    "id" TEXT NOT NULL,
    "firstName" TEXT,
    "lastName" TEXT,
    "mobile" TEXT NOT NULL,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Products" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "image" TEXT NOT NULL,
    "gallery" TEXT[],
    "description" TEXT,

    CONSTRAINT "Products_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_mobile_key" ON "public"."Users"("mobile");

-- CreateIndex
CREATE UNIQUE INDEX "Products_name_key" ON "public"."Products"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Products_url_key" ON "public"."Products"("url");

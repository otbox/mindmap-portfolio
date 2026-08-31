-- CreateTable
CREATE TABLE "MindMapConfig" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "rootPositionX" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "rootPositionY" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MindMapConfig_pkey" PRIMARY KEY ("id")
);

-- Insert default row
INSERT INTO "MindMapConfig" ("id", "rootPositionX", "rootPositionY", "updatedAt")
VALUES ('default', 0, 0, CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;

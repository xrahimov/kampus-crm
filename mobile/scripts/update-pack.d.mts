import type { StoredUpdate, UpdateFile } from "../../src/lib/app-updates";

export function describeFile(exportDir: string, relative: string, ext: string | null): UpdateFile;

export function packUpdate(input: {
  exportDir?: string;
  outDir: string;
  id: string;
  createdAt: string;
  message: string;
  commit: string | null;
  runtimeVersions: { ios?: string | null; android?: string | null };
  expoConfig?: unknown;
  rollBack?: boolean;
}): StoredUpdate;

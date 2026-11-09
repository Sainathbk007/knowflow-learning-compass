import { useCallback } from "react";
import { toast } from "sonner";

import { useStore, uid } from "@/lib/store";
import type { FileKind, Material } from "@/lib/types";
import { analyzeMaterial } from "@/services/agent";

export function kindFromName(name: string): FileKind | null {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "PDF";
  if (ext === "docx" || ext === "doc") return "DOCX";
  if (ext === "pptx" || ext === "ppt") return "PPTX";
  if (ext === "txt" || ext === "md") return "TXT";
  if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext)) return "Image";
  return null;
}

const MAX_KB = 50 * 1024;

/** Adds files to the library and runs the (mock) agent analysis pipeline with visible status changes. */
export function useMaterialUpload() {
  const { addMaterial, updateMaterial, runAgent, notify, profile } = useStore();

  const process = useCallback(
    async (m: Pick<Material, "id" | "name" | "subject">) => {
      await new Promise((r) => setTimeout(r, 600));
      updateMaterial(m.id, { status: "Processing" });
      const agent = runAgent(`Analyzing your materials`, "Document analysis", [
        `Reading “${m.name}”`,
        "Extracting text and structure",
        "Identifying key topics",
        "Writing a summary",
      ]);
      const result = await analyzeMaterial(m.name, m.subject);
      await agent;
      updateMaterial(m.id, { ...result, status: "Ready" });
      notify({ title: "Material ready", body: `“${m.name}” has been analyzed. ${result.topics.length} topics extracted.`, kind: "material", link: "/materials" });
      toast.success(`${m.name} is ready`);
    },
    [updateMaterial, runAgent, notify],
  );

  const upload = useCallback(
    (files: File[]) => {
      const rejected: string[] = [];
      for (const f of files) {
        const type = kindFromName(f.name);
        if (!type || f.size / 1024 > MAX_KB) {
          rejected.push(f.name);
          continue;
        }
        const m: Material = {
          id: uid(),
          name: f.name,
          type,
          sizeKb: Math.max(1, Math.round(f.size / 1024)),
          uploadedAt: new Date().toISOString(),
          status: "Uploaded",
          subject: profile.subjects[0] ?? "General",
          pages: 0,
          topics: [],
          summary: "",
          excerpts: [],
        };
        addMaterial(m);
        void process(m);
      }
      if (rejected.length) toast.error(`Unsupported or too large: ${rejected.join(", ")}`);
    },
    [addMaterial, process, profile.subjects],
  );

  const retry = useCallback(
    (m: Material) => {
      updateMaterial(m.id, { status: "Uploaded" });
      void process(m);
    },
    [updateMaterial, process],
  );

  return { upload, retry };
}

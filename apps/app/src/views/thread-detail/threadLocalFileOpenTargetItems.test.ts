import type { WorkspaceOpenTarget } from "@bb/host-daemon-contract";
import { describe, expect, it, vi } from "vitest";
import { buildLocalFileOpenTargetItems } from "./threadLocalFileOpenTargetItems";

const finderTarget: WorkspaceOpenTarget = {
  capabilities: {
    openDirectory: true,
    openFile: true,
    openFileAtLine: false,
  },
  id: "finder",
  kind: "file-manager",
  label: "Finder",
};

const editorTarget: WorkspaceOpenTarget = {
  capabilities: {
    openDirectory: true,
    openFile: true,
    openFileAtLine: true,
  },
  id: "vscode",
  kind: "editor",
  label: "Visual Studio Code",
};

describe("buildLocalFileOpenTargetItems", () => {
  it("makes only Finder visible beside the link and reuses its native-open callback", () => {
    const openPathInFileTarget = vi.fn(async () => true);
    const items = buildLocalFileOpenTargetItems({
      fileName: "report.pdf",
      lineNumber: 12,
      openPathInFileTarget,
      path: "/workspace/report.pdf",
      renderTargetIcon: (target) => `${target.label} icon`,
      targets: [finderTarget, editorTarget],
    });

    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({
      id: "open-target:finder",
      label: "Open in Finder",
      secondaryAction: {
        icon: "Finder icon",
        label: "Show report.pdf in Finder",
      },
    });
    expect(items[1]).toMatchObject({
      id: "open-target:vscode",
      label: "Open in Visual Studio Code",
    });
    expect(items[1]?.secondaryAction).toBeUndefined();

    items[0]?.onSelect();
    expect(openPathInFileTarget).toHaveBeenCalledWith({
      lineNumber: 12,
      path: "/workspace/report.pdf",
      rememberTarget: false,
      targetId: "finder",
    });
  });
});

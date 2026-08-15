import type { ReactNode } from "react";
import type { WorkspaceOpenTarget } from "@bb/host-daemon-contract";
import type { MarkdownLocalFileContextMenuAction } from "@/components/ui/markdown-link-routing";
import type { OpenPathInFileTargetArgs } from "@/hooks/useLocalOpenTargets";

interface BuildLocalFileOpenTargetItemsArgs {
  fileName: string;
  lineNumber: number | null;
  openPathInFileTarget: (args: OpenPathInFileTargetArgs) => Promise<boolean>;
  path: string;
  renderTargetIcon?: (target: WorkspaceOpenTarget) => ReactNode;
  targets: readonly WorkspaceOpenTarget[];
}

/** Build one native-app action per available file target. */
export function buildLocalFileOpenTargetItems({
  fileName,
  lineNumber,
  openPathInFileTarget,
  path,
  renderTargetIcon,
  targets,
}: BuildLocalFileOpenTargetItemsArgs): MarkdownLocalFileContextMenuAction[] {
  return targets.map((target) => ({
    id: `open-target:${target.id}`,
    label: `Open in ${target.label}`,
    onSelect: () => {
      void openPathInFileTarget({
        lineNumber,
        path,
        rememberTarget: false,
        targetId: target.id,
      });
    },
    ...(target.id === "finder"
      ? {
          secondaryAction: {
            ...(renderTargetIcon ? { icon: renderTargetIcon(target) } : {}),
            label: `Show ${fileName} in Finder`,
          },
        }
      : {}),
  }));
}

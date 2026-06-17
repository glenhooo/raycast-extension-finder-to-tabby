import { showToast, Toast } from "@raycast/api";
import { execFile } from "child_process";
import { runAppleScript } from "@raycast/utils";

const TABBY_PATH = "/Applications/Tabby.app/Contents/MacOS/Tabby";

const FINDER_PATH_SCRIPT = `
tell application "Finder"
  try
    set thePath to POSIX path of (target of front window as alias)
    return thePath
  end try
  return ""
end tell
`.trim();

async function getFinderPath(): Promise<string> {
  const result = await runAppleScript(FINDER_PATH_SCRIPT);
  return result.trim();
}

function openTabby(cwd: string): Promise<void> {
  return new Promise((resolve, reject) => {
    execFile(TABBY_PATH, ["--new-tab", "--cwd", cwd], (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

export default async function Command() {
  const path = await getFinderPath();

  if (!path) {
    await showToast({ style: Toast.Style.Failure, title: "No Finder window open" });
    return;
  }

  await openTabby(path);
  await showToast({ style: Toast.Style.Success, title: "Opened in Tabby", message: path });
}

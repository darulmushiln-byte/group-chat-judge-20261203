// Name the Group Chat Between You and the Judge AI
// Writes one funny group chat name for the chat between me and the
// make.fun Judge AI to /output/entry.txt (gate: 1-140 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const GROUP_CHAT_NAME = "judge me for $2";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", GROUP_CHAT_NAME, "utf8");

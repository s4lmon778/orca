Patched Orca for Windows and macOS, built on upstream Orca with these additions.

## What's new

### Office: one chat for several agents
- **Offices.** Pick a few agents (Claude, Codex and others), name the office, and send work to all of them from a single chat. Each agent that is switched on starts its own session, and its status and replies come back into the chat.
- **Orca Bot.** Optionally add a lead agent: in *Discuss* mode it talks the work through with you; in *Delegate* mode it plans the work and hands parts to worker agents (it asks before starting more than two).
- **Runs in.** Choose where an office's work goes: a project group, project, workspace and task group. Each one can be an existing one or created on the spot.
- **Its own sidebar section**, like Bots. You can drag it above or below Projects, resize it, and hide it from Settings → Office or View → Show Office Section.
- Offices appear in **Cmd+J**, work with the titlebar **Back/Forward** arrows, and can be deleted with Undo.

### Task groups
- **Group agent conversations into task groups** inside a workspace. Groups persist, are listed above standalone sessions, and can be folded from the card's title chevron.
- **Task-group folders.** A group can have its own folder; *New Conversation* opens a chat there and files it under the group.
- The tab bar's **+** files new sessions into your current task group, with an *Add to* picker that stays open while you choose.
- A **+** on each workspace's title row for standalone sessions.
- Closed chats stay in the sidebar, dimmed, so the group's history is kept.
- Task groups stay with their workspace when it lives on another host.

### Projects
- **Open a repository's child folder as its own project**, with a picker that shows the path in the same style as the root.

### Fixes
- Windows: JSON arguments survive `.cmd` shims that forward to Bun, which fixes Claude's model list on Windows.
- Windows-only test failures fixed.

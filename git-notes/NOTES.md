# Modules 31–32 — Git & GitHub

## 1. Core Definitions
* **Git:** Free, open-source distributed **Version Control System (VCS)** that tracks changes in code locally over time.
* **GitHub:** Cloud platform/website that hosts Git repositories online for backup, sharing, and collaboration.

## 2. Cloning & Checking Status
* `git clone <repo-url>` — downloads a remote repository from GitHub onto your local machine (already includes `.git` and remote `origin`).
* `git status` — displays the current state of files in your working directory and staging area.

### File Status Lifecycle (Diagram + Legend)

```text
  1. New file:
     [untracked] ----(git add <file>)----> [staged] ----(git commit)----> [unmodified]

  2. Already-tracked file:
     [unmodified] ----(edit file)----> [modified] ----(git add <file>)----> [staged]
           ^                                                                    |
           +-----------------------(git commit -m "msg")------------------------+

  3. Stop tracking a file:
     [unmodified] ----(git rm --cached <file>)----> [untracked]
     (or delete the file & commit to remove it from the repo)
```

* **`untracked`** — new file Git isn't tracking yet (shown in red in `git status`).
* **`unmodified`** — tracked file that matches the last commit (clean; hidden in `git status`).
* **`modified`** — tracked file edited since the last commit, not staged yet (shown in red).
* **`staged`** — marked in the **Staging Area (Index)** to be included in the next commit (shown in green).

*(Note: A simplified slide graphic draws `add the file` stopping at `unmodified`; in actual Git, `git add` puts both `untracked` and `modified` files into **`staged`** first, and `git commit` moves them to `unmodified`.)*

## 3. Basic Commands (Core Workflow)
* **`git add <file-name>`** — moves a new or modified file from the working directory to the staging area (use `git add .` to stage all changes in the current folder).
* **`git commit -m "message"`** — saves a permanent snapshot (record of change with a unique hash) of staged files into your **local** repo.
* **`git push origin main`** — uploads committed snapshots from your local branch (`main`) to the remote repo (`origin`).
  * Tip: On the first push, `git push -u origin main` links the upstream branch so later pushes can just be `git push`.

### Corrected Lifecycle Flow
```text
untracked   --(git add)-->   staged   --(git commit)-->   saved locally (unmodified)
unmodified  --(edit)----->   modified --(git add)----->   staged
saved locally --(git push)--> GitHub remote repo
```

## 4. Initializing a New Local Repo (`init`)
Use when starting a project locally instead of cloning an existing GitHub repo:

```bash
git init                        # Initialize a new local Git repo (.git folder)
git remote add origin <link>    # Connect local repo to an empty GitHub repo
git remote -v                   # Verify the configured remote URL(s)
git branch                      # Check current branch (* marks active branch)
git branch -M main              # Rename the current branch to main
git push origin main            # Push local commits to GitHub (or use -u on first push)
```

## 5. Branch Commands
Branches let you work on features or fixes in isolation without breaking `main`:

```bash
git branch                      # List local branches and highlight the active one
git branch -M main              # Rename the current branch to main
git checkout <branch-name>      # Switch to an existing branch
git checkout -b <new-branch>    # Create a new branch and switch to it
git branch -d <branch-name>     # Delete a merged branch (use -D to force-delete unmerged)
```

## 6. Pull Requests & `git pull`
* **Pull Request (PR):** A GitHub feature that lets you notify teammates about changes you've pushed to a branch and propose reviewing/merging them into another branch (commonly `main`).
* **`git pull origin main`:** Fetches/downloads new commits from the remote repo and immediately merges them into your local branch (internally `git fetch` + `git merge`).

### Local ↔ GitHub Sync Summary
```text
  Local Repo  ----(git push origin <branch>)---->  GitHub (Remote Repo)
  Local Repo  <---(git pull origin <branch>)-----  GitHub (Remote Repo)

  On GitHub:  feature branch  --[Pull Request]-->  review & merge into main
```

## 7. Merge Conflicts
* Happens when Git can't automatically combine differences between two commits—usually because the **same lines** of a file were edited differently on two branches (during `merge` or `pull`).
* Git pauses and inserts conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) inside the file.
* **How to fix:**
  1. Edit the file to keep the version you want and delete all conflict markers.
  2. Run `git add <file>` and `git commit` to finish the merge.

## 8. Fixing Mistakes (Undo Changes)

### Case 1: Staged Changes (added by mistake, not committed yet)
```bash
git reset <file-name>           # Unstage one file (keeps your edits in working dir)
git reset                       # Unstage all staged files (keeps edits)
# Modern equivalent: git restore --staged <file-name>
```

### Case 2: Undo the Most Recent Commit (1 commit)
```bash
git reset HEAD~1                # Undo last commit; keeps edits as unstaged changes
```

### Case 3: Undo Multiple Commits
```bash
git log                         # View commits newest-first with their commit hashes (press q to quit)
git reset <commit-hash>         # Move back to that commit; keep later edits unstaged (--mixed default)
git reset --hard <commit-hash>  # Move back AND discard later commits + uncommitted edits (destructive!)
```

> **Safety note:** `git reset --hard` permanently discards uncommitted local changes. For commits already pushed to a shared branch, **`git revert <commit-hash>`** is typically safer because it adds a new commit that reverses the old one instead of rewriting history.

## 9. Forking
* A **fork** is a new repository under your own GitHub account copied from another ("upstream") repository, sharing its code and visibility settings (e.g., public forks stay public).
* Common in **open-source contributions**: you fork the repo, clone *your* fork, push changes to a branch on your fork, and open a **Pull Request** back to the original upstream repo.toucht
# GitHub Collaboration & Security

## Real Identity Verification

**Commit author names are NOT secure.** Anyone can set:

```bash
git config user.name "Prateek Rathod CK"
git config user.email "fake@example.com"
```

and GitHub will accept it. Name-based validation is cosmetic only.

## Actual Security Layers (This Project)

### 1. ✅ Private Repository
- Only invited members can even see the code
- Outsiders cannot fork or access

### 2. ✅ Approved Collaborators Only
- GitHub: Settings → Collaborators
- Only added members can push/merge
- Workflow validates: `if [[ ! " $APPROVED_COLLABORATORS " =~ " ${AUTHOR} " ]]`

### 3. ✅ Branch Protection
- Require PR reviews before merge
- Prevent direct pushes to `main`
- Require status checks passing

### 4. ✅ GitHub Actions Enforcement
- Branch naming convention (enforced)
- PR description required
- Commit count warning

### 5. ✅ Audit Trail
- GitHub logs who did what, when
- Commit history shows actual GitHub account, not just name
- Can revoke access instantly

---

## Setup (For Real Users)

### 1. Add Team Members as Collaborators

**GitHub Settings → Collaborators:**
```
prateekrathod      (read/write)
rahulsharma        (read/write)
ankitpatel         (read/write)
```

Each person needs their own GitHub account. Names are just for display.

### 2. Enable Branch Protection on `main`

**GitHub Settings → Branches → main:**
- ✅ Require a pull request before merging
- ✅ Require 1 approval
- ✅ Dismiss stale PR approvals
- ✅ Require status checks to pass

### 3. Naming Convention (Loose)

**Not enforced by law, enforced by workflow:**
```bash
git checkout -b feature/user-authentication
git checkout -b bugfix/login-redirect
git checkout -b docs/api-guide
```

**OR with optional author prefix:**
```bash
git checkout -b prateekrathod-feature/auth
git checkout -b rahulsharma-bugfix/redirect
```

### 4. Commit & PR Normally

```bash
git commit -m "Add JWT authentication"
git push origin feature/user-authentication
# Create PR via GitHub UI
```

**Workflow checks:**
- ✅ Are you an approved collaborator? (YES/NO)
- ✅ Is branch name formatted correctly? (YES/NO)
- ✅ Does PR have description? (YES/NO)
- ✅ Commit count reasonable? (warning only)

---

## What GitHub Action Does (Updated)

### Validates on Every PR/Push

| Check | Status | What It Does |
|-------|--------|-------------|
| **Collaborator** | ❌ FAIL | Only approved members can contribute |
| **Branch Name** | ❌ FAIL | Must follow convention |
| **PR Description** | ❌ FAIL | Must explain changes |
| **Commit Count** | ⚠️ Warning | Suggests squashing if too many |

### Does NOT Verify (Security Theater)

| Check | Why Not |
|-------|---------|
| Commit author name | Trivially spoofed |
| Email address | Also spoofed |
| CK suffix | Purely cosmetic |

---

## If You REALLY Want Signed Commits

For maximum paranoia, require GPG signing:

```bash
git commit -S -m "Signed commit"
```

**GitHub Settings → Branches → main:**
- ✅ Require signed commits

This verifies commits are cryptographically signed by a key, not just named something.

But for most teams, collaborator approval + branch protection is enough.

---

## Access Revocation

**To remove someone instantly:**

1. GitHub → Settings → Collaborators → Remove
2. Access revoked immediately
3. Old commits still exist (immutable Git history)
4. Cannot push/merge from now on

---

## For This Project (PlacementTracker)

**Add these as collaborators:**
```
prateekrathod (owner)
rahulsharma   (developer)
ankitpatel    (developer)
```

**Branch protection rules:**
```
- Require PR review before merge
- Require CI checks passing
- Dismiss stale reviews
- Prevent force pushes
```

**Allowed branch names:**
```
feature/description
bugfix/description
hotfix/description
docs/description
refactor/description

Optional with author:
prateekrathod-feature/description
```

**That's it.** Private repo + collaborators + branch protection = 95% of security.

---

## TL;DR

| Layer | How It Works |
|-------|------------|
| **Private Repo** | Only invited members see code |
| **Collaborators** | Only approved GitHub accounts can push |
| **Branch Protection** | Cannot merge without review |
| **GitHub Actions** | Enforces naming, PR quality |
| **Audit Log** | Track who did what |

Commit author names? Just for pretty commit history. Nothing more.


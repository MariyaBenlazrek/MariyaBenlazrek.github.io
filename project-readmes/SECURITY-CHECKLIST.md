# Before making a repo public

Run through this for each repo you link from the portfolio.

- [ ] No `.env` file committed (only `.env.example` with empty values)
- [ ] No API keys, passwords, tokens, connection strings or Supabase keys in any file, including `appsettings*.json`
- [ ] Search the history too: `git log -p | grep -iE "password|secret|apikey|token"`. If something was ever committed, rotate that key, because deleting the file doesn't remove it from history
- [ ] No private course material: assignment handouts, grading rubrics, teacher-provided starter code the course says not to share
- [ ] No personal data (phone numbers, student IDs, real user data)
- [ ] No OS junk such as `.DS_Store` (add it to `.gitignore`)
- [ ] Team project? All teammates agree to the repo being public

**Already checked for you:** TheMissingPiece has no secrets committed (`.env` is git-ignored, `.env.example` is empty, and the `appsettings.json` files contain no passwords). The only cleanup is a stray `.DS_Store` at the repo root.

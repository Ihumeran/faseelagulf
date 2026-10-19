# Architecture rules
- Keep farmer grading and commercial routing in shared data modules so scanner output, standards and saved batch responses stay consistent.
- Store farmer decisions in account-scoped batch responses and read them back in the portal; do not use editable profile metadata for decisions.
- Use the shared Navbar across shopping and farmer views, resolving shopping section links across pages.
- Share account details across consumer and farmer pages, using account-scoped Cloud records so profile and history views stay consistent.
- Enforce farmer verification in shared UI permission helpers and protected database policies; client state never grants privileges.
- Notify same-origin shopping tabs of farm changes with BroadcastChannel and retain polling as a fallback so listings refresh without reloads.
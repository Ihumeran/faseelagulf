# Architecture rules
- Keep farmer grading and commercial routing in shared data modules so scanner output, standards and saved batch responses stay consistent.
- Store farmer decisions in account-scoped batch responses and read them back in the portal; do not use editable profile metadata for decisions.
- Use the shared Navbar across shopping and farmer views, resolving shopping section links across pages.
# Life — Personal Workspace (v1.6.0)

A local-first personal workspace PWA with optional Arianet BaaS cloud synchronization.

## What's new in v1.6.0

- Optional Arianet email/password authentication.
- Synchronizes the complete workspace through `public.life_workspaces.workspace_data` (JSONB).
- Keeps local storage as the primary save path and offline fallback.
- Automatically checks for cloud changes on launch, when the app returns to the foreground, when the device reconnects, and periodically while open.
- Tracks deleted records and life areas so deletions can propagate during a merge.
- Uses only the Arianet Publishable Key or Anon Key in the browser. No Service Key or Secret Key is included.
- No build step, npm install, or third-party JavaScript CDN is required.

## First-time setup on each device

1. Open Life and go to **Settings & backup → Cloud synchronization**.
2. Paste the Arianet **Publishable Key** (`baas_pub_…`) or **Anon Key** (`eyJ…`) and save it.
3. Sign in with the email and password of the Auth user created in your Arianet project.
4. Allow the first synchronization to finish.
5. Repeat the key setup and sign-in on your other device using the same Arianet user.

The Project endpoint is configured in the app as:

`https://lx89h5ykd4573km1d21w.baas.arianet.app`

The expected table is `public.life_workspaces`, with `user_id` (UUID), `workspace_data` (JSONB), and `updated_at` (timestamptz), plus the existing per-user RLS policy.

## Important security notes

- A Publishable Key or Anon Key is intended for browser/mobile use; Row Level Security and Policies protect the data.
- Never put a Service Key or Secret Key in this repository or any browser code.
- The password is sent directly to Arianet Auth over HTTPS and is not saved by Life. The resulting session is stored in this browser's local storage.
- Cloud synchronization is optional. If Arianet is unavailable, local changes remain on the device and will be retried when connectivity returns.
- Export a JSON backup before major changes or device resets.

## Deployment

This remains a static GitHub Pages application. Upload the updated repository files to the existing `main` branch. The service worker cache version is incremented to `1.6.0`, so installed PWAs will detect the new shell and show the existing update prompt.

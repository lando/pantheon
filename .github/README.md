# CI safety

Pull requests build all images for amd64 and arm64 without DockerHub login or
publishing. Pushes to `main`, the Monday 03:00 UTC schedule, and manual
`workflow_dispatch` runs on `main` publish the existing image tags.

Pantheon Tests automatically runs the credential-free local fixtures on both
Lando stable and edge. To also test shared Pantheon sites, select
**Actions → Pantheon Tests → Run workflow**, choose the reviewed ref, and enable
**run-remote-tests** (default: false). Only opt in with authorization to modify
those sites, push dev commits, and remove SSH keys. The machine token is passed
only to remote Leia steps. Each fixture's stable/edge pair retains its queue
lock and cleanup; both versions run regardless of the existing `lando-version`
input.

# CI safety

Pull requests build all 12 images for amd64 and arm64 without DockerHub login or
publishing. Only pushes to `main` publish the existing image tags.

Pantheon Tests automatically runs all six credential-free local fixtures on
both Lando stable and edge (12 jobs): `pantheon-mysql84`,
`pantheon-downstreamer-1`, `pantheon-downstreamer-2`, `pantheon-drush-uri`,
`pantheon-php-warning`, and `frontend-build`. This is not remote integration
coverage. To run all 13 fixtures on both versions, select
**Actions → Pantheon Tests → Run workflow**, choose the reviewed ref, and enable
**run-remote-tests** (default: false).
Only opt in with authorization to modify the shared Pantheon test sites, push dev
commits, and remove SSH keys. The machine token is passed only to remote Leia
steps. The existing `lando-version` input remains unchanged; the test matrix has
historically run both stable and edge regardless of that input.

<!--
SPDX-FileCopyrightText: 2026 Nextcloud cookbook contributors

SPDX-License-Identifier: AGPL-3.0-only OR AGPL-3.0-or-later
-->

## Note on incomplete changelogs and releases

Please note that the changelog in this branch is not complete.
This is due to the way, how the changelog file is managed and generated.

Any changes to the branch not yet released are not guaranteed to be part of the changelog file.
This file is auto-generated during the release process.
See also the other files in `.changelog/current` for all merged changes since the last release.

To be precise:
Releses on parallel development branches will not appear in this CHANGELOG.
Instead have a look at the correpsonding branches for an appropriate CHANGELOG.

Also note, that the releases on this repository are not the actual releases of the cookbook.
The releases are stored for technical reasins in the repository [christianlupus-nextcloud/cookbook-releases](https://github.com/christianlupus-nextcloud/cookbook-releases).
Sorry for the inconvience.


## [0.11.13](https://github.com/nextcloud/cookbook/compare/v0.11.12...v0.11.13) (2027-01-01)


### Features

* enhance import logging ([#3510](https://github.com/nextcloud/cookbook/issues/3510)) ([ace7003](https://github.com/nextcloud/cookbook/commit/ace700333cdd54a132d3c21c3b113dedf6c837ba))
* return Error objects for all error responses ([#3578](https://github.com/nextcloud/cookbook/issues/3578)) ([9ad5a4a](https://github.com/nextcloud/cookbook/commit/9ad5a4aea03f6420b24e559ffaa075318b402879))
* return structured import errors ([#3538](https://github.com/nextcloud/cookbook/issues/3538)) ([4271e7f](https://github.com/nextcloud/cookbook/commit/4271e7feeb0aa7fb899f5324cd087d6cf1962876))


### Bug Fixes

* accept HowToStep text given as array ([#3473](https://github.com/nextcloud/cookbook/issues/3473)) ([1fa2a7b](https://github.com/nextcloud/cookbook/commit/1fa2a7b1aa40ba17bf2f269edfff124a80278881))
* add Psalm stubs and handle unreadable thumbnail images ([#3462](https://github.com/nextcloud/cookbook/issues/3462)) ([1595d4b](https://github.com/nextcloud/cookbook/commit/1595d4b33852e550eed213bd31564836dc4c1eb0))
* bust browser cache of recipe image after edit ([#3472](https://github.com/nextcloud/cookbook/issues/3472)) ([edafb11](https://github.com/nextcloud/cookbook/commit/edafb11fd008300c85ac711d8114a392e4f0ef7f))
* convert or skip recipe images that cannot be read ([#3474](https://github.com/nextcloud/cookbook/issues/3474)) ([fcfff25](https://github.com/nextcloud/cookbook/commit/fcfff25216f268acf49f056588ece8c0aaf9f96f))
* extract time and description from microdata parser ([#3501](https://github.com/nextcloud/cookbook/issues/3501)) ([c85700c](https://github.com/nextcloud/cookbook/commit/c85700c277c00f8f19a7f3ca56687042766ebf91))
* guard recipe edits against URL param changes ([#3509](https://github.com/nextcloud/cookbook/issues/3509)) ([e798281](https://github.com/nextcloud/cookbook/commit/e798281a4b362d6a2396619add2214484ae524af))
* **l10n:** make usage of some terms more consistent to simplify translator work and get better user experience ([#3698](https://github.com/nextcloud/cookbook/issues/3698)) ([7ab7170](https://github.com/nextcloud/cookbook/commit/7ab7170678176490ecdb8a5bcd180fa5aea18eab))
* **l10n:** show "Uncategorized" instead of "None" in the title bar ([#3697](https://github.com/nextcloud/cookbook/issues/3697)) ([cb33c82](https://github.com/nextcloud/cookbook/commit/cb33c82a24b96016c5aba833c7cf8cd136e27eaf))
* **l10n:** Update translations from Transifex ([6371b40](https://github.com/nextcloud/cookbook/commit/6371b40c5a8fe51cf25f30b7faa136922426797f))
* **l10n:** Update translations from Transifex ([8fd9581](https://github.com/nextcloud/cookbook/commit/8fd9581e3398d161b4f1eb0299f50aa49429bea0))
* **l10n:** Update translations from Transifex ([5103974](https://github.com/nextcloud/cookbook/commit/510397426f4a62b31411760b41eebea2e8537e95))
* **l10n:** Update translations from Transifex ([e3bb8b0](https://github.com/nextcloud/cookbook/commit/e3bb8b0fd1b01344f1ec26813aa8f8cf89d5d16a))
* **l10n:** Update translations from Transifex ([c881af6](https://github.com/nextcloud/cookbook/commit/c881af66f21b416336d13996b15d151d415459b8))
* **l10n:** Update translations from Transifex ([1222974](https://github.com/nextcloud/cookbook/commit/1222974e9cbdf33333f54038a39e7e0174b4dae1))
* **l10n:** Update translations from Transifex ([a5de360](https://github.com/nextcloud/cookbook/commit/a5de36089b6a6acac92bb5bf0fab5917bd1829da))
* **l10n:** Update translations from Transifex ([4304ea5](https://github.com/nextcloud/cookbook/commit/4304ea550c58e5388bda499b3e3f21c0016942f3))
* **l10n:** Update translations from Transifex ([e07e658](https://github.com/nextcloud/cookbook/commit/e07e6584d74016d6cf8e494c740071432fb863f8))
* **l10n:** Update translations from Transifex ([0d32c1f](https://github.com/nextcloud/cookbook/commit/0d32c1fac03ee31a9fd6f808a0503ac81aac254d))
* **l10n:** Update translations from Transifex ([8393f8e](https://github.com/nextcloud/cookbook/commit/8393f8e6d45430dfe295e5c41b61c71077d09ad1))
* **l10n:** Update translations from Transifex ([e60c5c1](https://github.com/nextcloud/cookbook/commit/e60c5c1803f05578babb60f76a1a52772553c9c1))
* **l10n:** Update translations from Transifex ([ea3fc37](https://github.com/nextcloud/cookbook/commit/ea3fc37633dc381f51f54f38085305ae5b461c16))
* **l10n:** Update translations from Transifex ([a1273c9](https://github.com/nextcloud/cookbook/commit/a1273c932ab43d8754dbfe1e29ae2f12117ec92c))
* **l10n:** Update translations from Transifex ([3bfc8af](https://github.com/nextcloud/cookbook/commit/3bfc8afd986cff25da1f5dc7fae1dc68c4c04841))
* **l10n:** Update translations from Transifex ([a2e9495](https://github.com/nextcloud/cookbook/commit/a2e9495debb6bd0b0999b746952c988852f7c4a6))
* **l10n:** Update translations from Transifex ([54d4cc9](https://github.com/nextcloud/cookbook/commit/54d4cc96c131d8932522cc1f638084003accfc80))
* **l10n:** Update translations from Transifex ([6c03db8](https://github.com/nextcloud/cookbook/commit/6c03db8f9c28108921a034646dde2f68d1b3af16))
* **l10n:** Update translations from Transifex ([ea82d4f](https://github.com/nextcloud/cookbook/commit/ea82d4f59e68b593a8ec64efa2100468703d016e))
* **l10n:** Update translations from Transifex ([64d8c2e](https://github.com/nextcloud/cookbook/commit/64d8c2e781b5f92f3c6fd5f21ddd739d558a9148))
* **l10n:** Update translations from Transifex ([72cde52](https://github.com/nextcloud/cookbook/commit/72cde52e38d64922724729581e364a2986b33144))
* **l10n:** Update translations from Transifex ([e06ed41](https://github.com/nextcloud/cookbook/commit/e06ed4152648881151064294b95ef4d268ef729d))
* **l10n:** Update translations from Transifex ([8aa4b22](https://github.com/nextcloud/cookbook/commit/8aa4b22ac2b54e42c8bf0912af209a7fe43fd0e8))
* **l10n:** Update translations from Transifex ([14b0f96](https://github.com/nextcloud/cookbook/commit/14b0f965be1c89a49865e6cd984f7489cac10aca))
* **l10n:** Update translations from Transifex ([19e4a46](https://github.com/nextcloud/cookbook/commit/19e4a467d2913340e8063791a723ef29729e2a28))
* **l10n:** Update translations from Transifex ([c6a8e06](https://github.com/nextcloud/cookbook/commit/c6a8e066fedd371a9077172d4433d5e8e7a5b5af))
* **l10n:** Update translations from Transifex ([9a7c0a5](https://github.com/nextcloud/cookbook/commit/9a7c0a5e12af8750e4dfca9d015a8d9b245169fd))
* **l10n:** Update translations from Transifex ([c0e9bde](https://github.com/nextcloud/cookbook/commit/c0e9bde9703c8eae3001f7aae6dfba2f7934054f))
* **l10n:** Update translations from Transifex ([7d160c3](https://github.com/nextcloud/cookbook/commit/7d160c32830d0edd2d7f3fcff827c626d619ef4d))
* **l10n:** Update translations from Transifex ([791ecb6](https://github.com/nextcloud/cookbook/commit/791ecb697664a4c5f3bb7fe201b4b056444452ec))
* **l10n:** Update translations from Transifex ([7d22a8e](https://github.com/nextcloud/cookbook/commit/7d22a8e6f04390c4d089ad0e2f1fac37402deaca))
* **l10n:** Update translations from Transifex ([e291863](https://github.com/nextcloud/cookbook/commit/e2918630ffc88a0e13b323e836b2d61cf44febd9))
* **l10n:** Update translations from Transifex ([c38ebcc](https://github.com/nextcloud/cookbook/commit/c38ebcc86b6d17ea9718b17b1231d120fa6c09a0))
* **l10n:** Update translations from Transifex ([7a6fd06](https://github.com/nextcloud/cookbook/commit/7a6fd067ce50b9320c823619b530ebf0861972b1))
* **l10n:** Update translations from Transifex ([eb6e7d7](https://github.com/nextcloud/cookbook/commit/eb6e7d713cc3d18bdac137d426a98d44e41b9fd5))
* **l10n:** Update translations from Transifex ([22e089f](https://github.com/nextcloud/cookbook/commit/22e089fb7558a588cfd214665551b58a58838c17))
* **l10n:** Update translations from Transifex ([8494aa1](https://github.com/nextcloud/cookbook/commit/8494aa1b883f7f702c0856423257794444f294ff))
* **l10n:** Update translations from Transifex ([8c81e2e](https://github.com/nextcloud/cookbook/commit/8c81e2e2a7ea891ece43cc220000fc2c5ab4c5f4))
* **l10n:** Update translations from Transifex ([d53ae0b](https://github.com/nextcloud/cookbook/commit/d53ae0be39e194da63987935ffe75aa8477deb85))
* **l10n:** Update translations from Transifex ([1d27f5b](https://github.com/nextcloud/cookbook/commit/1d27f5b73b3ebd3a833cf17cb14e5ae681306ffb))
* **l10n:** Update translations from Transifex ([b7a56b3](https://github.com/nextcloud/cookbook/commit/b7a56b302f6ecbc072a14f289616c20a24d7263f))
* **l10n:** Update translations from Transifex ([4333083](https://github.com/nextcloud/cookbook/commit/4333083e98460c882c3b0419dfa3b1afeee88ee9))
* **l10n:** Update translations from Transifex ([9b65a4f](https://github.com/nextcloud/cookbook/commit/9b65a4fc97d273676522ed885de367b021edbec5))
* list entry paste, recipe link and Enter key handling ([#3457](https://github.com/nextcloud/cookbook/issues/3457)) ([56213cf](https://github.com/nextcloud/cookbook/commit/56213cfc87c891f57cf255bad06154ef562e4539))
* log import URL once (redacted), drop exception args during import ([#3606](https://github.com/nextcloud/cookbook/issues/3606)) ([4089a02](https://github.com/nextcloud/cookbook/commit/4089a0266099fac1457e0fbcff4f72fa3fe0f916))
* normalize URLs with spaces and whitespace before validation ([#3500](https://github.com/nextcloud/cookbook/issues/3500)) ([bce2523](https://github.com/nextcloud/cookbook/commit/bce2523597837bfb47eef4db69f4e733d020bd14))
* resolve image reference in JSON-LD graph ([#3448](https://github.com/nextcloud/cookbook/issues/3448)) ([532ee82](https://github.com/nextcloud/cookbook/commit/532ee82250177797189f461e60d7ca67306dc929))
* **settings:** bind settings dialog open state with v-model for Vue 3 ([#3577](https://github.com/nextcloud/cookbook/issues/3577)) ([2471656](https://github.com/nextcloud/cookbook/commit/2471656a1bec540666ddc8715f535844d0b5c732))
* **test:** use node environment for api-interface test ([#3507](https://github.com/nextcloud/cookbook/issues/3507)) ([5369681](https://github.com/nextcloud/cookbook/commit/5369681d240d0231ae0cc22ed0e6d7307e8c608c))
* unicode fraction and whole-amount display in ingredient scaling ([#3456](https://github.com/nextcloud/cookbook/issues/3456)) ([cc7dafa](https://github.com/nextcloud/cookbook/commit/cc7dafa82c87ed8ae2a95bac2cd5ef956a98b794))
* use default nextcloud axios client to follow CSRF token rotation ([#3455](https://github.com/nextcloud/cookbook/issues/3455)) ([d240033](https://github.com/nextcloud/cookbook/commit/d240033c70d427c7d4d5e43eee6b49702802da47))
* use route watcher for recipe reload ([#3484](https://github.com/nextcloud/cookbook/issues/3484)) ([#3495](https://github.com/nextcloud/cookbook/issues/3495)) ([06f3b56](https://github.com/nextcloud/cookbook/commit/06f3b567f97233153f7e42a488e62d26ac7b0efc))

## [0.11.12](https://github.com/nextcloud/cookbook/compare/v0.11.11...v0.11.12) (2026-10-13)


### Bug Fixes

* correctly handle permissions of folders per user ([#3437](https://github.com/nextcloud/cookbook/issues/3437)) ([19e700a](https://github.com/nextcloud/cookbook/commit/19e700a321efcca0e8d2c64aaa0b8e12cf974922))
* **l10n:** Update translations from Transifex ([0682837](https://github.com/nextcloud/cookbook/commit/0682837a085634a0dcdf6bea0ae5574a689cb74d))
* **l10n:** Update translations from Transifex ([ca1de27](https://github.com/nextcloud/cookbook/commit/ca1de27fc3dc511f6365518cd6ad44d32ef1d9c2))
* **l10n:** Update translations from Transifex ([911fb8b](https://github.com/nextcloud/cookbook/commit/911fb8b9f66193ad137f06239b4a338c2623fb55))
* **l10n:** Update translations from Transifex ([7dacb09](https://github.com/nextcloud/cookbook/commit/7dacb0955d9330c6d3193edc882795d9354091f9))

## [0.11.11](https://github.com/nextcloud/cookbook/compare/v0.11.10...v0.11.11) (2026-10-05)


### Features

* automate releases with release-please ([#3406](https://github.com/nextcloud/cookbook/issues/3406)) ([5b486d1](https://github.com/nextcloud/cookbook/commit/5b486d1acc460227336f63fe9fcbbd645680505c))


### Bug Fixes

* category and tag navigation should load the currently selected route ([#3381](https://github.com/nextcloud/cookbook/issues/3381)) ([710eba6](https://github.com/nextcloud/cookbook/commit/710eba66358a9b88fb040050589d43bde3136633))
* ignore currently unparsable images in graph mode ([#3384](https://github.com/nextcloud/cookbook/issues/3384)) ([919adf6](https://github.com/nextcloud/cookbook/commit/919adf61a3f71b0b52339bef997a8921d036c1a5))
* **l10n:** Update translations from Transifex ([b7ce336](https://github.com/nextcloud/cookbook/commit/b7ce33665138c10b5b314f400e8463fb1b51a79d))
* **l10n:** Update translations from Transifex ([b03a433](https://github.com/nextcloud/cookbook/commit/b03a4339727ba2ba077ebbee8ddf9f8fcc195e80))
* **l10n:** Update translations from Transifex ([37763ab](https://github.com/nextcloud/cookbook/commit/37763ab7c4b6a2874fb529e678d744a72b4e1451))
* **l10n:** Update translations from Transifex ([e09de7d](https://github.com/nextcloud/cookbook/commit/e09de7d0bf311620d333e8665f70a8dbc2138a2e))
* **l10n:** Update translations from Transifex ([374227b](https://github.com/nextcloud/cookbook/commit/374227b5ad7184357b8d03382e50784869cc6298))
* **l10n:** Update translations from Transifex ([9862550](https://github.com/nextcloud/cookbook/commit/9862550e56c197d52560da7cee9d32c326a2ea1a))
* **l10n:** Update translations from Transifex ([b628bcb](https://github.com/nextcloud/cookbook/commit/b628bcbb8b9ef52205e368209613a4098fa7399c))
* **l10n:** Update translations from Transifex ([9a1f53d](https://github.com/nextcloud/cookbook/commit/9a1f53d727dfa49a0f98af6a8f5bd39ce82325ba))
* **l10n:** Update translations from Transifex ([447559d](https://github.com/nextcloud/cookbook/commit/447559dbed32472868ae16dc773bda611835e7a7))
* **l10n:** Update translations from Transifex ([b32c917](https://github.com/nextcloud/cookbook/commit/b32c91743ea14a79b93a7e76cfa4c051f9175359))
* **l10n:** Update translations from Transifex ([c5b2158](https://github.com/nextcloud/cookbook/commit/c5b2158ebe2c1191e7763a1e72ba835dc87a81a5))
* **l10n:** Update translations from Transifex ([bc2dd79](https://github.com/nextcloud/cookbook/commit/bc2dd79bd9087cdb58ec3e3ba795f9c81352e959))
* **l10n:** Update translations from Transifex ([aed477b](https://github.com/nextcloud/cookbook/commit/aed477bfa83520725e4f622cbb08b68c3c5ee796))
* make mobile filtering of recipes working again ([#3379](https://github.com/nextcloud/cookbook/issues/3379)) ([0277775](https://github.com/nextcloud/cookbook/commit/027777540544714970860c167b805a7b22e31faf))
* **RecipeView:** Reacquire the wake lock when the tab becomes visible again ([#3394](https://github.com/nextcloud/cookbook/issues/3394)) ([182d2bd](https://github.com/nextcloud/cookbook/commit/182d2bdad540ce5d03a055a43dbc767ee11e69cb))
* remove regression introduced in series of commits ([#3380](https://github.com/nextcloud/cookbook/issues/3380)) ([b14cdab](https://github.com/nextcloud/cookbook/commit/b14cdab8ec3a15081bc73524effe194270b90105))


### Performance Improvements

* allow for paginated global search to reduce burden on frontend ([#3402](https://github.com/nextcloud/cookbook/issues/3402)) ([4ce370e](https://github.com/nextcloud/cookbook/commit/4ce370e4f9373e3a4f5818f6f7cd4516b66c3bd3))
* replace O(N^2) recipe filter check with a Set lookup ([cc8a57f](https://github.com/nextcloud/cookbook/commit/cc8a57f181616c524e2d9a4d4a798b20cd8fdf08))
* stop wrapping every recipe in a reactive Proxy on the list views ([83b329d](https://github.com/nextcloud/cookbook/commit/83b329d255af77882c3a9421512a331e1a520a78))
* use individual Nextcloud Vue imports ([#3377](https://github.com/nextcloud/cookbook/issues/3377)) ([0bb252f](https://github.com/nextcloud/cookbook/commit/0bb252f00c31963406b3c54c8a25b0d92ffc980f))

## 0.11.10 - 2026-08-26

### Changed

- Shorten the link symbol used when recipes reference other recipes
  [#3312](https://github.com/nextcloud/cookbook/pull/3312) @xhon-pelushi

### Fixed

- Prevent regression from #3305 to not show license information on web frontend
  [#3323](https://github.com/nextcloud/cookbook/pull/3323) @christianlupus

### Documentation

- Add AvoCook as client in the docs
  [#3248](https://github.com/nextcloud/cookbook/pull/3248) @Logarex

### Maintenance

- Migrate to Vue 3 for Frontend development
  [#3124](https://github.com/nextcloud/cookbook/pull/3124) @christianlupus
- Fix typos in documentation and comments
  [#3285](https://github.com/nextcloud/cookbook/pull/3285) @jannikbx
- Update dependencies and enhance dev experience to show size of generated assets
  [#3294](https://github.com/nextcloud/cookbook/pull/3294) @christianlupus
- Extend the workflows on PRs
  [#3295](https://github.com/nextcloud/cookbook/pull/3295) @christianlupus
- Fix application deployment automation
  [#3295](https://github.com/nextcloud/cookbook/pull/3295) @christianlupus
- Add file needed to work with agentic AI on codebase
  [#3295](https://github.com/nextcloud/cookbook/pull/3295) @christianlupus
- Make source code compatible with REUSE rules
  [#3305](https://github.com/nextcloud/cookbook/pull/3305) @christianlupus
- Prevent issues in cron-based workflows
  [#3317](https://github.com/nextcloud/cookbook/pull/3317) @christianlupus
- Mark app as compatible with NC35
  [#3324](https://github.com/nextcloud/cookbook/pull/3324) @christianlupus


## 0.11.9 - 2026-07-18

### Fixed

- Prevent local access on network when downloading images
  [#3254](https://github.com/nextcloud/cookbook/pull/3254) @MiMoHo


## 0.11.8 - 2026-07-07

### Fixed

- Regression introduced in #3114 (migration to pinia) that prevents changing the recipe location
  [#3242](https://github.com/nextcloud/cookbook/pull/3242) @christianlupus
- Restrict network access on server to prevent accidential access on localhost
  [#3244](https://github.com/nextcloud/cookbook/pull/3244) @christianlupus

### Maintenance

- Update link to 3rd party client from jojo0r
  [#3232](https://github.com/nextcloud/cookbook/pull/3232) @bkmgit
- Move to current coding standards in the backend
  [#3171](https://github.com/nextcloud/cookbook/pull/3171) @dependabot
- Upgrade frontend code to be compatible with current prettier formatter
  [#3238](https://github.com/nextcloud/cookbook/pull/3238) @dependabot


## 0.11.7 - 2026-06-01

### Changed

- Migrate to outline icons to align with the new design styles
  [#2843](https://github.com/nextcloud/cookbook/pull/2843) @AndyScherzinger

### Fixed

- UI does now allow to select only one category ([#2550)[https://github.com/nextcloud/cookbook/issues/2550])
  [#3080](https://github.com/nextcloud/cookbook/pull/3080) @christianlupus

### Maintenance

- Udpate testing library to make it compatible with current versions of NC
  [#3062](https://github.com/nextcloud/cookbook/pull/3062) @dependabot
- Add new client for Ubuntu Touch app
  [#3039](https://github.com/nextcloud/cookbook/pull/3039) @joj0r
- Update OCP dependency to satisfy NC 33 compatible API
  [#3011](https://github.com/nextcloud/cookbook/pull/3011) @dependabot
- Allow dependabot to push major dependency updates without manual adding of changelog entries are not needed
  [#3071](https://github.com/nextcloud/cookbook/pull/3071) @christianlupus
- Migration of frontend build system from webpack to Vite
  [#2507](https://github.com/nextcloud/cookbook/pull/2507) @christianlupus
- Clean up old webpack builder
  [#3075](https://github.com/nextcloud/cookbook/pull/3075) @christianlupus
- Migrate to flat config file for eslint
  [#3075](https://github.com/nextcloud/cookbook/pull/3075) @christianlupus
- Update some dependencies of the frontend
  [#3088](https://github.com/nextcloud/cookbook/pull/3088) @christianlupus
- Use more modern Pinia global state management in frontend in favor of old Vuex
  [#3114](https://github.com/nextcloud/cookbook/pull/3114) @christianlupus
- Update README and add AvoCook as possible client
  [#3148](https://github.com/nextcloud/cookbook/pull/3148) @Logarex
- Mark app as compatible with NC 34
  [#3182](https://github.com/nextcloud/cookbook/pull/3182) @christianlupus


## 0.11.6 - 2026-02-13

### Maintenance

- Update github action cache
  [#2949](https://github.com/nextcloud/cookbook/pull/2949) @dependabot
- Update GitHub actions checkout script
  [#2924](https://github.com/nextcloud/cookbook/pull/2924) @dependabot
- Update GitHub action download-artifact
  [#2948](https://github.com/nextcloud/cookbook/pull/2948) @dependabot
- Update GitHub action upload-artifact
  [#2947](https://github.com/nextcloud/cookbook/pull/2947) @dependabot
- Upadte NPM and node versions for dependencies
  [#2902](https://github.com/nextcloud/cookbook/pull/2902) @nextcloud-command
- Update README to reflect current state of 3rd party apps
  [#2963](https://github.com/nextcloud/cookbook/pull/2963) @christianlupus
- Pin GitHub actions to enhance security protection against dependency attacks
  [#2988](https://github.com/nextcloud/cookbook/pull/2988) @christianlupus
- Fix the unit tests to run in all current NC versions and the master branch.
  [#2991](https://github.com/nextcloud/cookbook/pull/2991) @christianlupus
- Update stylelint dependency to have well-formatted sourcodes
  [#2970](https://github.com/nextcloud/cookbook/pull/2970) @dependabot
- Update PHP classes of server interfaces to NC32 at least
  [#2980](https://github.com/nextcloud/cookbook/pull/2980) @dependabot
- Mark as compatible with NC33
  [#2997](https://github.com/nextcloud/cookbook/pull/2997) @christianlupus
- Fix deployment scripts
  [#2999](https://github.com/nextcloud/cookbook/pull/2999) @christianlupus


## 0.11.5 - 2025-10-30

### Fixed

- Add a warning when accessing local servers
  [#2898](https://github.com/nextcloud/cookbook/pull/2898) @christianlupus

### Deprecated

- API endpoint /api/version in classical controller to query for API version
  [#2895](https://github.com/nextcloud/cookbook/pull/2895) @christianlupus

### Maintenance

- Port away from deprecated execute method
  [#2882](https://github.com/nextcloud/cookbook/pull/2882) @CarlSchwan
- Added API version in public capability of nextcloud
  [#2895](https://github.com/nextcloud/cookbook/pull/2895) @christianlupus


## 0.11.4 - 2025-10-01

### Added

- Keep the display on while viewing a recipe
  [#2828](https://github.com/nextcloud/cookbook/pull/2828) @provokateurin

### Fixed

- Parse Microdata correctly using itemscope properties
  [#2711](https://github.com/nextcloud/cookbook/pull/2711) @krzys-h
- Prevent redundant stored data in recipes leading to increasing recipe sizes
  [#2863](https://github.com/nextcloud/cookbook/pull/2863) @christianlupus
- Added error reporting in case of import errors
  [#2865](https://github.com/nextcloud/cookbook/pull/2865) @christianlupus
- Unclear reference to logging in case of failed save fixed
  [#2866](https://github.com/nextcloud/cookbook/pull/2866) @christianlupus

### Documentation

- Add short introduction to get `getld` in developer documentation
  [#2868](https://github.com/nextcloud/cookbook/pull/2868) @christianlupus

### Maintenance

- Update eslint import resolver typescript dependency
  [#2712](https://github.com/nextcloud/cookbook/pull/2712) @dependabot
- Fix tests of migrations on MariaDB to work on CI pipeline
  [#2838](https://github.com/nextcloud/cookbook/pull/2838) @christianlupus
- Update all NPM packages to latest version installable
  [#2839](https://github.com/nextcloud/cookbook/pull/2839) @christianlupus
- Update NPM and Node version for building
  [#2831](https://github.com/nextcloud/cookbook/pull/2831) @nextcloud-command
- Migrate the annotations to attributes
  [#2840](https://github.com/nextcloud/cookbook/pull/2840) @christianlupus
- Fix CI pipeline (make migration tests run again)
  [#2860](https://github.com/nextcloud/cookbook/pull/2860) @christianlupus
- Remove some deprecations in the CI pipeline
  [#2860](https://github.com/nextcloud/cookbook/pull/2860) @christianlupus
- Update CI logging related to tesing
  [#2860](https://github.com/nextcloud/cookbook/pull/2860) @christianlupus
- Remove deprecated @covers annotations on protected and private methods
  [#2860](https://github.com/nextcloud/cookbook/pull/2860) @christianlupus
- Fix log parser
  [#2860](https://github.com/nextcloud/cookbook/pull/2860) @christianlupus
- Update Typescript
  [#2846](https://github.com/nextcloud/cookbook/pull/2846) @dependabot
- Udpate the composer dependencies
  [#2864](https://github.com/nextcloud/cookbook/pull/2864) @christianlupus


## 0.11.3 - 2025-03-07

### Fixed

- Do not access unknown ID of recipe while importing
  [#2500](https://github.com/nextcloud/cookbook/pull/2500) @christianlupus
- Usage of firefox user agent to import foreign recipes
  [#2515](https://github.com/nextcloud/cookbook/pull/2515) @christianlupus
- Added primary keys to all tables
  [#2535](https://github.com/nextcloud/cookbook/pull/2535) @timdreier
- Typescript error during building of app frontend
  [#2682](https://github.com/nextcloud/cookbook/pull/2682) @christianlupus
- Default to full image size if no size is explicitly requestes (as specified in API spec)
  [#2661](https://github.com/nextcloud/cookbook/pull/2661) @saywebsolutions

### Documentation

- Fix link to client in the GitHub pages documentation
  [#2547](https://github.com/nextcloud/cookbook/pull/2547) @shagn

### Maintenance

- Drop old main-0.10.x branch from Dependabot
  [#2513](https://github.com/nextcloud/cookbook/pull/2513) @christianlupus
- Update PHP lint version used
  [#2512](https://github.com/nextcloud/cookbook/pull/2512) @christianlupus
- Make app compatible with NC 31
  [#2511](https://github.com/nextcloud/cookbook/pull/2511) @christianlupus
- Update the code style for PHP classes
  [#2510](https://github.com/nextcloud/cookbook/pull/2510) @dependabot
- Make the automated test compatible with MacOS
  [#2540](https://github.com/nextcloud/cookbook/pull/2540) @timdreier
- Update webrick for GitHub page building
  [#2607](https://github.com/nextcloud/cookbook/pull/2607) @dependabot
- Update eslint config for prettier
  [#2673](https://github.com/nextcloud/cookbook/pull/2673) @dependabot
- Update Stylelint peer configs
  [#2670](https://github.com/nextcloud/cookbook/pull/2670) @dependabot
- Update typescript
  [#2672](https://github.com/nextcloud/cookbook/pull/2672) @dependabot
- Update webpack build dependencies
  [#2597](https://github.com/nextcloud/cookbook/pull/2597) @dependabot
- Clean PHP code by removing code smells and redundant code
  [#2628](https://github.com/nextcloud/cookbook/pull/2628) @provokateurin
- Clean up the code base and use current NC and PHP versions
  [#2681](https://github.com/nextcloud/cookbook/pull/2681) @christianlupus
- Bump compatible NC server version
  [#2674](https://github.com/nextcloud/cookbook/pull/2674) @christianlupus
- Bump @nextcloud/dialogs NPM dependency
  [#2642](https://github.com/nextcloud/cookbook/pull/2642) @dependabot


## 0.11.2 - 2024-09-13

### Fixed

- Prevent failure of changlog builder when parsing dependabot PRs without explicit changelog stub
  [#2461](https://github.com/nextcloud/cookbook/pull/2461) @christianlupus
- Prevent duplicated keywords and categories that differ only in case
  [#2470](https://github.com/nextcloud/cookbook/pull/2470) nathanielhourt
- Fraction calculation keeps fractions if possible
  [#2421](https://github.com/nextcloud/cookbook/pull/2421) @Weissnix4711

### Documentation

- Fix link to parser method in FAQ
  [#2396](https://github.com/nextcloud/cookbook/pull/2396) @nathanielhourt

### Maintenance

- Allow automatic updates in the changlog helper dependencies by dependabot
  [#2465](https://github.com/nextcloud/cookbook/pull/2465) @christianlupus
- Update code styling of PHP files in accordance to Nextcloud preference
  [#2468](https://github.com/nextcloud/cookbook/pull/2468) @dependabot
- Mark the app as compatible with NC 30
  [#2493](https://github.com/nextcloud/cookbook/pull/2493) @christianlupus
- Update Typescript transpiler
  [#2489](https://github.com/nextcloud/cookbook/pull/2489) @dependabot

### Dependencies

- Update webpack-merge to major version 6
  [#2404](https://github.com/nextcloud/cookbook/pull/2404) @dependabot


## 0.11.1 - 2024-06-26

### Added

- Toast with success/error message after trying to copy ingredients
  [#2040](https://github.com/nextcloud/cookbook/pull/2040) @dependabot
- Seconds can now be specified for recipe times
  [#2014](https://github.com/nextcloud/cookbook/pull/2014) @seyfeb
- New filter UI in recipe lists
  [#2037](https://github.com/nextcloud/cookbook/pull/2037) @seyfeb

### Fixed

- Prevent yield calculation for ## as ingredient headline
  [#1998](https://github.com/nextcloud/cookbook/pull/1998) @j0hannesr0th
- Add missing translatable string for recipe-creation button in empty list view
  [#2015](https://github.com/nextcloud/cookbook/pull/2015) @seyfeb
- Improved styling of times in recipe view
  [#2014](https://github.com/nextcloud/cookbook/pull/2014) @seyfeb
- Prevent recalculation algorithm if no yield is given
  [#2003](https://github.com/nextcloud/cookbook/pull/2003) @j0hannesr0th
- Fix yield not set calculation error
  [#2099](https://github.com/nextcloud/cookbook/pull/2099) @j0hannesr0th
- Output correct stubs for tags, search and categories in the API
  [#2270](https://github.com/nextcloud/cookbook/pull/2270) @christianlupus
- Fix warning in browser console
  [#2281](https://github.com/nextcloud/cookbook/pull/2281) @christianlupus
- Fix warning in browser console for edits
  [#2287](https://github.com/nextcloud/cookbook/pull/2287) @christianlupus
- Prevent redownloading of images already present
  [#2319](https://github.com/nextcloud/cookbook/pull/2319) @christianlupus
- Fix JS errors in browser console while creating new recipes
  [#2320](https://github.com/nextcloud/cookbook/pull/2320) @christianlupus
- The date types for recipe stubs should be in ISO compatible format according to API specs
  [#2322](https://github.com/nextcloud/cookbook/pull/2322) @christianlupus
- The name of a recipe is automatically truncated to fit in the database column
  [#2324](https://github.com/nextcloud/cookbook/pull/2324) @christianlupus
- Bug in CI scripts related to automerge dependabot PRs
  [#2325](https://github.com/nextcloud/cookbook/pull/2325) dependabot @christianlupus
- Added more verbose error logs in NC logs in case of problems during parsing
  [#2330](https://github.com/nextcloud/cookbook/pull/2330) @christianlupus
- Allow slashes in recipe names
  [#2329](https://github.com/nextcloud/cookbook/pull/2329) @christianlupus
- Use server time zone for presentation of recipe information
  [#2333](https://github.com/nextcloud/cookbook/pull/2333) @christianlupus
- Prevent dot at end of file/folder name when abbreviating
  [#2343](https://github.com/nextcloud/cookbook/pull/2343) @christianlupus
- Fix CSS grid layout causing whitespace issues
  [#2236](https://github.com/nextcloud/cookbook/pull/2236) @philiprenich
- Allow for `&quot;` in JSON imports (only temporary fix)
  [#2345](https://github.com/nextcloud/cookbook/pull/2345) @christianlupus
- Fix abbreviation of long file names even with UTF chars
  [#2346](https://github.com/nextcloud/cookbook/pull/2346) @christianlupus
- Enable parsing of websites based on the Recipe Maker plugin in wordpress
  [#2385](https://github.com/nextcloud/cookbook/pull/2385) @nathanielhourt

### Documentation

- Improve  structure of `README.md`
  [#1989](https://github.com/nextcloud/cookbook/pull/1989) @seyfeb
- Fix wrong type definition in OpenAPI specs
  [#2232](https://github.com/nextcloud/cookbook/pull/2232) @Leptopoda
- Removed no longer existing app Nook
  [#2225](https://github.com/nextcloud/cookbook/pull/2225) @shagn

### Maintenance

- Add Typescript support
  [#2059](https://github.com/nextcloud/cookbook/pull/2059) @seyfeb
- Update coding standards
  [#2122](https://github.com/nextcloud/cookbook/pull/2122) @dependabot
- Import NC core components correctly
  [#2250](https://github.com/nextcloud/cookbook/pull/2250) @christianlupus
- Update typescript
  [#2281](https://github.com/nextcloud/cookbook/pull/2281) @christianlupus
- Update nextcloud router
  [#2279](https://github.com/nextcloud/cookbook/pull/2279) @dependabot
- Update NPM and Node version
  [#2142](https://github.com/nextcloud/cookbook/pull/2142) @christianlupus
- Update eslint config for typescript
  [#2141](https://github.com/nextcloud/cookbook/pull/2141) @dependabot
- Update vue plugin for eslint with typescript
  [#2188](https://github.com/nextcloud/cookbook/pull/2188) @dependabot
- Update changlog process to allow for backports
  [#2291](https://github.com/nextcloud/cookbook/pull/2291) @christianlupus
- Remove deprecated PHP style from test code
  [#2321](https://github.com/nextcloud/cookbook/pull/2321) @christianlupus
- Use cURL for import of recipe images as well
  [#2323](https://github.com/nextcloud/cookbook/pull/2323) @christianlupus
- Update @typescript-eslint/parser
  [#2325](https://github.com/nextcloud/cookbook/pull/2325) dependabot @christianlupus
- Update the typescript transcompiler
  [#2383](https://github.com/nextcloud/cookbook/pull/2383) @dependabot
- Update ws dependency as it triggered a security alert
  _No risk for users as only used in development mode._
  [#2391](https://github.com/nextcloud/cookbook/pull/2391) @christianlupus


## 0.11.0 - 2023-12-14

### Fixed
- Make app compatible with PHP 7.4
  [#1931](https://github.com/nextcloud/cookbook/pull/1931) @christianlupus
- Allow translation of string _Enable debugging_ in settings
  [#1947](https://github.com/nextcloud/cookbook/pull/1947) @christianlupus
- Allow translation of string _Enable debugging_ in settings
  [#1947](https://github.com/nextcloud/cookbook/pull/1947) @christianlupus
- **Print view:** Hide yield calculator, ingredient-copy button, yield-calculation warnings
  [#1949](https://github.com/nextcloud/cookbook/pull/1949) @seyfeb
- fix wrong parsing of recipe yield input
  [#1944](https://github.com/nextcloud/cookbook/pull/1944) @j0hannesr0th
- Update compatibility of app to NC28
  [#1950](https://github.com/nextcloud/cookbook/pull/1950) @christianlupus
- **Settings:** Don't show error when update interval field is empty while typing.
  [#1963](https://github.com/nextcloud/cookbook/pull/1963) @seyfeb
- Fix searching recipes by string.
  [#1965](https://github.com/nextcloud/cookbook/pull/1965) @seyfeb
- Replace eye icon with close icon for cancelling recipe edit
  [#1971](https://github.com/nextcloud/cookbook/pull/1971) @seyfeb
- Fill prep, cook, and total time in `RecipeEdit` after loading
  [#1973](https://github.com/nextcloud/cookbook/pull/1973) @seyfeb
- Strange cursor in input field while editing nutrition data
  [#1977](https://github.com/nextcloud/cookbook/pull/1977) @christianlupus
- Remove unclear nutrition option for deleting nutrition info items and replace with designated delete button
  [#1978](https://github.com/nextcloud/cookbook/pull/1978) @seyfeb
- Make reordering of nutrition data more smooth
  [#1979](https://github.com/nextcloud/cookbook/pull/1979) @christianlupus

### Maintenance
- Add PHP lint checker to ensure valid (legacy) PHP syntax
  [#1931](https://github.com/nextcloud/cookbook/pull/1931) @christianlupus
- Add backport script to simplify development
  [#1935](https://github.com/nextcloud/cookbook/pull/1935) @christianlupus
- remove constant se in RecipeView
  [#1942](https://github.com/nextcloud/cookbook/pull/1942) @j0hannesr0th
- Update dependencies (stylelint-idiomatic-ordering) by @dependabot


## 0.10.3 - 2023-12-04

### Added
- Add yield calculator
  [#1573](https://github.com/nextcloud/cookbook/pull/1573) @j0hannesr0th
- Add copy to clipboard action for ingredients
  [#1602](https://github.com/nextcloud/cookbook/pull/1602) @j0hannesr0th
- Enhance recipe recalculation algorithm
  [#1723](https://github.com/nextcloud/cookbook/pull/1723) @j0hannesr0th
- Enhance recipe recalculation algorithm
  [#1723](https://github.com/nextcloud/cookbook/pull/1743) @j0hannesr0th
- Add Android client to README
  [#1767](https://github.com/nextcloud/cookbook/pull/1767) @lneugebauer
- Show info for empty cookbook or categories in recipe overview
  [#1866](https://github.com/nextcloud/cookbook/pull/1866) @seyfeb
- Allow editing existing recipe as new (see [1867](https://github.com/nextcloud/cookbook/issues/1867)) 
  [#1866](https://github.com/nextcloud/cookbook/pull/1866) @seyfeb
- Replace checkmark with strikethrough for recipe ingredients
  [#1910](https://github.com/nextcloud/cookbook/pull/1910) @j0hannesr0th

### Fixed
- Fix translation string to not contain quotes
  [#1582](https://github.com/nextcloud/cookbook/pull/1582) @roliverio
- Make time input fields wider to view multiple digits in chrome
  [#1687](https://github.com/nextcloud/cookbook/pull/1687) @christianlupus
- Prevent popup from falsely showing during loading of the app
  [#1764](https://github.com/nextcloud/cookbook/pull/1764) @christianlupus
- Fix unclear error message if recipe is already existing
  [#1770](https://github.com/nextcloud/cookbook/pull/1770) @SethFalco
- Restore dialog to select files
  [#1832](https://github.com/nextcloud/cookbook/pull/1832) @christianlupus
- Provide id of recipe stub in API endpoints as well to make API consistend with recipe API
  [#1834](https://github.com/nextcloud/cookbook/pull/1834) @christianlupus
- Hide the button to copy ingredients unless there are some ingredients to copy
  [#1844](https://github.com/nextcloud/cookbook/pull/1844) @christianlupus
- Allow single tool in JSON+LD import, fixes #1641
  [#1864](https://github.com/nextcloud/cookbook/pull/1844) @seyfeb
- Allow parsing more ISO 8601 duration strings. See issue [#1749](https://github.com/nextcloud/cookbook/issues/1749)
  [#1871](https://github.com/nextcloud/cookbook/pull/1871) @seyfeb
- Load config at app loading only once and do not rewrite complete config
  [#1892](https://github.com/nextcloud/cookbook/pull/1892) @christianlupus
- Fix English grammar in translatable string
  [#1907](https://github.com/nextcloud/cookbook/pull/1907) @rakekniven
- Fix flashing pages on fast internet connections. See [#1891]((https://github.com/nextcloud/cookbook/issues/1891))
  [#1896](https://github.com/nextcloud/cookbook/pull/1896)
 [#1918](https://github.com/nextcloud/cookbook/pull/1918)@seyfeb
- Less strict character matching when filtering `RecipeList`, ignoring accents and some letters. Closes [#1870]((https://github.com/nextcloud/cookbook/issues/1870))
  [#1896](https://github.com/nextcloud/cookbook/pull/1896) @seyfeb
- Make API interface cleaner by only using string identifiers for recipes
  [#1909](https://github.com/nextcloud/cookbook/pull/1909) @christianlupus
- Add filter for timestamps to output canonical ISO8601 timestamps in the form of YYYY-MM-DDTHH:mm:ss±hh:mm See issue [#1543](https://github.com/nextcloud/cookbook/issues/1543)
  [#1903](https://github.com/nextcloud/cookbook/pull/1903) @seyfeb

### Maintenance
- Preparation for migration to vue.js 3
  [#1896](https://github.com/nextcloud/cookbook/pull/1896) @seyfeb
- Fix URL of Transifex after upstream subdomain change
  [#1598](https://github.com/nextcloud/cookbook/pull/1598) @rakekniven
- Fix webpack dev server settings to allow for docker dev environment
  [#1607](https://github.com/nextcloud/cookbook/pull/1607) @christianlupus
- Fix alphabetical ordering of PHP imports
  [#1614](https://github.com/nextcloud/cookbook/pull/1614) @dependabot @christianlupus
- Remove support for old 0.9.x branch to simplify development (NC v24 is no longer supported)
  [#1683](https://github.com/nextcloud/cookbook/pull/1683) @christianlupus
- Update dependencies for Jekyll building
  [#1684](https://github.com/nextcloud/cookbook/pull/1684) @dependabot @christianlupus
- Update dependency @nextcloud/event-bus and allow automatic updates of dependencies
  [#1680](https://github.com/nextcloud/cookbook/pull/1680) @dependabot
- Fix bug in browser console
  [#1686](https://github.com/nextcloud/cookbook/pull/1686) @christianlupus
- Make OpenAPI specs more compatible regarding `@type`
  [#1700](https://github.com/nextcloud/cookbook/pull/1700) @christianlupus
- Add psalm run to CI/CD
  [#1691](https://github.com/nextcloud/cookbook/pull/1691) @christianlupus
- Fix some comments and updated PHP coding style
  [#1710](https://github.com/nextcloud/cookbook/pull/1710) @dependabot @christianlupus
- Update Psalm and fix some introduced issues
  [#1707](https://github.com/nextcloud/cookbook/pull/1707) @christianlupus
- Allow remote debugging of the test python scripts
  [#1713](https://github.com/nextcloud/cookbook/pull/1713) @christianlupus
- Update PHP dependencies
  [#1729](https://github.com/nextcloud/cookbook/pull/1729) @dependabot @christianlupus
- Update Node to new LTS version
  [#1735](https://github.com/nextcloud/cookbook/pull/1735) @nextcloud-command
- Update major prettier version
  [#1746](https://github.com/nextcloud/cookbook/pull/1746) @dependabot @christianlupus
- Update major stylelint version
  [#1750](https://github.com/nextcloud/cookbook/pull/1750) @dependabot @christianlupus
- Fix dev mode with bug introduced by prettier
  [#1758](https://github.com/nextcloud/cookbook/pull/1758) @christianlupus
- Update browserlist by nextcloud
  [#1792](https://github.com/nextcloud/cookbook/pull/1792) @dependabot
- Fix workaround introduced in #1758
  [#1802](https://github.com/nextcloud/cookbook/pull/1802) @christianlupus
- Update lint config
  [#1783](https://github.com/nextcloud/cookbook/pull/1783) @dependabot
- Add editorconfig file for better cooperation
  [#1771](https://github.com/nextcloud/cookbook/pull/1771) @SethFalco
- Use docker compose for tests by default
  [#1772](https://github.com/nextcloud/cookbook/pull/1772) @SethFalco
- Update hooks to avoid cluttering the git repository and speed up a bit
  [#1803](https://github.com/nextcloud/cookbook/pull/1803) @christianlupus
- Fix building docker images for CI/automated tests
  [#1810](https://github.com/nextcloud/cookbook/pull/1810) @christianlupus
- Reimplement appstore build scripts
  [#1822](https://github.com/nextcloud/cookbook/pull/1822) @christianlupus
- Added new description in README to external app
  [#1837](https://github.com/nextcloud/cookbook/pull/1837) @VincentMeilinger
- Drop old polyfill code related to global search
  [#1843](https://github.com/nextcloud/cookbook/pull/1843) @christianlupus
- Update helper dependency for DB testing
  [#1873](https://github.com/nextcloud/cookbook/pull/1873) @dependabot
- Use non-deprecated prop name for navigation items
  [#1893](https://github.com/nextcloud/cookbook/pull/1893) @christianlupus

### Deprecated
- Old integer-based ids should no longer be used.
  [#1909](https://github.com/nextcloud/cookbook/pull/1909) @christianlupus


## 0.10.2 - 2023-03-24

### Changed
- Make info block visibility configurable
  [1404](https://github.com/nextcloud/cookbook/pull/1404) @MarcelRobitaille

### Fixed
- Make "None" category string translatable
  [#1323](https://github.com/nextcloud/cookbook/pull/1344) @seyfeb
- Import was no longer possible as the handling of native events caused a glitch
  [#1442](https://github.com/nextcloud/cookbook/pull/1442) @christianlupus
- Reorder arrows are no longer hidden
  [#1446](https://github.com/nextcloud/cookbook/pull/1446) @christianlupus
- Add network logging for responses, not only requests
  [1405](https://github.com/nextcloud/cookbook/pull/1405) @MarcelRobitaille
- Make the server api compliant
  [#1464](https://github.com/nextcloud/cookbook/pull/1464) @leptopoda
- Fix string in translations
  [#1549](https://github.com/nextcloud/cookbook/pull/1549) @silopolis
- Mark app compatible with NC26

### Maintenance
- Update dependency for GitHub pages builder
- Fix package.json sort order
- Migrate the dev environment to [docker-dev by Julius Haertl](https://github.com/juliushaertl/nextcloud-docker-dev)
  [#1440](https://github.com/nextcloud/cookbook/pull/1440) @christianlupus
- Fix the build environment after regression
  [#1442](https://github.com/nextcloud/cookbook/pull/1442) @christianlupus
- Use logging framework throughout the complete app
  [1459](https://github.com/nextcloud/cookbook/pull/1459) @MarcelRobitaille

### Documentation
- Fixed some issues in the API description #1419 and #1461 @leptopoda
- Improve API description for better code-generation #1461 @leptopoda
- Fix security issue in GitHub pages with path insertion
  [#1457](https://github.com/nextcloud/cookbook/pull/1457) @christianlupus
- Add quick start guide for backend testing
  [#1466](https://github.com/nextcloud/cookbook/pull/1466) @MarcelRobitaille
- Fixed some typos in the OpenAPI specification @leptopoda
- Add operation ids to all external API endpoints
- Improve API description for better code-generation #1461 @leptopoda
- Removed some inconsitencies in the documentation of the API


## 0.10.1 - 2022-11-09

### Fixed
- Fix printing in app to show all pages with NC25
  [#1327](https://github.com/nextcloud/cookbook/pull/1327) @christianlupus
- Critical security issue fixed related to vue-loader

### Maintenance
- Cleaned up some minor code issues and updated some dependencies
  [#1321](https://github.com/nextcloud/cookbook/pull/1321) @christianlupus
- Make issue-template selection description clearer
  [1323](https://github.com/nextcloud/cookbook/pull/1323) @seyfeb


## 0.10.0 - 2022-11-06

### Changed
- Update app to be compatible with Nextcloud server version 25 @christianlupus

### Fixed
- Allow import of recipes with HowToSections
  [#1255](https://github.com/nextcloud/cookbook/pull/1255) @christianlupus

### Changed
- Add an app configuration (settings modal) to replace the one in the sidebar
  [#1258](https://github.com/nextcloud/cookbook/pull/1258) @MarcelRobitaille


## 0.9.17 - 2022-10-31

### Added
- Add alarm sound to timers
  [#1120](https://github.com/nextcloud/cookbook/pull/1120) @MarcelRobitaille
- Allow import of recipes with HowToSections
  [#1300](https://github.com/nextcloud/cookbook/pull/1300) @christianlupus

### Changed
- Create build script for GitHub pages with GitHub actions to allow for custom building
  [#1203](https://github.com/nextcloud/cookbook/pull/1203) @christianlupus
- Added a new client and badges to the readme @TheMBeat
- Replace native alert and confirm dialogs with custom ones from nextcloud vue
  [#1261](https://github.com/nextcloud/cookbook/pull/1261) @MarcelRobitaille
- Store imported HTML file for future enhanced parsing
  [#1267](https://github.com/nextcloud/cookbook/pull/1267) @christianlupus

### Fixed
- Added new public page styling in preparation for NC25
  [#1201](https://github.com/nextcloud/cookbook/pull/1201) @christianlupus
- Fix API endpoint helpers to enforce JSON answers and minor styling enhancements
  [#1202](https://github.com/nextcloud/cookbook/pull/1202) @christianlupus
- Fix XPath to allow for microdata parsing with multiple adjacent schema objects in HTML code
  [#1220](https://github.com/nextcloud/cookbook/pull/1220) @christianlupus
- Fix filters for array-valued entries in recipes
  [#1222](https://github.com/nextcloud/cookbook/pull/1222) @christianlupus
- Add overlay when app navigation is open
  [1122](https://github.com/nextcloud/cookbook/pull/1122) @MarcelRobitaille
- Add filter to prevent special chars in folder names
  [#1268](https://github.com/nextcloud/cookbook/pull/1268) @christianlupus
- Fix bug with websites that provide array of schema entries
  [#1282](https://github.com/nextcloud/cookbook/pull/1282) @christianlupus

### Maintenance
- Use the pre-built database images for MySQL and PostgreSQL tests
  [#1204](https://github.com/nextcloud/cookbook/pull/1204) @christianlupus
- Update stylelint-config-idiomatic and fix code styling
  [#1224](https://github.com/nextcloud/cookbook/pull/1224) @christianlupus
- Remove obsolete code from Recipe service class
  [#1226](https://github.com/nextcloud/cookbook/pull/1226) @christianlupus
- Allow for PlantUML diagrams in documentation
  [#1229](https://github.com/nextcloud/cookbook/pull/1229) @christianlupus
- Remove deprecated `::v-deep` CSS syntax @christianlupus
- Disable webpack bundle analyzer plugin by default to speed up development cycle
  [#1263](https://github.com/nextcloud/cookbook/pull/1263) @MarcelRobitaille
- Update github actions
  [1269](https://github.com/nextcloud/cookbook/pull/1269)
  [1270](https://github.com/nextcloud/cookbook/pull/1270)
  [1271](https://github.com/nextcloud/cookbook/pull/1271)
  [1273](https://github.com/nextcloud/cookbook/pull/1273)
  [1274](https://github.com/nextcloud/cookbook/pull/1274)
  [1277](https://github.com/nextcloud/cookbook/pull/1277)
- Prepare the GitHub action scripts to be compatible with the upcoming version split in version 0.10.0
  [#1285](https://github.com/nextcloud/cookbook/pull/1285) @christianlupus
- Add logging to diagnose bugs in production
  [#1283](https://github.com/nextcloud/cookbook/pull/1283) @MarcelRobitaille
- Log every network request
  [#1291](https://github.com/nextcloud/cookbook/pull/1291) @MarcelRobitaille

### Documentation
- Fix bad writing
  [#1256](https://github.com/nextcloud/cookbook/pull/1256) @MarcelRobitaille

### Removed
- Remove the deprecated endpoints from version 0.9.15
  [#1200](https://github.com/nextcloud/cookbook/pull/1200) @christianlupus


## 0.9.16 - 2022-10-26

This version was removed from the app store as it was triggered by accident by a GitHub action going wild.
Nevertheless, the changes involved in this version are documented here as well.
The changed will be duplicated to the next release as this release should not be installed by productive systems.

### Added
- Add alarm sound to timers
  [#1120](https://github.com/nextcloud/cookbook/pull/1120) @MarcelRobitaille

### Changed
- Create build script for GitHub pages with GitHub actions to allow for custom building
  [#1203](https://github.com/nextcloud/cookbook/pull/1203) @christianlupus
- Added a new client and badges to the readme @TheMBeat
- Replace native alert and confirm dialogs with custom ones from nextcloud vue
  [#1261](https://github.com/nextcloud/cookbook/pull/1261) @MarcelRobitaille
- Store imported HTML file for future enhanced parsing
  [#1267](https://github.com/nextcloud/cookbook/pull/1267) @christianlupus

### Fixed
- Added new public page styling in preparation for NC25
  [#1201](https://github.com/nextcloud/cookbook/pull/1201) @christianlupus
- Fix API endpoint helpers to enforce JSON answers and minor styling enhancements
  [#1202](https://github.com/nextcloud/cookbook/pull/1202) @christianlupus
- Fix XPath to allow for microdata parsing with multiple adjacent schema objects in HTML code
  [#1220](https://github.com/nextcloud/cookbook/pull/1220) @christianlupus
- Fix filters for array-valued entries in recipes
  [#1222](https://github.com/nextcloud/cookbook/pull/1222) @christianlupus
- Add overlay when app navigation is open
  [1122](https://github.com/nextcloud/cookbook/pull/1122) @MarcelRobitaille
- Add filter to prevent special chars in folder names
  [#1268](https://github.com/nextcloud/cookbook/pull/1268) @christianlupus
- Fix bug with websites that provide array of schema entries
  [#1282](https://github.com/nextcloud/cookbook/pull/1282) @christianlupus

### Maintenance
- Use the pre-built database images for MySQL and PostgreSQL tests
  [#1204](https://github.com/nextcloud/cookbook/pull/1204) @christianlupus
- Update stylelint-config-idiomatic and fix code styling
  [#1224](https://github.com/nextcloud/cookbook/pull/1224) @christianlupus
- Remove obsolete code from Recipe service class
  [#1226](https://github.com/nextcloud/cookbook/pull/1226) @christianlupus
- Allow for PlantUML diagrams in documentation
  [#1229](https://github.com/nextcloud/cookbook/pull/1229) @christianlupus
- Remove deprecated `::v-deep` CSS syntax @christianlupus
- Disable webpack bundle analyzer plugin by default to speed up development cycle
  [#1263](https://github.com/nextcloud/cookbook/pull/1263) @MarcelRobitaille
- Update github actions
  [1269](https://github.com/nextcloud/cookbook/pull/1269)
  [1270](https://github.com/nextcloud/cookbook/pull/1270)
  [1271](https://github.com/nextcloud/cookbook/pull/1271)
  [1273](https://github.com/nextcloud/cookbook/pull/1273)
  [1274](https://github.com/nextcloud/cookbook/pull/1274)
  [1277](https://github.com/nextcloud/cookbook/pull/1277)
- Prepare the GitHub action scripts to be compatible with the upcoming version split in version 0.10.0
  [#1285](https://github.com/nextcloud/cookbook/pull/1285) @christianlupus
- Add logging to diagnose bugs in production
  [#1283](https://github.com/nextcloud/cookbook/pull/1283) @MarcelRobitaille

### Documentation
- Fix bad writing
  [#1256](https://github.com/nextcloud/cookbook/pull/1256) @MarcelRobitaille

### Removed
- Remove the deprecated endpoints from version 0.9.15
  [#1200](https://github.com/nextcloud/cookbook/pull/1200) @christianlupus


## 0.9.15 - 2022-09-08

### Added
- Create structure to run integration tests against a real database
  [#1195](https://github.com/nextcloud/cookbook/pull/1195) @christianlupus

### Changed
- Migrate ILogger to LoggerInterface
  [#1192](https://github.com/nextcloud/cookbook/pull/1192) @miles170

### Fixed
- Close security issue by enabling CSRF protection on most endpoints
  [#1190](https://github.com/nextcloud/cookbook/pull/1190) @christianlupus
- Fix bug in DB access class to prevent PostgreSQL from viewing all recipes of a category
  [#1195](https://github.com/nextcloud/cookbook/pull/1195) @christianlupus
- Fix minor bug to make API access consistent with API definitions and internal structure more well-defined
  [#1195](https://github.com/nextcloud/cookbook/pull/1195) @christianlupus

### Documentation
- Defining new API interface to fix security issue
  [#1186](https://github.com/nextcloud/cookbook/pull/1186) @christianlupus
- Fixed API description w.r.t. return types and examples
  (see [#1153](https://github.com/nextcloud/cookbook/issues/1153)) @christianlupus

### Deprecated
- Deprecate NC core version V21
  [#1195](https://github.com/nextcloud/cookbook/pull/1195) @christianlupus

### Removed
- Removed support for NC core <= V20
  [#1195](https://github.com/nextcloud/cookbook/pull/1195) @christianlupus


## 0.9.14 - 2022-08-29

### Changed
- Parsing of JSON recipe objects in a cascade of filters
  [#1097](https://github.com/nextcloud/cookbook/pull/1097) @christianlupus
- Ordering corrected for mobile and printout versions
  [#1107](https://github.com/nextcloud/cookbook/pull/1107) @christianlupus
- Less intrusive sharp popup (suggestion menu for reference autocomplete)
  [#1098](https://github.com/nextcloud/cookbook/pull/1098) @MarcelRobitaille

### Fixed
- Prevent slow loading of recipes due to iteration over all files
  [#1072](https://github.com/nextcloud/cookbook/pull/1072) @christianlupus
- Fix keyword ordering buttons being clipped by top bar
  [#1103](https://github.com/nextcloud/cookbook/pull/1103) @MarcelRobitaille
- Replace print icon with something better recognizable
  [#1106](https://github.com/nextcloud/cookbook/pull/1106) @christianlupus
- Make recipeYield optional
  [#1108](https://github.com/nextcloud/cookbook/pull/1108) @christianlupus
- Fix UI glitches caused by improper use of Breadcrumbs component
  [#1105](https://github.com/nextcloud/cookbook/pull/1105) @MarcelRobitaille
- Fix typos and styling issues
  [#1112](https://github.com/nextcloud/cookbook/pull/1112) @christianlupus
- Fix API endpoint used for updating recipes
  [#1119](https://github.com/nextcloud/cookbook/pull/1119) @MarcelRobitaille
- Reactivate step debugging  in PHP
  [#1160](https://github.com/nextcloud/cookbook/pull/1160) @christianlupus
- Fix multi-line code entry in some fields during editing
  [#1162](https://github.com/nextcloud/cookbook/pull/1162) @christianlupus
- Make the API return correct nutrition information objects for recipes
  [#1163](https://github.com/nextcloud/cookbook/pull/1163) @christianlupus
- Allow HowToSteps in recipe instructions during importing
  [#1165](https://github.com/nextcloud/cookbook/pull/1165) @christianlupus
- Correct output of getApiVersion
  [#1175](https://github.com/nextcloud/cookbook/pull/1175) @christianlupus

### Maintenance
- Add composer.json to version control to have unique installed dependency versions
  [#1093](https://github.com/nextcloud/cookbook/pull/1093) @christianlupus
- Update supported PHP versions
  [#1095](https://github.com/nextcloud/cookbook/pull/1095) @christianlupus
- Update README with app screenshot and fixed repository links
  [#1102](https://github.com/nextcloud/cookbook/pull/1102) @MarcelRobitaille
- Cleaned up entry JS code
  [#1118](https://github.com/nextcloud/cookbook/pull/1118) @christianlupus
- Create Python based testing wrapper and enhance workflow script
  [#1137](https://github.com/nextcloud/cookbook/pull/1137) @christianlupus
- Update workflow from nextcloud organization template
  [#1142](https://github.com/nextcloud/cookbook/pull/1142) @christianlupus
- Remove dependency @nextcloud/auth from explicit dependencies
  [#1149](https://github.com/nextcloud/cookbook/pull/1149) @christianlupus
- Fix bug in automated test programs
  [#1165](https://github.com/nextcloud/cookbook/pull/1165) @christianlupus
- Update some NPM dependencies and deprecations
  [#1159](https://github.com/nextcloud/cookbook/pull/1159) @christianlupus
- Prepare the generation of pre-releases
  [#1169](https://github.com/nextcloud/cookbook/pull/1169) @christianlupus
- Corrected usage of npm ci
  [#1170](https://github.com/nextcloud/cookbook/pull/1170) @christianlupus
- Reactivate Codecov coverage reporting
  [#1177](https://github.com/nextcloud/cookbook/pull/1177) @christianlupus


## 0.9.13 - 2022-07-02

### Added
- Create service class for downloading and extracting JSON
  [#553](https://github.com/nextcloud/cookbook/pull/553) @christianlupus
- Show recipe titles for internal references
  [#1063](https://github.com/nextcloud/cookbook/pull/1063) @christianlupus

### Changed
- Extracted user folder handling into its own helper class
  [#1007](https://github.com/nextcloud/cookbook/pull/1007) @christianlupus
- Switched to cURL for downloading of external files
  [#1055](https://github.com/nextcloud/cookbook/pull/1055) @christianlupus
- Rewrite encoding of imported recipes
  [#1057](https://github.com/nextcloud/cookbook/pull/1057) @christianlupus

### Fixed
- Fix visual regression in edit mode to prevent overflow of breadcrumbs
  [#989](https://github.com/nextcloud/cookbook/pull/989) @christianlupus
- l10n: Changed spelling of MIME
  [#988](https://github.com/nextcloud/cookbook/pull/988) @rakekniven
- Move "Categories" caption above list of categories
  [#1000](https://github.com/nextcloud/cookbook/pull/1000) @seyfeb
- Reenable the fixup action after deprecation in central repository
  [#1012](https://github.com/nextcloud/cookbook/pull/1012) @christianlupus
- Trim recipe name to a maximum length to fit in the database
  [#1014](https://github.com/nextcloud/cookbook/pull/1014) @christianlupus
- Correct transifex translations
  [#1024](https://github.com/nextcloud/cookbook/pull/1024) @christianlupus
- Correct singular/plural translations
  [#1026](https://github.com/nextcloud/cookbook/pull/1026) @christianlupus
- Update eslint-plugin-vue
- Fix refresh-icon overlays name of recipe
  [#1033](https://github.com/nextcloud/cookbook/pull/1033) @MarcelRobitaille
- Reenable PR checks from foreign forks
  [#1045](https://github.com/nextcloud/cookbook/pull/1045) @christianlupus
- Prevent access to guzzle client without explicit dependency
  [#1011](https://github.com/nextcloud/cookbook/pull/1011) @christianlupus
- Make PHP code styling more strict
  [#1011](https://github.com/nextcloud/cookbook/pull/1011) @christianlupus
- Adding some strings to transifex
  [#1049](https://github.com/nextcloud/cookbook/pull/1049) @christianlupus
- Removed outdated dependency on v-markdown-editor due to security issues
  [#1050](https://github.com/nextcloud/cookbook/pull/1050) @christianlupus
- Migrated node-sass to dart sass
  [#1051](https://github.com/nextcloud/cookbook/pull/1051) @christianlupus
- Add the url as a parameter to allow for specialized parsers per website in the backend
  [#1060](https://github.com/nextcloud/cookbook/pull/1060) @christianlupus
- Create wrapper in frontend for all API requests
  [#1061](https://github.com/nextcloud/cookbook/pull/1061) @christianlupus

### Removed
- Remove deprecated and no longer functional API routes from app
  [#1065](https://github.com/nextcloud/cookbook/pull/1065) @christianlupus

### Codebase maintenance
- Removed codecov.io upload of intermediate merge commits during pull requests
  [#1028](https://github.com/nextcloud/cookbook/issues/1028)
- Use latest possible NC core for CI tests
- Introduce migration tests
- Enable automatically merging of dependabot PRs
- Add code style checker for package.json
  [#1053](https://github.com/nextcloud/cookbook/pull/1053) @christianlupus
- Remove the amount of data uploaded in CI artifacts
  [#1059](https://github.com/nextcloud/cookbook/pull/1059) @christianlupus
- Outsource of functions from entry files to helper module
  [#1062](https://github.com/nextcloud/cookbook/pull/1062) @christianlupus

### Documentation
- Add documentation on updates of the API endpoints
  [#1001](https://github.com/nextcloud/cookbook/pull/1001) @christianlupus
- Fix API specification in accordance with real implementation
  [#1006](https://github.com/nextcloud/cookbook/pull/1006) @christianlupus

## 0.9.12 - 2022-05-12

### Added
- Add IDE configuration to codebase to prevent small issues
  [#978](https://github.com/nextcloud/cookbook/pull/978) @christianlupus
- Allow client to specify accepted image types
  [#982](https://github.com/nextcloud/cookbook/pull/982) @christianlupus

### Fixed
- Refactor the code for image handling to make it testable
  [#933](https://github.com/nextcloud/cookbook/pull/933) @christianlupus
- Allow merging of PRs from dependabot with only changes to package-lock.json
  [#952](https://github.com/nextcloud/cookbook/pull/952) @christianlupus
- Redirect to login in case of logged out user
  [#956](https://github.com/nextcloud/cookbook/pull/956) @christianlupus
- Correct handling of empty recipe name in the backend
  [#973](https://github.com/nextcloud/cookbook/pull/973) @christianlupus
- Fix problem with git pre-commit hook dropping files unintentionally
  [#974](https://github.com/nextcloud/cookbook/pull/974) @christianlupus
- Removed typo in exception description
  [#965](https://github.com/nextcloud/cookbook/pull/965) @christianlupus
- Mark cookbook app as compatible with NC24
  [#977](https://github.com/nextcloud/cookbook/pull/977) @christianlupus
- Fix bug that prevent generation of thumbnails when no previous thumbnails are present
  [#985](https://github.com/nextcloud/cookbook/pull/985) @christianlupus

### Documentation
- l10n: Corrected some spelling issues
  [#941](https://github.com/nextcloud/cookbook/pull/941) @Valdnet
- Enhanced the user documentation by adding some starter's information
  [#936](https://github.com/nextcloud/cookbook/pull/936) @zorglubu
- Translate user documentation to French
  [#936](https://github.com/nextcloud/cookbook/pull/947) @zorglubu
- Updated French translation
  [#957](https://github.com/nextcloud/cookbook/pull/957) @zorglubu
- Add example to OpenAPI specification
  [#957](https://github.com/nextcloud/cookbook/pull/972) @christianlupus

### Deprecated
- Method RecipeService::parseRecipeHtml()


## 0.9.11 - 2022-03-28

### Fixed
- Reduce complex coupling between event handlers in EditInputGroup.vue
  [#901](https://github.com/nextcloud/cookbook/pull/901) @MarcelRobitaille
- Fix bug in NC Vue config that switches input fields to be not full width on mobile
  [#910](https://github.com/nextcloud/cookbook/pull/910) @MarcelRobitaille
- Enable hot reloading feature of Vue for simpler development
  [#909](https://github.com/nextcloud/cookbook/pull/909) @christianlupus
- Remove some packages from the dependencies to keep the footprint smaller
  [#912](https://github.com/nextcloud/cookbook/pull/912) @christianlupus
- Remove deprecation in preparation for Sass 2.0.0
  [#915](https://github.com/nextcloud/cookbook/pull/915) @MarcelRobitaille
- Fix regression in #900 to allow inserting links to other recipes again
  [#914](https://github.com/nextcloud/cookbook/pull/914) @MarcelRobitaille
- Replace multiple spaces with a single one when pasting
  [#924](https://github.com/nextcloud/cookbook/pull/924) @MarcelRobitaille
- Create abstraction class for access to user configuration
  [#926](https://github.com/nextcloud/cookbook/pull/926) @christianlupus
- Allow unit test to run against webserver with PHP support
  [#927](https://github.com/nextcloud/cookbook/pull/927) @christianlupus
- Enhance the unit test script for more user convinience
  [#931](https://github.com/nextcloud/cookbook/pull/931) @christianlupus

### Documentation
- Introduction about how to start coding
  [#891](https://github.com/nextcloud/cookbook/pull/901) @MarcelRobitaille


## 0.9.10 - 2022-03-04

### Added
- Remove prefix of pasted content for better formatting
  [#887](https://github.com/nextcloud/cookbook/pull/887) @MarcelRobitaille

### Fixed
- Added app info XML back to allow automatic translations
  [#878](https://github.com/nextcloud/cookbook/pull/878) @christianlupus
- Added unit hints in the labels of the timers
  [#879](https://github.com/nextcloud/cookbook/pull/879) @christianlupus
- Allow for multiline text in instructions
  [#880](https://github.com/nextcloud/cookbook/pull/880) @christianlupus
- Usage of caches for NPM speedup
  [#883](https://github.com/nextcloud/cookbook/pull/883) @christianlupus
- Make the controls sticky on top
  [#888](https://github.com/nextcloud/cookbook/pull/888) @MarcelRobitaille
- Cleanup code related to pasting
  [#886](https://github.com/nextcloud/cookbook/pull/886) @MarcelRobitaille
- Make height of control header dependant on server CSS variable
  [#897](https://github.com/nextcloud/cookbook/pull/897) @MarcelRobitaille
- Fix UI glitch when keyword list is empty
  [#892](https://github.com/nextcloud/cookbook/pull/892) @MarcelRobitaille
- Allow switching to new instruction line with Enter key
  [#890](https://github.com/nextcloud/cookbook/pull/890) @MarcelRobitaille
- Prevent inserting newline characters in instructions/ingredients/tools when pressing enter
  [#900](https://github.com/nextcloud/cookbook/pull/900) @MarcelRobitaille

### Documentation
- Added clarification between categories and keywords for users
  [#889](https://github.com/nextcloud/cookbook/pull/889) @MarcelRobitaille


## 0.9.9 - 2022-01-13

### Fixed
- Update NPM plugins to enhance build process
  [#868](https://github.com/nextcloud/cookbook/pull/868) @christianlupus
- Removed missing CSS link in guest template
  [#869](https://github.com/nextcloud/cookbook/pull/869) @christianlupus
- Avoid usage of deprecated JS function
  [#870](https://github.com/nextcloud/cookbook/pull/870) @christianlupus
- Added some translations manually
  (see also [#875](https://github.com/nextcloud/cookbook/issues/875)) @nickvergessen


## 0.9.8 - 2021-12-05

### Fixed
- Update comaptible version to contain v23
  [#864](https://github.com/nextcloud/cookbook/pull/864) @christianlupus


## 0.9.7 - 2021-11-26

### Added
- Add placeholder text to make clear URLs can be used as image source
  [#835](https://github.com/nextcloud/cookbook/pull/835) @seyfeb

### Fixed
- CI build always builds docker images from scratch
  [#823](https://github.com/nextcloud/cookbook/pull/823) @christianlupus
- Fix test script after update in docker-compose
  [#833](https://github.com/nextcloud/cookbook/pull/833) @christianlupus
- Update NPM during automatic building to latest version ([#837](https://github.com/nextcloud/cookbook/issues/837))
  [#839](https://github.com/nextcloud/cookbook/pull/839) @christianlupus
- Downgrade eslint to meet peer dependencies ([#838](https://github.com/nextcloud/cookbook/issues/838))
  [#839](https://github.com/nextcloud/cookbook/pull/839) @christianlupus
- Fix bug in Makefile to simplify development
  [#839](https://github.com/nextcloud/cookbook/pull/839) @christianlupus
- Update eslint and dependencies
  [#848](https://github.com/nextcloud/cookbook/pull/848) @christianlupus
- Update PHP CS-Fixer
  [#849](https://github.com/nextcloud/cookbook/pull/849) @christianlupus
- Update git hooks to not delay commits too much
  [#851](https://github.com/nextcloud/cookbook/pull/851) @christianlupus
- Update git hooks to run all tests even if some fail
  [#856](https://github.com/nextcloud/cookbook/pull/856) @christianlupus
- Make strings recoverable by transifex parser
  [#860](https://github.com/nextcloud/cookbook/pull/860) @christianlupus
- Allow arrays in stored JSON recipe files for the keywords
  [#859](https://github.com/nextcloud/cookbook/pull/859) @christianlupus


## 0.9.6 - 2021-10-18

### Added
- Save button at the bottom of the edit page
  [#818](https://github.com/nextcloud/cookbook/pull/818) @christianlupus

### Fixed
- Usage of PAT for deployment action
  [#815](https://github.com/nextcloud/cookbook/pull/815) @christianlupus
- Correct usage of EXIF data to rotate thumb images accordingly
  [#816](https://github.com/nextcloud/cookbook/pull/816) @christianlupus
- Trim spaces from names of imported recipes
  [#817](https://github.com/nextcloud/cookbook/pull/817) @christianlupus
- Fixed regression in #805
  [#820](https://github.com/nextcloud/cookbook/pull/820) @christianlupus


## 0.9.5 - 2021-10-15

### Fixed
- Fix empty Category
  [#805](https://github.com/nextcloud/cookbook/pull/805) @jotoeri
- Fix CI test scripts
  [#809](https://github.com/nextcloud/cookbook/pull/809) @christianlupus
- Update stylelint-config-prettier
  [#807](https://github.com/nextcloud/cookbook/pull/807) @christianlupus
- Correct unit testing for dependabot and forked branches
  [#811](https://github.com/nextcloud/cookbook/pull/811) @christianlupus
- Updated codecov parser to binary version (fix #810)
  [#813](https://github.com/nextcloud/cookbook/pull/813) @christianlupus
- Allow bot user to push to stable branch
  [#812](https://github.com/nextcloud/cookbook/pull/812) @christianlupus


## 0.9.4 - 2021-09-29

### Fixed
- Failed database caching in case of ill-formatted json file (category/keyword)
  [#797](https://github.com/nextcloud/cookbook/pull/797) @christianlupus
- Added Nook app in README
  [#798](https://github.com/nextcloud/cookbook/pull/798) @christianlupus


## 0.9.3 - 2021-09-26

### Added
- Added unit tests for controllers
  [#790](https://github.com/nextcloud/cookbook/pull/790) @christianlupus
- Added CI test to check for open todo tags in the source code
  [#791](https://github.com/nextcloud/cookbook/pull/791) @christianlupus

### Fixed
- Mark app as compatible with Nextcloud 22
  [#778](https://github.com/nextcloud/cookbook/pull/778) @christianlupus
- Usage of PHAR-based PHPUnit to avoid dependency on nikic/php-parser and dependency conflicts
  [#780](https://github.com/nextcloud/cookbook/pull/780) @christianlupus
- Extracted abstract class for migration testing and added tests code for existing migrations
  [#783](https://github.com/nextcloud/cookbook/pull/783) @christianlupus
- Reactivate step debugging in automated testing
  [#784](https://github.com/nextcloud/cookbook/pull/784) @christianlupus
- Added test result to PR messages
  [#788](https://github.com/nextcloud/cookbook/pull/788) @christianlupus

### Removed
- Removed app info XML file to avoid confusion
  [#778](https://github.com/nextcloud/cookbook/pull/778) @christianlupus


## 0.9.2 - 2021-08-09

### Added
- Added debugging helpers in the CI scripts
  [#774](https://github.com/nextcloud/cookbook/pull/774) @christianlupus

### Fixed
- Fixed changes from #774 and minor extensions
  [#775](https://github.com/nextcloud/cookbook/pull/775) @christianlupus
- Clean tables from old, redundant, and non-unique data to allow migrations (see #762 #763)
  [#776](https://github.com/nextcloud/cookbook/pull/776) @christianlupus


## 0.9.1 - 2021-07-05

### Added
- OpenAPI specification and documentation of the valid API endpoints
  [#757](https://github.com/nextcloud/cookbook/pull/757) @christianlupus

### Fixed
- Correct handling of uploads to codecov
  [#758](https://github.com/nextcloud/cookbook/pull/758) @christianlupus
- Added issue template and documentation regarding website support
  [#759](https://github.com/nextcloud/cookbook/pull/759) @christianlupus
- Avoid sharing of recipes does break the database upgrade process
  [#755](https://github.com/nextcloud/cookbook/pull/755) @christianlupus

### Removed
- Obsolete API routes that are no longer working due to missing files
  [#757](https://github.com/nextcloud/cookbook/pull/757) @christianlupus


## 0.9.0 - 2021-07-01

### Added
- Make recipes searchable through unified search
  [#611](https://github.com/nextcloud/cookbook/pull/611) @PFischbeck
- Enhanced keyword cloud in recipe list with option to hide/show keywords, enlarge area, and ordering alphabetically
  [#678](https://github.com/nextcloud/cookbook/pull/678) @seyfeb
- User documentation
  [#709](https://github.com/nextcloud/cookbook/pull/709) @seyfeb

### Fixed
- Calling reindex
  [#653](https://github.com/nextcloud/cookbook/pull/653) @seyfeb
- Setting nutrition information on recipes with an array assigned for nutrition
  [#653](https://github.com/nextcloud/cookbook/pull/653) @seyfeb
- Fix empty error message upon import
  [#647](https://github.com/nextcloud/cookbook/pull/647) @christianlupus
- Update code styling to match with current version of php-cs-fixer
  [#668](https://github.com/nextcloud/cookbook/pull/668) @christianlupus
- Fix version of `@nextcloud/capabilities` to `1.0.2`
  [#672](https://github.com/nextcloud/cookbook/pull/672) @christianlupus
- Really only show recipe-reference popup on '#'
  [#676](https://github.com/nextcloud/cookbook/pull/676) @seyfeb
- Correct styling of PHP files accoring to php-cs-fixer
  [#692](https://github.com/nextcloud/cookbook/pull/692) @christianlupus
- Removed explicit dependency of @nextcloud/capabilities
  [#693](https://github.com/nextcloud/cookbook/pull/693) @christianlupus
- Add indices to database for all tables
  [#698](https://github.com/nextcloud/cookbook/pull/698) @christianlupus
- Codebase maintenance
  [#699](https://github.com/nextcloud/cookbook/pull/699) @christianlupus
- Enable stalebot
  [#700](https://github.com/nextcloud/cookbook/pull/700) @christianlupus
- Correct error messages when recipe already exists
  [#702](https://github.com/nextcloud/cookbook/pull/702) @christianlupus
- Update webpack version to 5.x
  [#717](https://github.com/nextcloud/cookbook/pull/717) @christianlupus
- Update sass-loader
  [#720](https://github.com/nextcloud/cookbook/pull/720) @christianlupus
- Update compression-webpack-plugin
  [#721](https://github.com/nextcloud/cookbook/pull/721) @christianlupus
- Fix array in recipeYields field according to #722
  [#725](https://github.com/nextcloud/cookbook/pull/725) @christianlupus
- Fix recipe-editor layout as in #729
  [#725](https://github.com/nextcloud/cookbook/pull/732) @seyfeb
- Corrected style of stale bot messages
  [#749](https://github.com/nextcloud/cookbook/pull/749) @christianlupus
- Update the screenshots in the appstore
  [#747](https://github.com/nextcloud/cookbook/pull/747) @mMuck
- Fix visual issues at device width of 1024px #689
  [#751](https://github.com/nextcloud/cookbook/pull/751) @christianlupus
- Removed obsolete dependency on @nextcloud/event-bus
  [#719](https://github.com/nextcloud/cookbook/pull/719) @christianlupus


## 0.8.4 - 2021-03-08

### Added
- Sorting recipes in list by creation and modification date
  [#623](https://github.com/nextcloud/cookbook/pull/623) @seyfeb

### Fixed
- Minor errors in displaying ingredients and instructions
  [#642](https://github.com/nextcloud/cookbook/pull/642) @seyfeb
- Missing translation
  [#644](https://github.com/nextcloud/cookbook/pull/644) @seyfeb
- Recipe-reference popup being shown on the wrong input depending on keyboard layout
  [#648](https://github.com/nextcloud/cookbook/pull/648) @seyfeb

## 0.8.3 - 2021-03-03

### Fixed
- Corrected compatibility list
  [#632](https://github.com/nextcloud/cookbook/pull/632) @christianlupus

## 0.8.2 - 2021-03-03

### Fixed
- Added translation for nutritient-value label placeholder
  [#596](https://github.com/nextcloud/cookbook/pull/596) @seyfeb
- Updated dependency of eslint-config-prettier
  [#603](https://github.com/nextcloud/cookbook/pull/603) @christianlupus
- Enforce basic code styling using prettier in vue files
  [#607](https://github.com/nextcloud/cookbook/pull/607) @christianlupus
- Enforce CSS styling using stylelint
  [#608](https://github.com/nextcloud/cookbook/pull/608) @christianlupus
- More code styling, cleanup & minor bugfixes
  [#615](https://github.com/nextcloud/cookbook/pull/615) @seyfeb
- Avoid daily issues in personal forks due to missing secrets
  [#620](https://github.com/nextcloud/cookbook/pull/620) @christianlupus
- Avoid descending of CS_fixer into non-code folders
  [#621](https://github.com/nextcloud/cookbook/pull/621) @christianlupus
- Fixed compatiblity with Nextcloud 21
  [#605](https://github.com/nextcloud/cookbook/pull/605) @icewind1991

### Deprecated
- Obsolete routes to old user interface, see `appinfo/routes.php`
  [#580](https://github.com/nextcloud/cookbook/pull/580) @christianlupus

### Removed
- Dropped support for NC core version <= 18
  [#630](https://github.com/nextcloud/cookbook/pull/630) @christianlupus

## 0.8.1 - 2021-02-15

### Added
- Code style checker in Vue files
  [#581](https://github.com/nextcloud/cookbook/pull/581) @christianlupus

### Fixed
- Remove look-behind to support Safari users as well
  [#591](https://github.com/nextcloud/cookbook/pull/591) @christianlupus

## 0.8.0 - 2021-02-14

### Added
- Markdown rendering for Description
  [#381](https://github.com/nextcloud/cookbook/pull/381) @thembeat
- Changing category name for all recipes in a category
  [#555](https://github.com/nextcloud/cookbook/pull/555/) @seyfeb
- Functionality to reference other recipes by id in description, tools, ingredients, and instructions
  [#562](https://github.com/nextcloud/cookbook/pull/562/) @seyfeb
- Bundle Analyzer documentation
  [#573](https://github.com/nextcloud/cookbook/pull/573/) @seyfeb
- Added button to allow adding empty ingredient, instruction, and tool entries above existing ones in editor
  [#575](https://github.com/nextcloud/cookbook/pull/575/) @seyfeb

### Changed
- Using computed property in recipe view
  [#522](https://github.com/nextcloud/cookbook/pull/522/) @seyfeb
- Split off list/grid of recipes to separate Vue component
  [#526](https://github.com/nextcloud/cookbook/pull/526/) @seyfeb
- CSS Cleanup, removed central css styling
  [#528](https://github.com/nextcloud/cookbook/pull/528/) @seyfeb
- Timers are hidden when time is zero (prep, cook, total time)
  [#543](https://github.com/nextcloud/cookbook/pull/543/) @seyfeb
- Introduced left navigation pane visibility as Vuex state
  [#544](https://github.com/nextcloud/cookbook/pull/544/) @seyfeb
- Centralized some recipe tasks (create, update, delete)
  [#546](https://github.com/nextcloud/cookbook/pull/546/) @seyfeb
- Added icon for recipes in navigation pane, closes #550
  [#560](https://github.com/nextcloud/cookbook/pull/560/) @seyfeb
- Bumped @nextcloud/vue to 3.5.4
  [#561](https://github.com/nextcloud/cookbook/pull/561/) @seyfeb
- Bump webpack-merge from 4.2.2 to 5.7.3
  [#458](https://github.com/nextcloud/cookbook/pull/458/) @seyfeb
- Bump webpack-cli from 3.3.12 to 4.5.0
  [#565](https://github.com/nextcloud/cookbook/pull/565/)
- Enhanced testing interface
  [#564](https://github.com/nextcloud/cookbook/pull/564) @christianlupus
- Allow guest users to use the cookbook and avoid nextcloud exception handling
  [#506](https://github.com/nextcloud/cookbook/pull/506) @christianlupus

### Fixed
- Added some documentation how to install GH action generated builds
  [#538](https://github.com/nextcloud/cookbook/pull/538) @christianlupus
- Fixed problem where timers are not updated after saving recipe edits
  [#543](https://github.com/nextcloud/cookbook/pull/543/) @seyfeb
- Fixed overlapping misaligned navigation toggles (as in #534)
  [#544](https://github.com/nextcloud/cookbook/pull/544/) @seyfeb
- Refreshing left navigation pane after downloading recipe data, closes #465
  [#547](https://github.com/nextcloud/cookbook/pull/547/) @seyfeb
- Check for existing `@context` setting in json checker
  [#554](https://github.com/nextcloud/cookbook/pull/554) @christianlupus
- Introduced updating recipe directory to Vuex state, fixes #542
  [#546](https://github.com/nextcloud/cookbook/pull/546/) @seyfeb
- Push docker images for different PHP versions
  [#574](https://github.com/nextcloud/cookbook/pull/574) @christianlupus
- Enhanced the CI scripts to be more verbose regarding issues
  [#452](https://github.com/nextcloud/cookbook/pull/452) @christianlupus
- Code cleanup
  [#579](https://github.com/nextcloud/cookbook/pull/579) @christianlupus
- Added label to Dockerfile to be consistent with docker guidelines
  [#582](https://github.com/nextcloud/cookbook/pull/582) @christianlupus
- Corrected jekyll documentation
  [#584](https://github.com/nextcloud/cookbook/pull/584) @christianlupus

### Removed
- Removal of old contoller no longer in use
  [#536](https://github.com/nextcloud/cookbook/pull/536) @christianlupus

## 0.7.10 - 2021-01-16

### Fixed
- Replaced function calls only available in PHP 8 with generic ones
  [#524](https://github.com/nextcloud/cookbook/pull/524) @christianlupus

## 0.7.9 - 2021-01-15

### Changed
- Indentation of ingredients depends on existence of subgroups
  [#512](https://github.com/nextcloud/cookbook/pull/512/) @seyfeb
- Speed up index of recipes by using computed properties
  [#513](https://github.com/nextcloud/cookbook/pull/513) @christianlupus
- Central parsing of parameters for POST/PUT requests to simplify development
  [#518](https://github.com/nextcloud/cookbook/pull/518) @christianlupus
- Removed dependencies on the global jQuery
  [#497](https://github.com/nextcloud/cookbook/pull/497/) @seyfeb

### Fixed
- Fixed keywords of shared recipes counted multiple times, fixes #491
  [#493](https://github.com/nextcloud/cookbook/pull/493/) @seyfeb
- Added basic structure for documentation
  [#499](https://github.com/nextcloud/cookbook/pull/499) @christianlupus
- Make categories load recipes against
  [#500](https://github.com/nextcloud/cookbook/pull/500) @christianlupus
- Handle recipes without category well
  [#501](https://github.com/nextcloud/cookbook/pull/500) @christianlupus
- Allow to save recipes with custom image URLs
  [#505](https://github.com/nextcloud/cookbook/pull/505) @christianlupus
- Allow pasting of instructions without newline again
  [#503](https://github.com/nextcloud/cookbook/pull/503) @christianlupus
- Updated color and bullets in nutrition information, fixes #510
  [#511](https://github.com/nextcloud/cookbook/pull/511/) @seyfeb
- Update README with more clients
  [#457](https://github.com/nextcloud/cookbook/pull/457) @geeseven

## 0.7.8 - 2021-01-08

### Added
- Parse a textual yield field in an imported recipe to a certain degree
  [#327](https://github.com/nextcloud/cookbook/pull/327) @zwoabier
- Search and filter for recipes in the web interface
  [#318](https://github.com/nextcloud/cookbook/pull/318) @sam-19
- CI: Use github actions to check the latest head against unittests
  [#346](https://github.com/nextcloud/cookbook/pull/346) @christianlupus
- CI: Create source code packages for each commit
  [#346](https://github.com/nextcloud/cookbook/pull/346) @christianlupus
- Allow for inconsistent schema: Parse instructions as list of elements
  [#347](https://github.com/nextcloud/cookbook/pull/347) @victorjoos
- Show button to view all recipes without a category
  [#362](https://github.com/nextcloud/cookbook/pull/362/) @seyfeb
- Add a basic changelog to the repository
  [#366](https://github.com/nextcloud/cookbook/pull/366/) @christianlupus
- Enforce update of changelog through CI
  [#366](https://github.com/nextcloud/cookbook/pull/366/) @christianlupus
- Keyword cloud is displayed in recipe
  [#373](https://github.com/nextcloud/cookbook/pull/373/) @seyfeb
- Pasted content with newlines creates new input fields automatically for tools and ingredients in recipe editor
  [#379](https://github.com/nextcloud/cookbook/pull/379/) @seyfeb
- Selectable keywords for filtering in recipe lists
  [#375](https://github.com/nextcloud/cookbook/pull/375/) @seyfeb
- Service to handle schema.org JSON data in strings easier
  [#383](https://github.com/nextcloud/cookbook/pull/383/) @christianlupus
- Unit tests for JSON object service
  [#387](https://github.com/nextcloud/cookbook/pull/387) @TobiasMie
- PHP linter and style checker enabled
  [#390](https://github.com/nextcloud/cookbook/pull/390) @christianlupus
- Automatic deployment of new releases to the nextcloud app store
  [#433](https://github.com/nextcloud/cookbook/pull/433) @christianlupus
- Category and keyword selection from list of existing ones in recipe editor
  [#402](https://github.com/nextcloud/cookbook/pull/402/) @seyfeb
- Allow checking of ingredients in web UI
  [#393](https://github.com/nextcloud/cookbook/pull/393) @christianlupus
- Support for dateCreated and dateModified field of schema.org Recipe
  [#377](https://github.com/nextcloud/cookbook/pull/366/) @seyfeb
- Bundle-Analyzer and Optimization
  [#403](https://github.com/nextcloud/cookbook/pull/403) @thembeat
- Nutrition information display and editing
  [#416](https://github.com/nextcloud/cookbook/pull/416/) @seyfeb
- Asking user for confirmation when leaving recipe-editor form with changes
  [#464](https://github.com/nextcloud/cookbook/pull/464/) @seyfeb
- Exporting the maximal API endpoint version
  [#487](https://github.com/nextcloud/cookbook/pull/487) @christianlupus

### Changed
- Switch of project ownership to nextcloud organization in GitHub
- Change in issue management
- Changes to `.gitignore` file
- Translation issues
- Added available Android apps to README
- Update dev dependencies to recent phpunit to avoid warnings and issues
  [#376](https://github.com/nextcloud/cookbook/pull/376) @christianlupus
- Made the layout more responsive to shift the metadata right of the image in very wide screens
  [#349](https://github.com/nextcloud/cookbook/pull/349/) @christianlupus
- Optimization for SVG to reduce the file size
  [#404](https://github.com/nextcloud/cookbook/pull/404) @thembeat
- Replace Default Recipe-Thumb and Full Image with SVG
  [#418](https://github.com/nextcloud/cookbook/pull/418) @thembeat
- Enhance the CI tests and build valid dist tarballs during the CI runs
  [#435](https://github.com/nextcloud/cookbook/pull/435) @christianlupus
- Images in recipe list are lazily loaded
  [#413](https://github.com/nextcloud/cookbook/pull/413/) @seyfeb
- Improved keyword filtering in recipe lists
  [#408](https://github.com/nextcloud/cookbook/pull/408/) @seyfeb

### Fixed
- Add a min PHP restriction in the metadata
  [#282](https://github.com/nextcloud/cookbook/issues/282) @mrzapp
- Make the codebase consistent with the code standards of the main nextcloud team
  [#295](https://github.com/nextcloud/cookbook/pull/295) @rakekniven
- Improved tooltips of navigation
  [#317](https://github.com/nextcloud/cookbook/pull/317) @sam-19
- Optimize database request for faster access
  [#297](https://github.com/nextcloud/cookbook/pull/297) @christianlupus
- Ignore case during sorting of recipes
  [#333](https://github.com/nextcloud/cookbook/issues/333) @christianlupus
- CI: Repair codecov file paths for correct linkings
  [#348](https://github.com/nextcloud/cookbook/pull/348) @christianlupus
- Make project name compatible with composer 2.0
  [#352](https://github.com/nextcloud/cookbook/pull/352) @christianlupus
- Compress nextcloud logs in case of HTML parsing errors during import
  [#350](https://github.com/nextcloud/cookbook/pull/350) @maxammann
- Make complete sentence in transifex translation from parts
  [#358](https://github.com/nextcloud/cookbook/pull/358) @christianlupus
- Avoid recipe are no longer reachable when user changes locales
  [#371](https://github.com/nextcloud/cookbook/pull/371) @christianlupus
- Hide tooltips in printouts
  [#343](https://github.com/nextcloud/cookbook/pull/343/) @christianlupus
- Creating new recipe not possible due to null reference
  [#378](https://github.com/nextcloud/cookbook/pull/378/) @seyfeb
- Reenabling CI testing with current xdebug 3
  [#417](https://github.com/nextcloud/cookbook/pull/417/) @christianlupus
- Corrected code style in appinfo path
  [#427](https://github.com/nextcloud/cookbook/pull/427) @christianlupus
- Clear filtered keywords when changing the route, fixes #425
  [#426](https://github.com/nextcloud/cookbook/pull/426/) @seyfeb
- Removed typo introduced during refactory cycles
  [#434](https://github.com/nextcloud/cookbook/pull/434) @christianlupus
- Update dependency on code style to version 0.4.x
  [#437](https://github.com/nextcloud/cookbook/pull/437) @christianlupus
- Corrected bugs in CI system
  [#447](https://github.com/nextcloud/cookbook/pull/447) @christianlupus
- Recipe-editing Vue components are not tightly coupled anymore
  [#386](https://github.com/nextcloud/cookbook/pull/386/) @seyfeb
- Fixed trying to remove already removed img DOM nodes in image lazyloading, fixes #462
  [#463](https://github.com/nextcloud/cookbook/pull/463/) @seyfeb
- Fixed cooking time being removed if recipe is saved, fixes #472
  [#473](https://github.com/nextcloud/cookbook/pull/473/) @seyfeb
- Remove keywords from database when a recipe is removed
  [#478](https://github.com/nextcloud/cookbook/pull/478) @christianlupus
- Correct CI to allow creation of releases
  [#482](https://github.com/nextcloud/cookbook/pull/482) @christianlupus
- New version as reported in the API should be saved in the MainController file and thus checked in
  [#488](https://github.com/nextcloud/cookbook/pull/488) @christianlupus

### Removed
- Travis build system
- Support for PHP 7.2
- Removed info button (not) showing the last update time from settings menu, fixes #279
  [#477](https://github.com/nextcloud/cookbook/pull/477/) @seyfeb



## 0.7.7 - 2020-12-10

### Fixed
- Increase version compatibility to nextcloud 20 @mrzapp


## 0.7.6 - 2020-06-27

### Added
- Allow forward slashes in ingredients
  [#272](https://github.com/nextcloud/cookbook/pull/272) @timandrews335

### Fixed
- Swapping ingredients and instructions cause items been deleted
  [#278](https://github.com/nextcloud/cookbook/pull/278) @sam-19

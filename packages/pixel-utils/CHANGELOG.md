# Changelog

## [2.0.0-next.5](https://github.com/fuf-stack/pixels/compare/pixel-utils-v2.0.0-next.4...pixel-utils-v2.0.0-next.5) (2026-12-07)


### Bug Fixes

* **deps:** update dependency tailwind-merge to v3.7.1 ([#2037](https://github.com/fuf-stack/pixels/issues/2037)) ([89ae4e7](https://github.com/fuf-stack/pixels/commit/89ae4e7066d4024e18188b3071f5087fbbe6fa2c))

## [2.0.0-next.4](https://github.com/fuf-stack/pixels/compare/pixel-utils-v2.0.0-next.3...pixel-utils-v2.0.0-next.4) (2026-12-02)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @fuf-stack/pixels-theme bumped to 1.0.0-next.2

## [2.0.0-next.3](https://github.com/fuf-stack/pixels/compare/pixel-utils-v2.0.0-next.2...pixel-utils-v2.0.0-next.3) (2026-11-27)


### Features

* **pixels-theme:** derive class merging from the project's Tailwind theme ([a0c7413](https://github.com/fuf-stack/pixels/commit/a0c74136be6468837d204e8c7ea06048fdf54675))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @fuf-stack/pixels-theme bumped to 1.0.0-next.1

## [2.0.0-next.2](https://github.com/fuf-stack/pixels/compare/pixel-utils-v2.0.0-next.1...pixel-utils-v2.0.0-next.2) (2026-11-23)


### Features

* **uniform:** add FieldReset with changed-only submission ([3c1016a](https://github.com/fuf-stack/pixels/commit/3c1016a0ffbe5cf67bf33f39325ace640bf0772f))

## [2.0.0-next.1](https://github.com/fuf-stack/pixels/compare/pixel-utils-v2.0.0-next.0...pixel-utils-v2.0.0-next.1) (2026-10-25)


### ⚠ BREAKING CHANGES

* Remove the pixel-utils heroui export and public Uniform useInput, useUniformField and useUniformFieldArray hook exports. Applications must import pixel-utils/tokens.css, configure Tailwind source scanning and replace custom --heroui-* variables with --pixel-* variables. Custom fields must migrate to the supported controller and form-context APIs. Selectors targeting removed internal markup or state attributes must migrate to the documented slots and supported attributes.

### Features

* replace HeroUI with owned components and Tailwind 4 styling ([df27899](https://github.com/fuf-stack/pixels/commit/df27899a1675df276d40bebc7ae745e3dc31be5a))


### Bug Fixes

* **release:** merge main into next and repair prerelease bootstrap ([3bb219d](https://github.com/fuf-stack/pixels/commit/3bb219d42bbba9bdff8612e27209d142ff26ca63))

## [1.5.1](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.5.0...pixel-utils-v1.5.1) (2026-12-07)


### Bug Fixes

* **deps:** update dependency tailwind-merge to v3.7.1 ([#2037](https://github.com/fuf-stack/pixels/issues/2037)) ([89ae4e7](https://github.com/fuf-stack/pixels/commit/89ae4e7066d4024e18188b3071f5087fbbe6fa2c))

## [1.5.0](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.4.1...pixel-utils-v1.5.0) (2026-11-18)


### Features

* **uniform:** add FieldReset with changed-only submission ([3c1016a](https://github.com/fuf-stack/pixels/commit/3c1016a0ffbe5cf67bf33f39325ace640bf0772f))

## [1.4.1](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.4.0...pixel-utils-v1.4.1) (2026-10-19)


### Bug Fixes

* **deps:** update dependency tailwind-merge to v3.7.0 ([#1904](https://github.com/fuf-stack/pixels/issues/1904)) ([769a266](https://github.com/fuf-stack/pixels/commit/769a2667fe53a81799249e8d8507994f4f900ecd))

## [1.4.0](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.3.2...pixel-utils-v1.4.0) (2026-07-17)


### Features

* build esm only, no cjs anymore ([7856711](https://github.com/fuf-stack/pixels/commit/78567111820395bb9b0017c04820e0c8efea0e9f))

## [1.3.2](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.3.1...pixel-utils-v1.3.2) (2026-06-04)


### Bug Fixes

* reformat some code ([f40f4b0](https://github.com/fuf-stack/pixels/commit/f40f4b05a9eb03baf0b1dc972425e79a4cfe0db2))

## [1.3.1](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.3.0...pixel-utils-v1.3.1) (2026-06-04)


### Bug Fixes

* add shared dep-bundled dts config and annotate buttonVariants for portable types ([ab3e5d6](https://github.com/fuf-stack/pixels/commit/ab3e5d66fbf84324dd20ecc4db0b097ed1a80e44))

## [1.3.0](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.2.0...pixel-utils-v1.3.0) (2026-05-21)


### Features

* upgrade to typescript v6 ([ca06ae3](https://github.com/fuf-stack/pixels/commit/ca06ae3de100d5521c693ffbc669b88f964e568e))


### Bug Fixes

* **deps:** update [@heroui](https://github.com/heroui) monorepo ([f323f7b](https://github.com/fuf-stack/pixels/commit/f323f7b28e35084f6812c6cd93c77efb76faa912))
* **deps:** update [@heroui](https://github.com/heroui) monorepo ([71b7728](https://github.com/fuf-stack/pixels/commit/71b772808415943b7fe85bafc49b29e29335be60))
* **pixel-utils:** fix version tv conflict in repo with overrides ([580ea8b](https://github.com/fuf-stack/pixels/commit/580ea8b2159a450c7b0759326cfedf6a0fb34db5))

## [1.2.0](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.1.1...pixel-utils-v1.2.0) (2026-04-13)


### Features

* **pixel-utils:** add proseTwMerge and prose-aware cn for @tailwindcss/typography support ([f109297](https://github.com/fuf-stack/pixels/commit/f109297a0aa0049e8d03d22f9d2aa239e0691084))
* **pixels:** replace color prop with unified variant prop ([a4fa20a](https://github.com/fuf-stack/pixels/commit/a4fa20a9a3f1ea1910a410bbc976894d839520f6))

## [1.1.1](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.1.0...pixel-utils-v1.1.1) (2026-01-20)


### Bug Fixes

* **pixel-utils:** use tsup for bundling again ([1608d14](https://github.com/fuf-stack/pixels/commit/1608d145e73c75ccb336e84251fa89778942785d))

## [1.1.0](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.0.6...pixel-utils-v1.1.0) (2025-12-16)


### Features

* use tsdown for bundling ([7a701c4](https://github.com/fuf-stack/pixels/commit/7a701c4eaa3601a438487b2e89bcb682381f4157))

## [1.0.6](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.0.5...pixel-utils-v1.0.6) (2025-11-11)


### Bug Fixes

* **pixel-utils,pixels,uniform:** move isTestEnvironment to pixel-utils ([de06d9f](https://github.com/fuf-stack/pixels/commit/de06d9f460eab9c354aa10487d3181e97b5e71c4))

## [1.0.5](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.0.4...pixel-utils-v1.0.5) (2025-09-16)


### Bug Fixes

* **pixels:** fix Button extend by using same tailwind-merge and tailwind-variants version of theme ([8fb3a2b](https://github.com/fuf-stack/pixels/commit/8fb3a2ba0b69b00e28d4267113f48c80d299189d))

## [1.0.4](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.0.3...pixel-utils-v1.0.4) (2025-09-16)


### Bug Fixes

* **deps:** update dependency tailwind-variants to v3.1.0 ([#1139](https://github.com/fuf-stack/pixels/issues/1139)) ([f913987](https://github.com/fuf-stack/pixels/commit/f9139872b161d2adee88e428985952f614a0cb94))
* **deps:** update dependency tailwind-variants to v3.1.1 ([#1160](https://github.com/fuf-stack/pixels/issues/1160)) ([ebb996c](https://github.com/fuf-stack/pixels/commit/ebb996c589c435fc209c0d14e840f910e39d2c39))
* **pixels:** fix Button extend by using same tailwind-merge and tailwind-variants version of theme ([8fb3a2b](https://github.com/fuf-stack/pixels/commit/8fb3a2ba0b69b00e28d4267113f48c80d299189d))

## [1.0.4](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.0.3...pixel-utils-v1.0.4) (2025-09-09)


### Bug Fixes

* **deps:** update dependency tailwind-variants to v3.1.0 ([#1139](https://github.com/fuf-stack/pixels/issues/1139)) ([f913987](https://github.com/fuf-stack/pixels/commit/f9139872b161d2adee88e428985952f614a0cb94))
* **deps:** update dependency tailwind-variants to v3.1.1 ([#1160](https://github.com/fuf-stack/pixels/issues/1160)) ([ebb996c](https://github.com/fuf-stack/pixels/commit/ebb996c589c435fc209c0d14e840f910e39d2c39))

## [1.0.3](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.0.2...pixel-utils-v1.0.3) (2025-08-25)


### Bug Fixes

* **deps:** update [@heroui](https://github.com/heroui) monorepo ([6c87cb7](https://github.com/fuf-stack/pixels/commit/6c87cb7342ff1f5d50478edb9376b24c73aa0ec1))

## [1.0.2](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.0.1...pixel-utils-v1.0.2) (2025-08-25)

### Bug Fixes

- **deps:** update dependency tailwind-variants to v3 ([3bdb2f5](https://github.com/fuf-stack/pixels/commit/3bdb2f51e3be2311fdf9df92811717d028f42397))
- **deps:** update dependency tailwind-variants to v3 ([89d6a33](https://github.com/fuf-stack/pixels/commit/89d6a334a86906224f79fc267d5e99f062c63fc3))

## [1.0.1](https://github.com/fuf-stack/pixels/compare/pixel-utils-v1.0.0...pixel-utils-v1.0.1) (2025-07-18)

### Bug Fixes

- **pixel-motion,pixel-utils,pixels,uniform:** add repo config package to workspace only ([ad43c19](https://github.com/fuf-stack/pixels/commit/ad43c1946b0ef8484e4dfe72737a06735dd2bb17))

## [1.0.0](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.5.5...pixel-utils-v1.0.0) (2025-07-17)

### ⚠ BREAKING CHANGES

- **pixel-utils,pixels,uniform:** migrate to tailwind v4 + heroui v2.8.0

### Features

- **pixel-utils,pixels,uniform:** migrate to tailwind v4 + heroui v2.8.0 ([362a417](https://github.com/fuf-stack/pixels/commit/362a417f5cab6382796f91dc4d11a599b61b354e))

## [0.5.5](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.5.4...pixel-utils-v0.5.5) (2025-06-24)

### Bug Fixes

- **uniform:** bump version ([9b96e5c](https://github.com/fuf-stack/pixels/commit/9b96e5cc2cab72cbd71f6a1354ef1c7111bf92cb))
- **uniform:** fix element style of FieldArray + fix testId generation ([36666ac](https://github.com/fuf-stack/pixels/commit/36666ac0e149a458561d430f4dd2e3b82b32a599))

## [0.5.4](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.5.3...pixel-utils-v0.5.4) (2025-04-23)

### Bug Fixes

- **uniform:** version bump only ([da5b132](https://github.com/fuf-stack/pixels/commit/da5b13241beb7ccfadecaa5ec9b958d4fc4e7ba7))

## [0.5.3](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.5.2...pixel-utils-v0.5.3) (2025-04-16)

### Bug Fixes

- **deps:** update [@heroui](https://github.com/heroui) monorepo ([1408d98](https://github.com/fuf-stack/pixels/commit/1408d98b831a17e833634dca1ff1bdd7f60bd1f9))
- **deps:** update [@heroui](https://github.com/heroui) monorepo ([4c481ac](https://github.com/fuf-stack/pixels/commit/4c481ac4a5aecce6e834768a957c3ebecc8b6e7d))

## [0.5.2](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.5.1...pixel-utils-v0.5.2) (2025-03-26)

### Bug Fixes

- **deps:** update [@heroui](https://github.com/heroui) monorepo ([4ce4270](https://github.com/fuf-stack/pixels/commit/4ce4270fbcd923be29c93f74534924a0ca5bd8d8))
- **deps:** update [@heroui](https://github.com/heroui) monorepo ([f2ce15c](https://github.com/fuf-stack/pixels/commit/f2ce15cb0a353fbf9923eee58787bbdff02d2b2f))

## [0.5.1](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.5.0...pixel-utils-v0.5.1) (2025-02-28)

### Bug Fixes

- **deps:** update [@heroui](https://github.com/heroui) monorepo ([299f66e](https://github.com/fuf-stack/pixels/commit/299f66efad44c85ee157053b12a56245b96b2bf0))

## [0.5.0](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.4.3...pixel-utils-v0.5.0) (2025-01-22)

### Features

- **tailwind-config,pixels,uniform,pixel-utils:** migrate nextUI to heroUI ([1cb768e](https://github.com/fuf-stack/pixels/commit/1cb768e83f8a2c8589c81886d6f8065b239f855b))

### Bug Fixes

- **deps:** update [@nextui](https://github.com/nextui) monorepo ([#661](https://github.com/fuf-stack/pixels/issues/661)) ([adcf767](https://github.com/fuf-stack/pixels/commit/adcf767ab176a2345f969641c398601a76368c9d))
- **deps:** update dependency tailwind-variants to v0.3.1 ([#701](https://github.com/fuf-stack/pixels/issues/701)) ([fc5a945](https://github.com/fuf-stack/pixels/commit/fc5a94553e6153d62f492ea75b36203b95edef30))
- **pixel-utils:** move slugify from uniform to pixel-utils package ([d60e06e](https://github.com/fuf-stack/pixels/commit/d60e06e4ea43614ac2166fbb1e91331a27b67906))

## [0.4.3](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.4.2...pixel-utils-v0.4.3) (2024-12-29)

### Bug Fixes

- **deps:** update [@nextui](https://github.com/nextui) monorepo ([#647](https://github.com/fuf-stack/pixels/issues/647)) ([aaa6914](https://github.com/fuf-stack/pixels/commit/aaa69144cd2d0fd4b22b6b03f632f2fdc8dbe1cf))
- **deps:** update dependency tailwind-merge to v2.6.0 ([#646](https://github.com/fuf-stack/pixels/issues/646)) ([17ed278](https://github.com/fuf-stack/pixels/commit/17ed2788e40c8776ea805794ef03895f5ab5ba06))
- **uniform:** more refactoring and fixes for FieldArray ([b8514fa](https://github.com/fuf-stack/pixels/commit/b8514fa7833aa09bc9da91abf98e18186d3e0fb3))
- **uniform:** some tailwind variants refactoring of FieldArray ([96a135b](https://github.com/fuf-stack/pixels/commit/96a135bc5a6d169a4d0da2421fb8b2b4987f698b))

## [0.4.2](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.4.1...pixel-utils-v0.4.2) (2024-12-10)

### Bug Fixes

- **deps:** update [@nextui](https://github.com/nextui) monorepo ([f791491](https://github.com/fuf-stack/pixels/commit/f791491ded1ef916323e4e4560b0b0ed69801021))
- **pixels,uniform:** update nextui to latest + update snapshots ([a55a0f1](https://github.com/fuf-stack/pixels/commit/a55a0f12375a61d67a67df5833712fcdf0f89cb2))

## [0.4.1](https://github.com/fuf-stack/pixels/compare/pixel-utils-v0.4.0...pixel-utils-v0.4.1) (2024-11-27)

### Bug Fixes

- **deps:** update dependency tailwind-merge to v2.5.5 ([#530](https://github.com/fuf-stack/pixels/issues/530)) ([7fafba4](https://github.com/fuf-stack/pixels/commit/7fafba41cc4ea7089bcbb6c4f582756b9699b6b6))
- **uniform:** update @dnd-kit/core to v6.2.0 + update snapshots ([c696723](https://github.com/fuf-stack/pixels/commit/c69672378df5a3a6889c05329dda83a56fe04a61))

## [0.4.0](https://github.com/fuf-stack/uniform/compare/pixel-utils-v0.3.2...pixel-utils-v0.4.0) (2024-11-19)

### Features

- **pixel-utils:** add support for string arrays for slots ([c3a302b](https://github.com/fuf-stack/uniform/commit/c3a302be3be6076571885b7d9239e41805e66b05))
- **pixel-utils:** fix types of tv helpers ([2a88a80](https://github.com/fuf-stack/uniform/commit/2a88a807e01049a5b9e6be7aaf47d6e4cb7d3886))

## [0.3.2](https://github.com/fuf-stack/uniform/compare/pixel-utils-v0.3.1...pixel-utils-v0.3.2) (2024-11-19)

### Bug Fixes

- **deps:** update dependency tailwind-variants to v0.3.0 ([#508](https://github.com/fuf-stack/uniform/issues/508)) ([d1f9c6a](https://github.com/fuf-stack/uniform/commit/d1f9c6a2bb03472983028b9a5400dcdf1728c0e2))

## [0.3.1](https://github.com/fuf-stack/uniform/compare/pixel-utils-v0.3.0...pixel-utils-v0.3.1) (2024-10-21)

### Bug Fixes

- **deps:** update dependency tailwind-merge to v2.5.4 ([02b2a2c](https://github.com/fuf-stack/uniform/commit/02b2a2cb3c6cf37c18d3bae2c14efa90be0e9e10))

## [0.3.0](https://github.com/fuf-stack/uniform/compare/pixel-utils-v0.2.0...pixel-utils-v0.3.0) (2024-10-06)

### Features

- **pixel-utils:** add tw merge to cn + add tests ([81577c4](https://github.com/fuf-stack/uniform/commit/81577c449c5834ffdadf3ba5dc01d8c78c229020))

## [0.2.0](https://github.com/fuf-stack/uniform/compare/pixel-utils-v0.1.1...pixel-utils-v0.2.0) (2024-10-06)

### Features

- **pixel-motion:** add inital package based in framer-motion ([f26b490](https://github.com/fuf-stack/uniform/commit/f26b490cdd1441575e4d9c6ddaaed8210451e7c5))

## [0.1.1](https://github.com/fuf-stack/uniform/compare/pixel-utils-v0.1.0...pixel-utils-v0.1.1) (2024-10-06)

### Bug Fixes

- **deps:** update nextui monorepo ([6367697](https://github.com/fuf-stack/uniform/commit/6367697e77c933d020edff52b98f533cec1c8520))

## [0.1.0](https://github.com/fuf-stack/uniform/compare/pixel-utils-v0.0.2...pixel-utils-v0.1.0) (2024-07-11)

### Features

- **uniform:** add initial Select component ([#272](https://github.com/fuf-stack/uniform/issues/272)) ([9563809](https://github.com/fuf-stack/uniform/commit/95638095a7b9e25f191e4455ec35947510c17251))

### Bug Fixes

- **veto:** fix ts return type of refineArray ([83e2052](https://github.com/fuf-stack/uniform/commit/83e2052d851dae9098c737a89aa186bd360463e1))

## [0.0.2](https://github.com/fuf-stack/uniform/compare/pixel-utils-v0.0.1...pixel-utils-v0.0.2) (2024-07-08)

### Bug Fixes

- fix repo urls ([fc79102](https://github.com/fuf-stack/uniform/commit/fc791022cf9bdc72234f6e16013bcc0aa382f174))
- fix repository urls ([7d39c94](https://github.com/fuf-stack/uniform/commit/7d39c94bc3b73dd8820024db3ec6b131d9970f54))

## 0.0.1 (2024-06-05)

### Features

- **pixel-utils:** add initial package ([e09d5a2](https://github.com/fuf-stack/uniform/commit/e09d5a2f1092f5a0f7bb006eac332a5cb38d1fd9))

# Changelog

## [2.0.0-next.8](https://github.com/fuf-stack/pixels/compare/pixels-v2.0.0-next.7...pixels-v2.0.0-next.8) (2026-12-09)


### Bug Fixes

* **pixels:** treat null Accordion keys like omitted keys ([311a0f8](https://github.com/fuf-stack/pixels/commit/311a0f82fd62265bf76a2a52a6a95f24754cae2b))

## [2.0.0-next.7](https://github.com/fuf-stack/pixels/compare/pixels-v2.0.0-next.6...pixels-v2.0.0-next.7) (2026-12-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.5

## [2.0.0-next.6](https://github.com/fuf-stack/pixels/compare/pixels-v2.0.0-next.5...pixels-v2.0.0-next.6) (2026-12-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.4

## [2.0.0-next.5](https://github.com/fuf-stack/pixels/compare/pixels-v2.0.0-next.4...pixels-v2.0.0-next.5) (2026-11-27)


### Features

* **pixels-theme:** derive class merging from the project's Tailwind theme ([a0c7413](https://github.com/fuf-stack/pixels/commit/a0c74136be6468837d204e8c7ea06048fdf54675))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.3

## [2.0.0-next.4](https://github.com/fuf-stack/pixels/compare/pixels-v2.0.0-next.3...pixels-v2.0.0-next.4) (2026-11-23)


### Bug Fixes

* **pixels:** open tooltips on non-interactive trigger content ([e35bcdf](https://github.com/fuf-stack/pixels/commit/e35bcdffa093f09c5a6d26e17c5736db848a0d93))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.2

## [2.0.0-next.3](https://github.com/fuf-stack/pixels/compare/pixels-v2.0.0-next.2...pixels-v2.0.0-next.3) (2026-11-23)


### ⚠ BREAKING CHANGES

* Remove the pixel-utils heroui export and public Uniform useInput, useUniformField and useUniformFieldArray hook exports. Applications must import pixel-utils/tokens.css, configure Tailwind source scanning and replace custom --heroui-* variables with --pixel-* variables. Custom fields must migrate to the supported controller and form-context APIs. Selectors targeting removed internal markup or state attributes must migrate to the documented slots and supported attributes.

### Features

* **pixels:** close all toasts when toast.close() has no id ([b95360a](https://github.com/fuf-stack/pixels/commit/b95360ad8d984b660c45fabf395f199eda53c141))
* replace HeroUI with owned components and Tailwind 4 styling ([df27899](https://github.com/fuf-stack/pixels/commit/df27899a1675df276d40bebc7ae745e3dc31be5a))


### Bug Fixes

* **deps:** update dependency sonner to v2.0.8 ([9c11a80](https://github.com/fuf-stack/pixels/commit/9c11a80b9dda79f0b155e71a290c5012ae30909f))
* **deps:** update dependency sonner to v2.0.8 ([9a3b672](https://github.com/fuf-stack/pixels/commit/9a3b6726291d77eb2fecd0af4384f0cb0d43a084))
* **release:** merge main into next and repair prerelease bootstrap ([3bb219d](https://github.com/fuf-stack/pixels/commit/3bb219d42bbba9bdff8612e27209d142ff26ca63))

## [2.0.0-next.2](https://github.com/fuf-stack/pixels/compare/pixels-v2.0.0-next.1...pixels-v2.0.0-next.2) (2026-11-13)


### Features

* **pixels:** close all toasts when toast.close() has no id ([b95360a](https://github.com/fuf-stack/pixels/commit/b95360ad8d984b660c45fabf395f199eda53c141))


### Bug Fixes

* **deps:** update dependency sonner to v2.0.8 ([9c11a80](https://github.com/fuf-stack/pixels/commit/9c11a80b9dda79f0b155e71a290c5012ae30909f))
* **deps:** update dependency sonner to v2.0.8 ([9a3b672](https://github.com/fuf-stack/pixels/commit/9a3b6726291d77eb2fecd0af4384f0cb0d43a084))

## [2.0.0-next.1](https://github.com/fuf-stack/pixels/compare/pixels-v2.0.0-next.0...pixels-v2.0.0-next.1) (2026-10-25)


### ⚠ BREAKING CHANGES

* Remove the pixel-utils heroui export and public Uniform useInput, useUniformField and useUniformFieldArray hook exports. Applications must import pixel-utils/tokens.css, configure Tailwind source scanning and replace custom --heroui-* variables with --pixel-* variables. Custom fields must migrate to the supported controller and form-context APIs. Selectors targeting removed internal markup or state attributes must migrate to the documented slots and supported attributes.

### Features

* replace HeroUI with owned components and Tailwind 4 styling ([df27899](https://github.com/fuf-stack/pixels/commit/df27899a1675df276d40bebc7ae745e3dc31be5a))


### Bug Fixes

* **release:** merge main into next and repair prerelease bootstrap ([3bb219d](https://github.com/fuf-stack/pixels/commit/3bb219d42bbba9bdff8612e27209d142ff26ca63))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 2.0.0-next.1
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.1

## [1.15.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.15.1...pixels-v1.15.2) (2026-12-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.5.1

## [1.15.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.15.0...pixels-v1.15.1) (2026-11-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.5.0

## [1.15.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.14.1...pixels-v1.15.0) (2026-11-13)


### Features

* **pixels:** close all toasts when toast.close() has no id ([b95360a](https://github.com/fuf-stack/pixels/commit/b95360ad8d984b660c45fabf395f199eda53c141))


### Bug Fixes

* **deps:** update dependency sonner to v2.0.8 ([9c11a80](https://github.com/fuf-stack/pixels/commit/9c11a80b9dda79f0b155e71a290c5012ae30909f))
* **deps:** update dependency sonner to v2.0.8 ([9a3b672](https://github.com/fuf-stack/pixels/commit/9a3b6726291d77eb2fecd0af4384f0cb0d43a084))

## [1.14.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.14.0...pixels-v1.14.1) (2026-10-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.4.1

## [1.14.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.13.2...pixels-v1.14.0) (2026-10-14)


### Features

* expand verification and contribution tooling ([cf200f0](https://github.com/fuf-stack/pixels/commit/cf200f0f6985e010b34b81eed494356c27099d55))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.4.0

## [1.13.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.13.1...pixels-v1.13.2) (2026-08-13)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.43.0 ([#1833](https://github.com/fuf-stack/pixels/issues/1833)) ([ab240cf](https://github.com/fuf-stack/pixels/commit/ab240cf6e906f7d7fb4d868372144cbfef92478f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.3.2

## [1.13.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.13.0...pixels-v1.13.1) (2026-07-29)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.42.2 ([#1785](https://github.com/fuf-stack/pixels/issues/1785)) ([24c1f81](https://github.com/fuf-stack/pixels/commit/24c1f814c54aa84e470c096bd89574c977242632))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.3.1

## [1.13.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.12.1...pixels-v1.13.0) (2026-07-17)


### Features

* build esm only, no cjs anymore ([7856711](https://github.com/fuf-stack/pixels/commit/78567111820395bb9b0017c04820e0c8efea0e9f))


### Bug Fixes

* **deps:** update dependency react-icons to v5.7.0 ([#1769](https://github.com/fuf-stack/pixels/issues/1769)) ([22db442](https://github.com/fuf-stack/pixels/commit/22db442b51cb3de20cf9962a619c7872019a842d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.3.0
    * @fuf-stack/pixel-utils bumped to 1.4.0

## [1.12.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.12.0...pixels-v1.12.1) (2026-07-16)


### Bug Fixes

* **pixels:** ship Json CSS as Json.styles.css ([bbd1c63](https://github.com/fuf-stack/pixels/commit/bbd1c63f7d6e15e61e21e8982b57666a1042484a))

## [1.12.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.8...pixels-v1.12.0) (2026-07-05)


### Features

* **megapixels,pixels:** add DataTable component ([e3077cb](https://github.com/fuf-stack/pixels/commit/e3077cb907a9776f76c5cf398d5067fdfacceb3f))
* **pixels,megapixels:** integrate ScrollShadow with virtualized infinite scroll ([2618186](https://github.com/fuf-stack/pixels/commit/26181865a55c33e212af123c7b0aefc6f5dd940d))

## [1.11.8](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.7...pixels-v1.11.8) (2026-06-30)


### Bug Fixes

* **pixels:** bump version ([f93a820](https://github.com/fuf-stack/pixels/commit/f93a8204ba2902d0a4aa5ae6b07fbcaf8c8a8211))

## [1.11.7](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.6...pixels-v1.11.7) (2026-06-26)


### Bug Fixes

* **pixels:** bump versions ([c566f19](https://github.com/fuf-stack/pixels/commit/c566f19b79eab90a4f48274fed6fe4a5dbfd7621))

## [1.11.6](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.5...pixels-v1.11.6) (2026-06-26)


### Bug Fixes

* **pixels:** bump versions ([74adb0e](https://github.com/fuf-stack/pixels/commit/74adb0e7443486d445a59b0fcbd5bd3a72914b29))

## [1.11.5](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.4...pixels-v1.11.5) (2026-06-25)


### Bug Fixes

* **pixels:** mark Toaster as react-aria top layer so toasts work over modals ([4c76058](https://github.com/fuf-stack/pixels/commit/4c76058c9f0f7fe928f39a79b67e116520ab0fd3))

## [1.11.4](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.3...pixels-v1.11.4) (2026-06-06)


### Bug Fixes

* **pixels:** some Alert and Toast style fixes ([26f8115](https://github.com/fuf-stack/pixels/commit/26f81157d3a535442504a2ffd749fbb2b6a02e46))

## [1.11.3](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.2...pixels-v1.11.3) (2026-06-06)


### Bug Fixes

* **pixels:** fix Alert default style ([2028f43](https://github.com/fuf-stack/pixels/commit/2028f43b85ed4cdde979cecb9c7d3719a9b4d770))
* **pixels:** fix toast snap ([d60bedb](https://github.com/fuf-stack/pixels/commit/d60bedb9aec6f2106de729a997604d254bb8430e))
* **pixels:** improve Alert styles and stories ([d0aec48](https://github.com/fuf-stack/pixels/commit/d0aec4811477fd1852da3d7226dd88b324214b39))

## [1.11.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.1...pixels-v1.11.2) (2026-06-04)


### Bug Fixes

* **pixels:** resolve react-hooks lint issues in Drawer story and Json renderer ([d807dd6](https://github.com/fuf-stack/pixels/commit/d807dd6e21b8b05a6a75c0f2e85d0ac44f75654e))
* reformat some code ([f40f4b0](https://github.com/fuf-stack/pixels/commit/f40f4b05a9eb03baf0b1dc972425e79a4cfe0db2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.3.2

## [1.11.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.11.0...pixels-v1.11.1) (2026-06-04)


### Bug Fixes

* add shared dep-bundled dts config and annotate buttonVariants for portable types ([ab3e5d6](https://github.com/fuf-stack/pixels/commit/ab3e5d66fbf84324dd20ecc4db0b097ed1a80e44))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.2.2
    * @fuf-stack/pixel-utils bumped to 1.3.1

## [1.11.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.10.2...pixels-v1.11.0) (2026-06-03)


### Features

* **pixels:** add modal store and ModalHost ([f97ade3](https://github.com/fuf-stack/pixels/commit/f97ade3d53f01d31d2f7c0b33d34aac7a7253c57))
* **pixels:** apply Toaster width to custom toasts ([9fd125d](https://github.com/fuf-stack/pixels/commit/9fd125d10355112da0c4eca38e57ecd853227ee5))


### Bug Fixes

* **pixels:** align Alert description colors ([eab3648](https://github.com/fuf-stack/pixels/commit/eab3648b207af68e188c3c2d4a882983bdaab78e))

## [1.10.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.10.1...pixels-v1.10.2) (2026-06-01)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.40.0 ([#1688](https://github.com/fuf-stack/pixels/issues/1688)) ([da9e77d](https://github.com/fuf-stack/pixels/commit/da9e77db6c630dd0484aaf344929bc7803cca5c6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.2.1

## [1.10.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.10.0...pixels-v1.10.1) (2026-05-26)


### Bug Fixes

* **pixels:** document temporary CJS theme shim for Json ([3ae350d](https://github.com/fuf-stack/pixels/commit/3ae350dd1a0a5ab7857ffafd1a68420173c6e010))

## [1.10.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.9.0...pixels-v1.10.0) (2026-05-21)


### Features

* **pixels:** bundle package with tsdown ([97f8b67](https://github.com/fuf-stack/pixels/commit/97f8b67f6c92d5e91427b65a90c58101f4c3358e))
* upgrade to typescript v6 ([ca06ae3](https://github.com/fuf-stack/pixels/commit/ca06ae3de100d5521c693ffbc669b88f964e568e))


### Bug Fixes

* **deps:** update [@heroui](https://github.com/heroui) monorepo ([f323f7b](https://github.com/fuf-stack/pixels/commit/f323f7b28e35084f6812c6cd93c77efb76faa912))
* **deps:** update [@heroui](https://github.com/heroui) monorepo ([71b7728](https://github.com/fuf-stack/pixels/commit/71b772808415943b7fe85bafc49b29e29335be60))
* **pixels,uniform:** update all snaps after new hero version ([7fd3ecb](https://github.com/fuf-stack/pixels/commit/7fd3ecb745ad17a636b62bcdfbcd6e9b000feb1d))
* **pixels:** fix snaps after @uiw/react-json-view update ([3fe2b26](https://github.com/fuf-stack/pixels/commit/3fe2b26a57269cfb6ea9770c8f072670072a291a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.3.0

## [1.9.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.8.0...pixels-v1.9.0) (2026-04-13)


### Features

* **pixels:** replace color prop with unified variant prop ([a4fa20a](https://github.com/fuf-stack/pixels/commit/a4fa20a9a3f1ea1910a410bbc976894d839520f6))


### Bug Fixes

* **deps:** update dependency framer-motion to v12.29.2 ([#1512](https://github.com/fuf-stack/pixels/issues/1512)) ([22f3588](https://github.com/fuf-stack/pixels/commit/22f3588488d5710891032c163e9e12d8abf3a423))
* **deps:** update dependency framer-motion to v12.33.0 ([#1533](https://github.com/fuf-stack/pixels/issues/1533)) ([c0f84ec](https://github.com/fuf-stack/pixels/commit/c0f84eced1dcd64f70348cd579a891cf1c6caa4a))
* **deps:** update dependency framer-motion to v12.34.0 ([#1540](https://github.com/fuf-stack/pixels/issues/1540)) ([81a892f](https://github.com/fuf-stack/pixels/commit/81a892fa247adbd4ae6c97d376a5ba1811ed4851))
* **deps:** update dependency framer-motion to v12.34.3 ([#1546](https://github.com/fuf-stack/pixels/issues/1546)) ([58c5994](https://github.com/fuf-stack/pixels/commit/58c5994beec034731fde8c4ecd58f8bd6c0eaa4a))
* **deps:** update dependency framer-motion to v12.35.1 ([#1567](https://github.com/fuf-stack/pixels/issues/1567)) ([125ea00](https://github.com/fuf-stack/pixels/commit/125ea00d05a08be6cc8a839afcf092ceb71d45c7))
* **deps:** update dependency framer-motion to v12.36.0 ([#1579](https://github.com/fuf-stack/pixels/issues/1579)) ([3e3b149](https://github.com/fuf-stack/pixels/commit/3e3b149eced76b3cd14d6ef90f5bec02798fdffb))
* **deps:** update dependency framer-motion to v12.38.0 ([#1589](https://github.com/fuf-stack/pixels/issues/1589)) ([213501f](https://github.com/fuf-stack/pixels/commit/213501f4f9a757690496836db9fa808e9701dd29))
* **deps:** update dependency react-icons to v5.6.0 ([#1559](https://github.com/fuf-stack/pixels/issues/1559)) ([f04d739](https://github.com/fuf-stack/pixels/commit/f04d739320b47aa7226be463f4d29df5e56b6445))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.2.0
    * @fuf-stack/pixel-utils bumped to 1.2.0

## [1.8.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.7.4...pixels-v1.8.0) (2026-02-06)


### Features

* **pixels:** replace Toast implementation with sonner and simplify Alert variant ([a3b1c82](https://github.com/fuf-stack/pixels/commit/a3b1c82f22d40577a5902616e89bb88e9dfaa193))

## [1.7.4](https://github.com/fuf-stack/pixels/compare/pixels-v1.7.3...pixels-v1.7.4) (2026-02-04)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.29.0 ([#1496](https://github.com/fuf-stack/pixels/issues/1496)) ([61a9d73](https://github.com/fuf-stack/pixels/commit/61a9d733275d6d32b5698249ecc316bfa13531ca))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.4

## [1.7.3](https://github.com/fuf-stack/pixels/compare/pixels-v1.7.2...pixels-v1.7.3) (2026-01-27)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.27.5 ([#1485](https://github.com/fuf-stack/pixels/issues/1485)) ([81c0927](https://github.com/fuf-stack/pixels/commit/81c09278d57b6a2a868eb079f9005ce182fa3f79))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.3

## [1.7.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.7.1...pixels-v1.7.2) (2026-01-27)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.27.1 ([#1480](https://github.com/fuf-stack/pixels/issues/1480)) ([32c8af6](https://github.com/fuf-stack/pixels/commit/32c8af6456c5275573a6d20ec5f3c569a758c4ba))
* **deps:** update dependency framer-motion to v12.27.3 ([#1483](https://github.com/fuf-stack/pixels/issues/1483)) ([e797afb](https://github.com/fuf-stack/pixels/commit/e797afb4a54784bd4c3a0f5c97992a3c382e6cf1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.2

## [1.7.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.7.0...pixels-v1.7.1) (2026-01-20)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.23.26 ([#1410](https://github.com/fuf-stack/pixels/issues/1410)) ([9afec8a](https://github.com/fuf-stack/pixels/commit/9afec8a8e3f0f4035813fd360a8dad8edcfbc33e))
* **deps:** update dependency framer-motion to v12.24.0 ([#1449](https://github.com/fuf-stack/pixels/issues/1449)) ([2d9779c](https://github.com/fuf-stack/pixels/commit/2d9779c2befc9e9d0954a0b72dd92bcd7eba5f30))
* **deps:** update dependency framer-motion to v12.24.10 ([#1454](https://github.com/fuf-stack/pixels/issues/1454)) ([83af561](https://github.com/fuf-stack/pixels/commit/83af561c2820ed0ee090fee15caa35494540060e))
* **deps:** update dependency framer-motion to v12.24.12 ([#1455](https://github.com/fuf-stack/pixels/issues/1455)) ([b48120f](https://github.com/fuf-stack/pixels/commit/b48120f6108026719904d8412557436ca55708b6))
* **deps:** update dependency framer-motion to v12.24.7 ([#1451](https://github.com/fuf-stack/pixels/issues/1451)) ([c4ae4e1](https://github.com/fuf-stack/pixels/commit/c4ae4e1dee3c23ef905f5b73ce934fdd67e0faaf))
* **deps:** update dependency framer-motion to v12.24.9 ([#1453](https://github.com/fuf-stack/pixels/issues/1453)) ([32b0fd3](https://github.com/fuf-stack/pixels/commit/32b0fd3a349d6941c8323a1093cb4a68c5ee4ebe))
* **deps:** update dependency framer-motion to v12.25.0 ([#1456](https://github.com/fuf-stack/pixels/issues/1456)) ([ef6dccc](https://github.com/fuf-stack/pixels/commit/ef6dccc942c1c9c568e65d6eec20f1062542d2d5))
* **deps:** update dependency framer-motion to v12.26.1 ([#1465](https://github.com/fuf-stack/pixels/issues/1465)) ([6e66952](https://github.com/fuf-stack/pixels/commit/6e669529016732cf0911d23331bbe50a83565025))
* **deps:** update dependency framer-motion to v12.26.2 ([#1467](https://github.com/fuf-stack/pixels/issues/1467)) ([d611ed2](https://github.com/fuf-stack/pixels/commit/d611ed2a81b305fe0563c394122fa16b2ccfc531))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.1
    * @fuf-stack/pixel-utils bumped to 1.1.1

## [1.7.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.6.1...pixels-v1.7.0) (2025-12-16)


### Features

* update to latest react v19 + fix normalized snapshots for react v19 ([0ae6496](https://github.com/fuf-stack/pixels/commit/0ae64962e442f1af09246ae32a34eea0e7060b0a))


### Bug Fixes

* **deps:** update dependency framer-motion to v12.23.25 ([#1391](https://github.com/fuf-stack/pixels/issues/1391)) ([af043bc](https://github.com/fuf-stack/pixels/commit/af043bc846fa7a5964cd700b93dea9670bc22329))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.0
    * @fuf-stack/pixel-utils bumped to 1.1.0

## [1.6.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.6.0...pixels-v1.6.1) (2025-11-11)


### Bug Fixes

* **pixel-utils,pixels,uniform:** move isTestEnvironment to pixel-utils ([de06d9f](https://github.com/fuf-stack/pixels/commit/de06d9f460eab9c354aa10487d3181e97b5e71c4))

## [1.6.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.5.1...pixels-v1.6.0) (2025-11-11)


### Features

* **pixels:** add createWithSuspense hoc with reveal animation and error boundary ([20529ef](https://github.com/fuf-stack/pixels/commit/20529ef11d4f79578d70f939c4aafc80e1e4938b))


### Bug Fixes

* **pixels,uniform:** refactor hook exports ([416e1f1](https://github.com/fuf-stack/pixels/commit/416e1f11650c894e679f9bdf650948c3477e307f))
* **pixels:** fix AvatarGroup key issue ([a55bc73](https://github.com/fuf-stack/pixels/commit/a55bc73b52ccb54bede9657d3d1918f052e04e2b))
* **pixels:** fix createWithSuspense snap ([125d3a7](https://github.com/fuf-stack/pixels/commit/125d3a7b6fc8c076c7c9772caaa98c24d6aac940))

## [1.5.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.5.0...pixels-v1.5.1) (2025-11-07)


### Bug Fixes

* **pixels:** remove disabled from useDebouce ([0a5f1e2](https://github.com/fuf-stack/pixels/commit/0a5f1e2508275a945047dc8ff6a3810518c2799c))

## [1.5.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.4.0...pixels-v1.5.0) (2025-11-06)


### Features

* **pixels:** add ref forwarding and focus/blur event handlers ([3c0a71b](https://github.com/fuf-stack/pixels/commit/3c0a71be6415a6338fb743ad419db27a8dddbb14))


### Bug Fixes

* **pixels,uniform:** do not debounce in useDebounce in testsuite ([f438e35](https://github.com/fuf-stack/pixels/commit/f438e3547d4ede090bbf22ba45be0ca223b06083))

## [1.4.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.7...pixels-v1.4.0) (2025-11-05)


### Features

* **uniform:** add better number support to Input ([a94e244](https://github.com/fuf-stack/pixels/commit/a94e2444c4ce941f6124c4751f6ea09426d283cb))


### Bug Fixes

* fix unstable react aria ids in snapshots with custom serializer ([823ba93](https://github.com/fuf-stack/pixels/commit/823ba93bcf3ba4cb6788654f925265881e3dcb70))
* reformat all code ([dfad412](https://github.com/fuf-stack/pixels/commit/dfad4120ad16e9ca2890bb4a7d9d7ac3b41a7413))

## [1.3.8](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.7...pixels-v1.3.8) (2025-10-25)


### Bug Fixes

* reformat all code ([dfad412](https://github.com/fuf-stack/pixels/commit/dfad4120ad16e9ca2890bb4a7d9d7ac3b41a7413))

## [1.3.7](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.6...pixels-v1.3.7) (2025-10-24)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.23.23 ([#1264](https://github.com/fuf-stack/pixels/issues/1264)) ([d8fae1a](https://github.com/fuf-stack/pixels/commit/d8fae1ae1530beed1358dae25e0623abc2ceb9ec))
* **deps:** update dependency framer-motion to v12.23.24 ([#1268](https://github.com/fuf-stack/pixels/issues/1268)) ([ef3db23](https://github.com/fuf-stack/pixels/commit/ef3db23850d37192b20ec097f71a8ad7c33b4713))

## [1.3.6](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.5...pixels-v1.3.6) (2025-09-29)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.23.19 ([#1229](https://github.com/fuf-stack/pixels/issues/1229)) ([8116f70](https://github.com/fuf-stack/pixels/commit/8116f700210c21eed09dec7bd174a5ad2026c2f5))
* **deps:** update dependency framer-motion to v12.23.22 ([#1233](https://github.com/fuf-stack/pixels/issues/1233)) ([9fcd67f](https://github.com/fuf-stack/pixels/commit/9fcd67fb3d5370045d6e006abd8c009cd2cb7368))
* **pixels:** set z-index to menu trigger button to auto ([0e94421](https://github.com/fuf-stack/pixels/commit/0e94421e9992b90b798d8aa84f72e1c669cd7b0c))

## [1.3.5](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.4...pixels-v1.3.5) (2025-09-25)


### Bug Fixes

* **pixels:** fix disabled Button ([086b993](https://github.com/fuf-stack/pixels/commit/086b993f0269fb20386d906b2e512be402a6ebf3))

## [1.3.4](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.3...pixels-v1.3.4) (2025-09-25)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.23.18 ([#1220](https://github.com/fuf-stack/pixels/issues/1220)) ([74f9b1c](https://github.com/fuf-stack/pixels/commit/74f9b1c35232e61d0b20605aacee13b61f0989b9))
* **pixels,megapixels:** add some test ids to Menu and Filter ([164af92](https://github.com/fuf-stack/pixels/commit/164af92cc53b6eb34e24a416e7d182a3a7c0d094))

## [1.3.3](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.2...pixels-v1.3.3) (2025-09-25)


### Bug Fixes

* **pixels:** disable autocomplete for SearchInput ([7783608](https://github.com/fuf-stack/pixels/commit/77836083e34ea9df85a6146ba58e403057f6fed7))

## [1.3.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.1...pixels-v1.3.2) (2025-09-24)


### Bug Fixes

* **pixels:** fix initialValue in SearchInput ([6a7a8ac](https://github.com/fuf-stack/pixels/commit/6a7a8acefdae3143ff5e5bd57d8cc8dd574337db))

## [1.3.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.3.0...pixels-v1.3.1) (2025-09-24)


### Bug Fixes

* **pixels:** ensure SearchInput value can be cleared ([f107ea4](https://github.com/fuf-stack/pixels/commit/f107ea4d99594837e7dfbc29c0a2618c5259b98b))

## [1.3.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.2.5...pixels-v1.3.0) (2025-09-24)


### Features

* **pixels:** add SearchInput component ([f390fff](https://github.com/fuf-stack/pixels/commit/f390fffbdf8eadc8f835ea540dfc5c93e5996d74))


### Bug Fixes

* **pixels:** update styles and icon of default Menu trigger botton ([699e8df](https://github.com/fuf-stack/pixels/commit/699e8df364de326a2e7e91c363ca9d54919ac79c))

## [1.2.5](https://github.com/fuf-stack/pixels/compare/pixels-v1.2.4...pixels-v1.2.5) (2025-09-23)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.23.16 ([#1200](https://github.com/fuf-stack/pixels/issues/1200)) ([9bd9a0b](https://github.com/fuf-stack/pixels/commit/9bd9a0b13a73ecc8112d1472915d50fe131e55af))
* **megapixels:** add slots to Filter component ([ea673c1](https://github.com/fuf-stack/pixels/commit/ea673c1c15775ed0ffabc4ae1f2de7085d08854c))

## [1.2.4](https://github.com/fuf-stack/pixels/compare/pixels-v1.2.3...pixels-v1.2.4) (2025-09-21)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.23.13 ([#1183](https://github.com/fuf-stack/pixels/issues/1183)) ([463eac8](https://github.com/fuf-stack/pixels/commit/463eac85eb562ac4eb432cb9e348488915bd15bd))
* **deps:** update dependency framer-motion to v12.23.15 ([#1191](https://github.com/fuf-stack/pixels/issues/1191)) ([efd213b](https://github.com/fuf-stack/pixels/commit/efd213b535ef8bd16e07886bc934523f67c1fe9e))

## [1.2.3](https://github.com/fuf-stack/pixels/compare/pixels-v1.2.2...pixels-v1.2.3) (2025-09-16)


### Bug Fixes

* **pixels:** fix Menu simple trigger button className slot ([778c974](https://github.com/fuf-stack/pixels/commit/778c974a63a399e24c03e64253f5d8b79736a040))

## [1.2.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.2.1...pixels-v1.2.2) (2025-09-16)


### Bug Fixes

* **pixels:** fix Botton color prop types is missing info ([fb7ed00](https://github.com/fuf-stack/pixels/commit/fb7ed00930872d061fb7e5c71386fed3bcbc5c65))
* **pixels:** fix Button extend by using same tailwind-merge and tailwind-variants version of theme ([8fb3a2b](https://github.com/fuf-stack/pixels/commit/8fb3a2ba0b69b00e28d4267113f48c80d299189d))
* **pixels:** try to make Button portable and extendable ([8f3bf4c](https://github.com/fuf-stack/pixels/commit/8f3bf4c05c3bdc209004801555f7a2ec7016f8f7))
* reformat most components with latest eslint-config-fuf ([e686859](https://github.com/fuf-stack/pixels/commit/e686859e3755068ddbd586d67ac150b957b04ac3))

## [1.2.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.2.0...pixels-v1.2.1) (2025-09-15)


### Bug Fixes

* **pixels:** fix Button className prop dev + update some snaps ([68c8854](https://github.com/fuf-stack/pixels/commit/68c8854fa20b45d17d8966cd285ee9a31950a83c))

## [1.2.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.1.2...pixels-v1.2.0) (2025-09-10)


### Features

* **pixels:** add slots, ariaLabel, placement and triggerButtonProps to Menu ([34b87f3](https://github.com/fuf-stack/pixels/commit/34b87f36279b8945f2d17c5fc12a9f1719057761))

## [1.1.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.1.1...pixels-v1.1.2) (2025-09-09)


### Bug Fixes

* **pixels:** add pionter cursor to accordion trigger ([12fa71a](https://github.com/fuf-stack/pixels/commit/12fa71a2350527933dbdcb5d8ed9bc24e528d8be))
* **pixels:** optimize modal styles ([f3f4d45](https://github.com/fuf-stack/pixels/commit/f3f4d456e207d102dc24f9101c2103c6cd4008e2))

## [1.1.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.1.0...pixels-v1.1.1) (2025-09-08)


### Bug Fixes

* **pixels,uniform:** update tw class order after tw 4 update + update snaps ([dfcae45](https://github.com/fuf-stack/pixels/commit/dfcae45bf4dc6020e78f93f6f125b8af983ba442))
* **pixels:** set Card header z-index to auto ([f273f48](https://github.com/fuf-stack/pixels/commit/f273f48c6a196831045f82f4ad7ed484868ece80))

## [1.1.0](https://github.com/fuf-stack/pixels/compare/pixels-v1.0.2...pixels-v1.1.0) (2025-08-25)


### Features

* **pixel-utils:** update tv to v3 ([dd8c08b](https://github.com/fuf-stack/pixels/commit/dd8c08b3e66d0801c33de6cf00cf0ebaec2c06e6))


### Bug Fixes

* **deps:** update [@heroui](https://github.com/heroui) monorepo ([6c87cb7](https://github.com/fuf-stack/pixels/commit/6c87cb7342ff1f5d50478edb9376b24c73aa0ec1))
* **deps:** update [@heroui](https://github.com/heroui) monorepo ([3651921](https://github.com/fuf-stack/pixels/commit/3651921aed0fe3f086439d08c96bca4ce11bce61))
* **deps:** update dependency framer-motion to v12.23.11 ([#1104](https://github.com/fuf-stack/pixels/issues/1104)) ([e979d71](https://github.com/fuf-stack/pixels/commit/e979d71f6346dce05a93025580c94ad8ff6669b2))
* **deps:** update dependency framer-motion to v12.23.12 ([#1107](https://github.com/fuf-stack/pixels/issues/1107)) ([d2bd364](https://github.com/fuf-stack/pixels/commit/d2bd364757910a121f9df40bf98455f492523b55))
* **deps:** update dependency framer-motion to v12.23.7 ([#1097](https://github.com/fuf-stack/pixels/issues/1097)) ([cf31e2d](https://github.com/fuf-stack/pixels/commit/cf31e2d2e50e91d91b12e27a95da2b478bed3666))
* **deps:** update dependency framer-motion to v12.23.9 ([#1102](https://github.com/fuf-stack/pixels/issues/1102)) ([b2ad638](https://github.com/fuf-stack/pixels/commit/b2ad63867c2bad9564076a64c6455b4e6917ee3c))
* **deps:** update dependency tailwind-variants to v3 ([3bdb2f5](https://github.com/fuf-stack/pixels/commit/3bdb2f51e3be2311fdf9df92811717d028f42397))
* update snaps after react update ([332de22](https://github.com/fuf-stack/pixels/commit/332de22afe30aca09c7436a3a478b88de87a605c))

## [1.0.2](https://github.com/fuf-stack/pixels/compare/pixels-v1.0.1...pixels-v1.0.2) (2025-07-18)


### Bug Fixes

* **pixel-motion,pixel-utils,pixels,uniform:** add repo config package to workspace only ([ad43c19](https://github.com/fuf-stack/pixels/commit/ad43c1946b0ef8484e4dfe72737a06735dd2bb17))

## [1.0.1](https://github.com/fuf-stack/pixels/compare/pixels-v1.0.0...pixels-v1.0.1) (2025-07-17)


### Bug Fixes

* **pixels:** version bump ([fee28ff](https://github.com/fuf-stack/pixels/commit/fee28ffb3d08d4fbe77ecfea1bd31795b5cc9b02))

## [1.0.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.45.0...pixels-v1.0.0) (2025-07-17)


### ⚠ BREAKING CHANGES

* **pixel-utils,pixels,uniform:** migrate to tailwind v4 + heroui v2.8.0

### Features

* **pixel-utils,pixels,uniform:** migrate to tailwind v4 + heroui v2.8.0 ([362a417](https://github.com/fuf-stack/pixels/commit/362a417f5cab6382796f91dc4d11a599b61b354e))
* update to storybook v9 ([d3e1586](https://github.com/fuf-stack/pixels/commit/d3e15868a188b05e55307b8ed137dd15427f2417))


### Bug Fixes

* **deps:** update dependency framer-motion to v12.23.0 ([32c9373](https://github.com/fuf-stack/pixels/commit/32c937384002cc088bfc1e0a816424e8c9e4301b))
* **deps:** update dependency framer-motion to v12.23.0 ([c704827](https://github.com/fuf-stack/pixels/commit/c70482716624cb4d79f7c828702204f778b9e339))
* **deps:** update dependency framer-motion to v12.23.1 ([#1066](https://github.com/fuf-stack/pixels/issues/1066)) ([7be678f](https://github.com/fuf-stack/pixels/commit/7be678f79ac5808ee782cd65204eef86e0602d43))
* **deps:** update dependency framer-motion to v12.23.3 ([#1070](https://github.com/fuf-stack/pixels/issues/1070)) ([bc0fb41](https://github.com/fuf-stack/pixels/commit/bc0fb4134f28e5b5e82bcc5a4b55f01fe010de2e))
* **deps:** update dependency framer-motion to v12.23.5 ([#1073](https://github.com/fuf-stack/pixels/issues/1073)) ([6212af9](https://github.com/fuf-stack/pixels/commit/6212af9d51b69e9128141c72163dad91d8a8b67c))
* **deps:** update dependency framer-motion to v12.23.6 ([#1077](https://github.com/fuf-stack/pixels/issues/1077)) ([fc4f70d](https://github.com/fuf-stack/pixels/commit/fc4f70de902353292baa77052bd2c8a9f1c83902))
* fix dark mode in storybook ([aa72751](https://github.com/fuf-stack/pixels/commit/aa72751eec4c8ab316f59a2b1b360b9a0a1384a9))
* **pixels,uniform:** fix some warings in testsuite ([17e9849](https://github.com/fuf-stack/pixels/commit/17e9849bc62d90ee6f611978413a23e592a69c7b))
* **pixels:** add border-divider to tooltip dividers ([9b4a435](https://github.com/fuf-stack/pixels/commit/9b4a4359381a68abf9347bf22be461c90a3a4d3e))

## [0.45.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.44.0...pixels-v0.45.0) (2025-07-03)


### Features

* **pixels:** extend ScrollShadow props ([b555802](https://github.com/fuf-stack/pixels/commit/b5558024828300a9ff747994886bf26d8b88d27d))

## [0.44.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.10...pixels-v0.44.0) (2025-07-03)


### Features

* **pixels:** add info color to Label ([44d971e](https://github.com/fuf-stack/pixels/commit/44d971e7d3222b7c6c8b6ebe366e4cd90e8f6fa6))


### Bug Fixes

* **pixels:** disable ripple effect in Button by default ([e8284c1](https://github.com/fuf-stack/pixels/commit/e8284c1a3c99044f758c3e18e7288b402ab35632))

## [0.43.10](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.9...pixels-v0.43.10) (2025-06-24)


### Bug Fixes

* **uniform:** set background color on Input components ([913c5a4](https://github.com/fuf-stack/pixels/commit/913c5a48fda6c1edf9d2f58cd2b732aa51754eea))

## [0.43.9](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.8...pixels-v0.43.9) (2025-06-24)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.16.0 ([#1015](https://github.com/fuf-stack/pixels/issues/1015)) ([9cf67a1](https://github.com/fuf-stack/pixels/commit/9cf67a11570fbdabaa7612830df149cadbf23942))
* **deps:** update dependency framer-motion to v12.19.1 ([#1038](https://github.com/fuf-stack/pixels/issues/1038)) ([f30bf81](https://github.com/fuf-stack/pixels/commit/f30bf810bacfe3d1487ecb850d0ac13fb30e9297))
* **uniform:** bump version ([9b96e5c](https://github.com/fuf-stack/pixels/commit/9b96e5cc2cab72cbd71f6a1354ef1c7111bf92cb))

## [0.43.9](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.8...pixels-v0.43.9) (2025-06-23)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.16.0 ([#1015](https://github.com/fuf-stack/pixels/issues/1015)) ([9cf67a1](https://github.com/fuf-stack/pixels/commit/9cf67a11570fbdabaa7612830df149cadbf23942))
* **deps:** update dependency framer-motion to v12.19.1 ([#1038](https://github.com/fuf-stack/pixels/issues/1038)) ([f30bf81](https://github.com/fuf-stack/pixels/commit/f30bf810bacfe3d1487ecb850d0ac13fb30e9297))
* **uniform:** bump version ([9b96e5c](https://github.com/fuf-stack/pixels/commit/9b96e5cc2cab72cbd71f6a1354ef1c7111bf92cb))

## [0.43.8](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.7...pixels-v0.43.8) (2025-06-02)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.11.4 ([#977](https://github.com/fuf-stack/pixels/issues/977)) ([8967553](https://github.com/fuf-stack/pixels/commit/89675532d9be02e6c74a56b3357a6e69ae5df6fb))
* **deps:** update dependency framer-motion to v12.12.1 ([#982](https://github.com/fuf-stack/pixels/issues/982)) ([34b1d3a](https://github.com/fuf-stack/pixels/commit/34b1d3afcd0b2286bdf42f8186b8f083a4817c20))
* **deps:** update dependency framer-motion to v12.12.2 ([#994](https://github.com/fuf-stack/pixels/issues/994)) ([2ff1b9a](https://github.com/fuf-stack/pixels/commit/2ff1b9a7985774281cf8140d9588b9f94b62dc71))
* **deps:** update dependency framer-motion to v12.14.0 ([#996](https://github.com/fuf-stack/pixels/issues/996)) ([5522935](https://github.com/fuf-stack/pixels/commit/552293573c3a66edd237f3cc8f7972a96d932118))
* **deps:** update dependency framer-motion to v12.15.0 ([#998](https://github.com/fuf-stack/pixels/issues/998)) ([bc286c5](https://github.com/fuf-stack/pixels/commit/bc286c59ffa225695625b1a77803d70f137c8926))

## [0.43.7](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.6...pixels-v0.43.7) (2025-05-14)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.10.0 ([#964](https://github.com/fuf-stack/pixels/issues/964)) ([87d90b7](https://github.com/fuf-stack/pixels/commit/87d90b7847b4f7611fb8fee1fdbe14a04ff59642))
* **deps:** update dependency framer-motion to v12.10.1 ([#966](https://github.com/fuf-stack/pixels/issues/966)) ([56977cb](https://github.com/fuf-stack/pixels/commit/56977cb9d27dd319f1c4f74aaeaea74c04f2bb71))
* **deps:** update dependency framer-motion to v12.10.4 ([#969](https://github.com/fuf-stack/pixels/issues/969)) ([cbf87fe](https://github.com/fuf-stack/pixels/commit/cbf87fe74b4038a2322e13033aea72dcebd96e4b))
* **deps:** update dependency framer-motion to v12.10.5 ([#970](https://github.com/fuf-stack/pixels/issues/970)) ([87227c9](https://github.com/fuf-stack/pixels/commit/87227c94935385c974db19faab83f7ba558bedaa))
* **deps:** update dependency framer-motion to v12.11.0 ([#971](https://github.com/fuf-stack/pixels/issues/971)) ([ef64e25](https://github.com/fuf-stack/pixels/commit/ef64e25eaa281382001aa81456334bfdcfac66ed))
* **deps:** update dependency framer-motion to v12.11.3 ([#974](https://github.com/fuf-stack/pixels/issues/974)) ([e85d863](https://github.com/fuf-stack/pixels/commit/e85d8637f5bc0425088ef2e0d5c9d2ae952cd60c))
* **deps:** update dependency framer-motion to v12.9.4 ([#956](https://github.com/fuf-stack/pixels/issues/956)) ([27e7f9d](https://github.com/fuf-stack/pixels/commit/27e7f9d6eddd359fd0a7a70083904671787bb1de))
* **deps:** update dependency framer-motion to v12.9.7 ([#961](https://github.com/fuf-stack/pixels/issues/961)) ([edea062](https://github.com/fuf-stack/pixels/commit/edea0625c3389b258864a7f53d8b5c4571be7c50))
* **pixels:** update Json snapshot after update ([4cf5fcd](https://github.com/fuf-stack/pixels/commit/4cf5fcdf77047eeb38c704dc72957d87d72e00f1))
* **uniform:** try to fix render loop in forms caused by RadioTabs again ([a3703c5](https://github.com/fuf-stack/pixels/commit/a3703c5cd83cd26c0c324bc0f23ea2e4c5562928))

## [0.43.6](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.5...pixels-v0.43.6) (2025-04-30)


### Bug Fixes

* **pixels:** test if tooltip size works without applying to base slot ([0b48b62](https://github.com/fuf-stack/pixels/commit/0b48b6263555b5bc5376ca64ad3738d27b79c243))

## [0.43.5](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.4...pixels-v0.43.5) (2025-04-30)


### Bug Fixes

* **pixels:** tooltip content overflow ([ec1c234](https://github.com/fuf-stack/pixels/commit/ec1c234fcf75e2867dca3b97431657f1838c4849))

## [0.43.4](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.3...pixels-v0.43.4) (2025-04-30)


### Bug Fixes

* **pixels:** add size prop to Tooltip ([fef27e6](https://github.com/fuf-stack/pixels/commit/fef27e620e4035378c3b2e1a05581f143b5420a2))

## [0.43.3](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.2...pixels-v0.43.3) (2025-04-28)


### Bug Fixes

* **pixels:** popover story and make title smaller ([800a9e0](https://github.com/fuf-stack/pixels/commit/800a9e08e91e931562db9d31b0d13803a802d78b))

## [0.43.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.1...pixels-v0.43.2) (2025-04-28)


### Bug Fixes

* **pixels:** add tooltip in tooltip story ([ac45c8e](https://github.com/fuf-stack/pixels/commit/ac45c8e268d1ff2be7a5bb70ae08ff77ec37252d))
* **pixels:** rename title prop to header in popover and make tooltip behave like popover ([c966c9c](https://github.com/fuf-stack/pixels/commit/c966c9c9ccd91f48a9ddd03fb3229f98d49a0913))

## [0.43.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.43.0...pixels-v0.43.1) (2025-04-28)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.9.1 ([#935](https://github.com/fuf-stack/pixels/issues/935)) ([22884e7](https://github.com/fuf-stack/pixels/commit/22884e774d141e5da7187fc9ef5eba119a8cbd34))
* **deps:** update dependency framer-motion to v12.9.2 ([#941](https://github.com/fuf-stack/pixels/issues/941)) ([fe59b0b](https://github.com/fuf-stack/pixels/commit/fe59b0bec1cb0e697919ea61e7a3a8d97ca3d7e8))
* **pixels:** remove möp and trigger fix ([edc53a6](https://github.com/fuf-stack/pixels/commit/edc53a6c7bd0bd691fab8f489bcf8453ea5a8a93))

## [0.43.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.42.2...pixels-v0.43.0) (2025-04-23)


### Features

* **pixels:** add disableFinishedState prop to Progress and ProgressCircular ([6078b99](https://github.com/fuf-stack/pixels/commit/6078b99a87c8b749451102a0fd588ebab75929dc))
* **pixels:** add radius prop to Button ([7389ed0](https://github.com/fuf-stack/pixels/commit/7389ed072cc3fed32164f2dc5d17642f16d53ced))

## [0.42.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.42.1...pixels-v0.42.2) (2025-04-23)


### Bug Fixes

* **pixels:** stroke width wrong condition ([673ca83](https://github.com/fuf-stack/pixels/commit/673ca83f52e7f9959f4e18189993c642be1bad0a))

## [0.42.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.42.0...pixels-v0.42.1) (2025-04-23)


### Bug Fixes

* **pixels:** add strokewidth prop to ProgressCircular ([ed6016f](https://github.com/fuf-stack/pixels/commit/ed6016f01aa66ea0141dd3fa67c8cc1edefb9a61))
* **uniform:** version bump only ([da5b132](https://github.com/fuf-stack/pixels/commit/da5b13241beb7ccfadecaa5ec9b958d4fc4e7ba7))

## [0.42.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.41.6...pixels-v0.42.0) (2025-04-23)


### Features

* **pixels,uniform:** add testId to tabs and radioTabs ([97f2a06](https://github.com/fuf-stack/pixels/commit/97f2a063902b03a8e40eb999b5ba95a667401417))


### Bug Fixes

* **deps:** update dependency framer-motion to v12.8.0 ([#920](https://github.com/fuf-stack/pixels/issues/920)) ([39090aa](https://github.com/fuf-stack/pixels/commit/39090aa3203bf6384fa1484335e449026be4318f))
* **uniform,pixels:** fix testIds for tab ([4c78d63](https://github.com/fuf-stack/pixels/commit/4c78d632c339651da850d6486fd6d0a75868ecc1))

## [0.41.6](https://github.com/fuf-stack/pixels/compare/pixels-v0.41.5...pixels-v0.41.6) (2025-04-22)


### Bug Fixes

* **pixels:** optimise strokeWidth in ProgressCircular ([8ae54ea](https://github.com/fuf-stack/pixels/commit/8ae54ea977187191f62da1380ce64824880209e2))

## [0.41.5](https://github.com/fuf-stack/pixels/compare/pixels-v0.41.4...pixels-v0.41.5) (2025-04-22)


### Bug Fixes

* **pixels:** optimise ProgressCircular styles ([7950cdc](https://github.com/fuf-stack/pixels/commit/7950cdca1958c8b12cfb3bae79744cab92fccb14))

## [0.41.4](https://github.com/fuf-stack/pixels/compare/pixels-v0.41.3...pixels-v0.41.4) (2025-04-22)


### Bug Fixes

* **pixels:** fix initial render cycle condition in Progress and ProgressCircular ([d321a91](https://github.com/fuf-stack/pixels/commit/d321a911e7563718f78b10552799dcbbafbe8c6c))

## [0.41.3](https://github.com/fuf-stack/pixels/compare/pixels-v0.41.2...pixels-v0.41.3) (2025-04-22)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.7.4 ([#909](https://github.com/fuf-stack/pixels/issues/909)) ([93d8dda](https://github.com/fuf-stack/pixels/commit/93d8dda7f735a84f5cd186cdb164778b5111cb1f))
* **pixels:** disable animation on initial render cycle in Progress and ProgressCircular ([8c51d91](https://github.com/fuf-stack/pixels/commit/8c51d919e55d797ea1b3faccf8580d327a592c36))

## [0.41.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.41.1...pixels-v0.41.2) (2025-04-16)


### Bug Fixes

* **pixels:** some refactoring of Toast ([c62c9ed](https://github.com/fuf-stack/pixels/commit/c62c9edd4090a14b5550998f07a05b59c039febb))

## [0.41.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.41.0...pixels-v0.41.1) (2025-04-16)


### Bug Fixes

* **pixels:** add correct index export for Toast ([f7740fb](https://github.com/fuf-stack/pixels/commit/f7740fbd09f8767b15b6f55d0c8a8a5d6ea0d4f3))

## [0.41.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.40.0...pixels-v0.41.0) (2025-04-16)


### Features

* **pixels:** refactor CircularProgress to ProgressCircular ([71893b1](https://github.com/fuf-stack/pixels/commit/71893b17a4d499d4c79524bfc91699d63829564c))


### Bug Fixes

* **deps:** update [@heroui](https://github.com/heroui) monorepo ([1408d98](https://github.com/fuf-stack/pixels/commit/1408d98b831a17e833634dca1ff1bdd7f60bd1f9))
* **deps:** update [@heroui](https://github.com/heroui) monorepo ([4c481ac](https://github.com/fuf-stack/pixels/commit/4c481ac4a5aecce6e834768a957c3ebecc8b6e7d))
* **deps:** update dependency framer-motion to v12.7.3 ([#896](https://github.com/fuf-stack/pixels/issues/896)) ([eb8d43d](https://github.com/fuf-stack/pixels/commit/eb8d43d17bdb1825a26f9bf742708e366850604a))
* **pixels:** refactor Progress component ([4014fbf](https://github.com/fuf-stack/pixels/commit/4014fbfff7d01a832131cdaa5f65b482eb955364))

## [0.40.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.9...pixels-v0.40.0) (2025-04-14)


### Features

* **pixels:** add initial circular progress component ([77ef76d](https://github.com/fuf-stack/pixels/commit/77ef76d8b61113cbdb74afc4f3c02c39ba8f67dd))


### Bug Fixes

* **deps:** update dependency framer-motion to v12.6.5 ([#885](https://github.com/fuf-stack/pixels/issues/885)) ([865b2e7](https://github.com/fuf-stack/pixels/commit/865b2e7714f0fc8a4d92c5958f395d7addcbc746))
* **deps:** update dependency framer-motion to v12.7.1 ([#890](https://github.com/fuf-stack/pixels/issues/890)) ([0b89539](https://github.com/fuf-stack/pixels/commit/0b895395ece31b874088790af6b93773c15ddfb2))
* **deps:** update dependency framer-motion to v12.7.2 ([#893](https://github.com/fuf-stack/pixels/issues/893)) ([95912b3](https://github.com/fuf-stack/pixels/commit/95912b35ec95d9492e339c9160abf26acb0224eb))

## [0.39.9](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.8...pixels-v0.39.9) (2025-04-09)


### Bug Fixes

* **pixels:** add css file exports when exists with correct format ([c943df5](https://github.com/fuf-stack/pixels/commit/c943df52f23c91ab317b7d8ed07fc6278133db2e))

## [0.39.8](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.7...pixels-v0.39.8) (2025-04-09)


### Bug Fixes

* **pixels:** add css file exports when exists ([b3ecf33](https://github.com/fuf-stack/pixels/commit/b3ecf3378693646f6d9b89d16dbeb2a5f5ba1a36))

## [0.39.7](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.6...pixels-v0.39.7) (2025-04-09)


### Bug Fixes

* **pixels:** use css based theme logic for Json ([29b0f2a](https://github.com/fuf-stack/pixels/commit/29b0f2a6d687fcfce6a7b2ea11d7ad543a4ffd13))
* **tailwind-config,pixels:** tailwind opacity modifier not working ([a52066b](https://github.com/fuf-stack/pixels/commit/a52066ba07aea9894d8b7fdf3c71066350105356))

## [0.39.6](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.5...pixels-v0.39.6) (2025-04-09)


### Bug Fixes

* **pixels:** add info color to button ([c662b5a](https://github.com/fuf-stack/pixels/commit/c662b5a09ad2459a7a69914d42e46523bfee92ee))

## [0.39.5](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.4...pixels-v0.39.5) (2025-04-07)


### Bug Fixes

* **pixels:** clean up toast and fix minor issues ([c703b57](https://github.com/fuf-stack/pixels/commit/c703b579e0a3ab4a75ec37d2cc9c62275e1bd2ac))

## [0.39.4](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.3...pixels-v0.39.4) (2025-04-07)


### Bug Fixes

* **pixels:** expose labelVariants from Label ([61d193d](https://github.com/fuf-stack/pixels/commit/61d193df168a1f61b6c068b4b53c7b0ca8e8af0b))

## [0.39.3](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.2...pixels-v0.39.3) (2025-04-04)


### Bug Fixes

* **pixels:** make Label children prop optional ([e5d4a03](https://github.com/fuf-stack/pixels/commit/e5d4a032e7a4e1e83f3b87952f578dccca795f8a))

## [0.39.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.1...pixels-v0.39.2) (2025-04-04)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.6.1 ([#848](https://github.com/fuf-stack/pixels/issues/848)) ([0491f0e](https://github.com/fuf-stack/pixels/commit/0491f0e49e8b96f6c39c79ea6be6e1ad07840333))
* **deps:** update dependency framer-motion to v12.6.2 ([#853](https://github.com/fuf-stack/pixels/issues/853)) ([dc73174](https://github.com/fuf-stack/pixels/commit/dc7317466b138b6ecffda47b8eafe1b6b10c9f67))
* **deps:** update dependency framer-motion to v12.6.3 ([#865](https://github.com/fuf-stack/pixels/issues/865)) ([deadb5f](https://github.com/fuf-stack/pixels/commit/deadb5fbfc6010aa589bf2663057cc149617bb02))
* **pixels:** refacor Label props and styles ([4d60311](https://github.com/fuf-stack/pixels/commit/4d60311c78f5a56fc4cfec1aff388502e5202f12))

## [0.39.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.39.0...pixels-v0.39.1) (2025-03-26)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.6.0 ([#845](https://github.com/fuf-stack/pixels/issues/845)) ([c5dab1d](https://github.com/fuf-stack/pixels/commit/c5dab1d1bb9714d5e484ce031ccbbfe3d45810b1))
* **pixels:** fix aria onClick deprecated with menu component ([7594524](https://github.com/fuf-stack/pixels/commit/7594524728beb7795da31fdde7dc3852519783c6))

## [0.39.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.38.0...pixels-v0.39.0) (2025-03-17)


### Features

* **pixels:** add sizeLimit property to alert component ([523a9c6](https://github.com/fuf-stack/pixels/commit/523a9c6cb05ea5772ef879a2f4ad9b4f537c3bd2))
* **pixels:** add toast component ([2c138ae](https://github.com/fuf-stack/pixels/commit/2c138ae8d1f34b3c3846ba30188f8f85cb661e7e))


### Bug Fixes

* **deps:** update [@heroui](https://github.com/heroui) monorepo ([4ce4270](https://github.com/fuf-stack/pixels/commit/4ce4270fbcd923be29c93f74534924a0ca5bd8d8))
* **deps:** update [@heroui](https://github.com/heroui) monorepo ([f2ce15c](https://github.com/fuf-stack/pixels/commit/f2ce15cb0a353fbf9923eee58787bbdff02d2b2f))
* **deps:** update dependency framer-motion to v12.4.13 ([#821](https://github.com/fuf-stack/pixels/issues/821)) ([5ea5b69](https://github.com/fuf-stack/pixels/commit/5ea5b69564a53431f38ebde3c688129d08816ea0))
* **deps:** update dependency framer-motion to v12.5.0 ([#823](https://github.com/fuf-stack/pixels/issues/823)) ([41b115e](https://github.com/fuf-stack/pixels/commit/41b115eab7bf4979e3edb6d29ef86490ef158e88))
* **deps:** update dependency next-themes to v0.4.6 ([#824](https://github.com/fuf-stack/pixels/issues/824)) ([ae0ff5a](https://github.com/fuf-stack/pixels/commit/ae0ff5a0094269067ab3ebc6328bcbdd5be70d37))
* **pixels:** remove icon prop from  triggerButtonProps in Popover ([e6ebdd3](https://github.com/fuf-stack/pixels/commit/e6ebdd387c393be22f627c634377b31930e1c6cc))
* **pixels:** use trigger slot in Popover ([0545146](https://github.com/fuf-stack/pixels/commit/0545146475cdb10dfb2eae8bd3f9e93b197b3cf3))

## [0.38.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.37.1...pixels-v0.38.0) (2025-03-11)


### Features

* **pixels:** add custom trigger button to Popover ([2124234](https://github.com/fuf-stack/pixels/commit/21242344cb5c4106602842a795fda9f709086daa))

## [0.37.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.37.0...pixels-v0.37.1) (2025-03-11)


### Bug Fixes

* **deps:** update dependency framer-motion to v12.4.12 ([#818](https://github.com/fuf-stack/pixels/issues/818)) ([38bf3b2](https://github.com/fuf-stack/pixels/commit/38bf3b207b744aba3a35a1715a8712b4e950d06c))
* **pixels:** export type TooltipPlacement ([91530c2](https://github.com/fuf-stack/pixels/commit/91530c26a2eba13a25fcc06faa8f4c42fb3d284d))

## [0.37.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.36.1...pixels-v0.37.0) (2025-03-11)


### Features

* **pixels:** expose all placements in Tooltip ([97e892c](https://github.com/fuf-stack/pixels/commit/97e892cdf4154e7f3ecd1442bf6f23f542363eb1))


### Bug Fixes

* **deps:** update dependency framer-motion to v12.4.11 ([#815](https://github.com/fuf-stack/pixels/issues/815)) ([248b02f](https://github.com/fuf-stack/pixels/commit/248b02f0f6e96e3c2792c7a12b1df9f09e25d861))

## [0.36.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.36.0...pixels-v0.36.1) (2025-03-10)


### Bug Fixes

* **pixels:** add required props for virtualization to table ([7aedcd3](https://github.com/fuf-stack/pixels/commit/7aedcd3a63b5ac5554e65763e03613b51a0a54cc))

## [0.36.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.35.0...pixels-v0.36.0) (2025-03-10)


### Features

* **pixels:** add virtualized option prop to Table ([f1013fb](https://github.com/fuf-stack/pixels/commit/f1013fb705635b7c4d7a5e01ce2774ca04d04745))


### Bug Fixes

* **deps:** update dependency framer-motion to v12.4.10 ([#795](https://github.com/fuf-stack/pixels/issues/795)) ([3a14111](https://github.com/fuf-stack/pixels/commit/3a14111b8fbd40292df19aaf550357cc352c95cf))
* **deps:** update dependency next-themes to v0.4.5 ([#811](https://github.com/fuf-stack/pixels/issues/811)) ([88b9727](https://github.com/fuf-stack/pixels/commit/88b97274a793ff3daa8f1d492c6ce39ff1d8dc20))

## [0.35.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.34.2...pixels-v0.35.0) (2025-03-03)


### Features

* **pixels:** allow to set theme as prop in Json component ([8a3435e](https://github.com/fuf-stack/pixels/commit/8a3435eb2152b8480c52bf7e9a13a1114f132720))

## [0.34.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.34.1...pixels-v0.34.2) (2025-03-03)


### Bug Fixes

* **pixels:** copy object like values with indentation in Json component ([49dc362](https://github.com/fuf-stack/pixels/commit/49dc3624f60b17365496187fe60cebd3aeb8219a))

## [0.34.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.34.0...pixels-v0.34.1) (2025-03-03)


### Bug Fixes

* **pixels:** fix copy logic in Json component for object like copy ([3b6d155](https://github.com/fuf-stack/pixels/commit/3b6d155639f5ef789c316846e822a3fe9e42ddb4))

## [0.34.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.33.2...pixels-v0.34.0) (2025-03-03)


### Features

* **pixels:** make Json copy the raw value instead of the string ([8fc97af](https://github.com/fuf-stack/pixels/commit/8fc97afa951a6656c58c6795a817f7e45af671e5))

## [0.33.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.33.1...pixels-v0.33.2) (2025-03-03)


### Bug Fixes

* **pixels:** add export for Alert ([284f6f5](https://github.com/fuf-stack/pixels/commit/284f6f5338833b5b14f9705b4309ef7bda2f6558))

## [0.33.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.33.0...pixels-v0.33.1) (2025-02-28)


### Bug Fixes

* **deps:** update [@heroui](https://github.com/heroui) monorepo ([299f66e](https://github.com/fuf-stack/pixels/commit/299f66efad44c85ee157053b12a56245b96b2bf0))
* **deps:** update dependency framer-motion to v12.4.5 ([#775](https://github.com/fuf-stack/pixels/issues/775)) ([127826c](https://github.com/fuf-stack/pixels/commit/127826c3d401a9e92981d5480a44a10dc682d96e))
* **deps:** update dependency framer-motion to v12.4.7 ([#777](https://github.com/fuf-stack/pixels/issues/777)) ([a411247](https://github.com/fuf-stack/pixels/commit/a41124713ff68aa0cb6e79780388fb47ccf81e25))
* **deps:** update dependency react-icons to v5.5.0 ([#771](https://github.com/fuf-stack/pixels/issues/771)) ([2c84c05](https://github.com/fuf-stack/pixels/commit/2c84c05ee6fdbcb8c64d7819f5d7cc4d4cf2371c))
* **pixels,uniform:** small fixes and snapshut updates for heroui v2.7 ([7118508](https://github.com/fuf-stack/pixels/commit/711850840f1c1da4b95bec29fe9580b6ba1c4bd2))
* **pixels:** move ButtonGroup to top level ([3221ee8](https://github.com/fuf-stack/pixels/commit/3221ee85cda545bc6f0b3f61c37a37e9978688da))

## [0.33.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.32.4...pixels-v0.33.0) (2025-02-19)


### Features

* **pixels:** added disableAnimation property to tabs component ([5dbd4b7](https://github.com/fuf-stack/pixels/commit/5dbd4b7a8af9bfa19e167b6f7baacde9bbaa7082))


### Bug Fixes

* **deps:** update dependency framer-motion to v12.0.11 ([#734](https://github.com/fuf-stack/pixels/issues/734)) ([1f7c344](https://github.com/fuf-stack/pixels/commit/1f7c34466c5995d01e3507639ffc58085f0e7870))
* **deps:** update dependency framer-motion to v12.1.0 ([#740](https://github.com/fuf-stack/pixels/issues/740)) ([546c15a](https://github.com/fuf-stack/pixels/commit/546c15ab2cadc6eea3e7e51e5be0e2ae1be20d91))
* **deps:** update dependency framer-motion to v12.2.0 ([#741](https://github.com/fuf-stack/pixels/issues/741)) ([ba2b031](https://github.com/fuf-stack/pixels/commit/ba2b031884aa86858d87f1dde63ac9fdf51456c9))
* **deps:** update dependency framer-motion to v12.3.1 ([#743](https://github.com/fuf-stack/pixels/issues/743)) ([a57bc95](https://github.com/fuf-stack/pixels/commit/a57bc95c11dcaa1af535722bfbf4db5a2366fd4d))
* **deps:** update dependency framer-motion to v12.4.0 ([#744](https://github.com/fuf-stack/pixels/issues/744)) ([1e0843f](https://github.com/fuf-stack/pixels/commit/1e0843fbce285f91c97bfb8ddec86ed1ca570e4b))
* **deps:** update dependency framer-motion to v12.4.1 ([#746](https://github.com/fuf-stack/pixels/issues/746)) ([ee31453](https://github.com/fuf-stack/pixels/commit/ee31453651f46031ee82352784aeb759f17f87e0))
* **deps:** update dependency framer-motion to v12.4.2 ([#751](https://github.com/fuf-stack/pixels/issues/751)) ([e27ed5e](https://github.com/fuf-stack/pixels/commit/e27ed5ed1fa770f67703b68402aac7c6a2fbe42e))
* **deps:** update dependency framer-motion to v12.4.3 ([#761](https://github.com/fuf-stack/pixels/issues/761)) ([32fea4e](https://github.com/fuf-stack/pixels/commit/32fea4ee7c4542b226a4627c252ca1b0c03eed07))
* **deps:** update dependency framer-motion to v12.4.4 ([#767](https://github.com/fuf-stack/pixels/issues/767)) ([4a8ea8a](https://github.com/fuf-stack/pixels/commit/4a8ea8a23ca3a1682e8683d2a704aa350511fc51))

## [0.32.4](https://github.com/fuf-stack/pixels/compare/pixels-v0.32.3...pixels-v0.32.4) (2025-01-27)


### Bug Fixes

* **deps:** update dependency framer-motion to v12 ([b5b0cbb](https://github.com/fuf-stack/pixels/commit/b5b0cbb7454ff015fabb2c31ee4542d6f936ead8))
* **pixels,uniform:** rename everything from next to hero ([6f5cb9c](https://github.com/fuf-stack/pixels/commit/6f5cb9c4cfeb93ed63a8773475381d36afb6cbde))

## [0.32.3](https://github.com/fuf-stack/pixels/compare/pixels-v0.32.2...pixels-v0.32.3) (2025-01-22)


### Bug Fixes

* **pixels:** table export ([7d1a5d9](https://github.com/fuf-stack/pixels/commit/7d1a5d9ab4422b6704a5b2a22db6275fa45518a1))

## [0.32.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.32.1...pixels-v0.32.2) (2025-01-22)


### Bug Fixes

* **pixels:** export table ([f7f3d35](https://github.com/fuf-stack/pixels/commit/f7f3d350e6f448524280b349d44b1becf3db93cc))

## [0.32.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.32.0...pixels-v0.32.1) (2025-01-22)


### Bug Fixes

* **pixels:** table export ([758563c](https://github.com/fuf-stack/pixels/commit/758563ce47a1baadcc20356cbbefbad4412eb189))

## [0.32.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.31.5...pixels-v0.32.0) (2025-01-22)


### Features

* **pixels:** add alert component and fix some issues ([09dbebf](https://github.com/fuf-stack/pixels/commit/09dbebf0a7ff72ebd6f0e4a33e09e1728ffd5137))
* **pixels:** add progress component ([e25570d](https://github.com/fuf-stack/pixels/commit/e25570d4d465b651369ef1d89d49265e63c97278))
* **tailwind-config,pixels,uniform,pixel-utils:** migrate nextUI to heroUI ([1cb768e](https://github.com/fuf-stack/pixels/commit/1cb768e83f8a2c8589c81886d6f8065b239f855b))


### Bug Fixes

* **deps:** update dependency framer-motion to v11.18.0 ([#693](https://github.com/fuf-stack/pixels/issues/693)) ([ab02054](https://github.com/fuf-stack/pixels/commit/ab02054fdd69d65e3b144eecfbb1d93cf6f58227))
* **deps:** update dependency framer-motion to v11.18.1 ([#699](https://github.com/fuf-stack/pixels/issues/699)) ([4b6ceac](https://github.com/fuf-stack/pixels/commit/4b6ceac98527f52b07998ebd37a15142628e0f10))
* **deps:** update dependency framer-motion to v11.18.2 ([#706](https://github.com/fuf-stack/pixels/issues/706)) ([1e552c9](https://github.com/fuf-stack/pixels/commit/1e552c9d3e6d60f63a916d08eb82f2e82cec6bee))
* **pixels:** slugify table testid ([6a6db55](https://github.com/fuf-stack/pixels/commit/6a6db557f2b4e415f65e94a3fca8cd59910876e7))

## [0.31.5](https://github.com/fuf-stack/pixels/compare/pixels-v0.31.4...pixels-v0.31.5) (2025-01-13)


### Bug Fixes

* **pixels:** fix Card ref for drawer portal ([2d153cf](https://github.com/fuf-stack/pixels/commit/2d153cf87a2a4772af0f0cfabbeea6dcbc188d85))

## [0.31.4](https://github.com/fuf-stack/pixels/compare/pixels-v0.31.3...pixels-v0.31.4) (2025-01-13)


### Bug Fixes

* **deps:** update dependency framer-motion to v11.16.1 ([#675](https://github.com/fuf-stack/pixels/issues/675)) ([1850bf4](https://github.com/fuf-stack/pixels/commit/1850bf495a54da52a8e8c6ea5285a08c58279803))
* **deps:** update dependency framer-motion to v11.16.4 ([#681](https://github.com/fuf-stack/pixels/issues/681)) ([0a01cc4](https://github.com/fuf-stack/pixels/commit/0a01cc48ca4d2f9a6ccd6cf83c20bbb3946d8707))
* **deps:** update dependency framer-motion to v11.17.0 ([#683](https://github.com/fuf-stack/pixels/issues/683)) ([943c20d](https://github.com/fuf-stack/pixels/commit/943c20df14d50f0dab81c09e5c424513056e997b))
* **pixels:** add ref property to Card and create Drawer story with drawer opening in a Card ([6e17a83](https://github.com/fuf-stack/pixels/commit/6e17a83b77ae8db5afd22683ca38e900872db189))

## [0.31.3](https://github.com/fuf-stack/pixels/compare/pixels-v0.31.2...pixels-v0.31.3) (2025-01-07)


### Bug Fixes

* **pixels:** small fixes for Drawer ([34c6886](https://github.com/fuf-stack/pixels/commit/34c6886f2f463f3699ea97ced33ba464a1b86499))

## [0.31.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.31.1...pixels-v0.31.2) (2025-01-07)


### Bug Fixes

* **deps:** update dependency framer-motion to v11.16.0 ([#671](https://github.com/fuf-stack/pixels/issues/671)) ([3b537ba](https://github.com/fuf-stack/pixels/commit/3b537ba370cd27b31c8ced4a6be157347fc86c51))
* **pixels:** fix Drawer exports ([10e3cc9](https://github.com/fuf-stack/pixels/commit/10e3cc990ecf4a4372ab7be46de5184dc12844c8))

## [0.31.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.31.0...pixels-v0.31.1) (2025-01-06)


### Bug Fixes

* **pixels:** add export for Drawer types ([270ee80](https://github.com/fuf-stack/pixels/commit/270ee807508c739abbe6dd38a56f5fa0acca8f22))

## [0.31.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.30.0...pixels-v0.31.0) (2025-01-06)


### Features

* **pixels:** add Drawer component ([afc46b2](https://github.com/fuf-stack/pixels/commit/afc46b27b3da45d6beab5dd7d659423dfe023ccf))


### Bug Fixes

* **deps:** update [@nextui](https://github.com/nextui) monorepo ([#661](https://github.com/fuf-stack/pixels/issues/661)) ([adcf767](https://github.com/fuf-stack/pixels/commit/adcf767ab176a2345f969641c398601a76368c9d))

## [0.30.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.29.3...pixels-v0.30.0) (2024-12-29)


### Features

* add tailwind info color range ([061291e](https://github.com/fuf-stack/pixels/commit/061291ecbaa8105512f3c5b7ab7a7f52c4b101fd))
* **pixels,uniform:** add Table to pixels and fix story of FieldArray ([179dd1a](https://github.com/fuf-stack/pixels/commit/179dd1aa7e0867bf897f08f859f175f98c70ff6f))
* **uniform:** big refactoring of fieldArray implementation ([cd84a2c](https://github.com/fuf-stack/pixels/commit/cd84a2ca15310f4b897cb920a09eae23df4f0456))


### Bug Fixes

* **deps:** update [@nextui](https://github.com/nextui) monorepo ([#647](https://github.com/fuf-stack/pixels/issues/647)) ([aaa6914](https://github.com/fuf-stack/pixels/commit/aaa69144cd2d0fd4b22b6b03f632f2fdc8dbe1cf))
* **deps:** update dependency framer-motion to v11.15.0 ([#632](https://github.com/fuf-stack/pixels/issues/632)) ([38246f9](https://github.com/fuf-stack/pixels/commit/38246f9b8ff340594bdd26f8f041d1d195b547aa))
* **pixels:** improve code structure of Json component ([a85f796](https://github.com/fuf-stack/pixels/commit/a85f796ea0fac97b774d3474cbdb553436680856))
* **pixels:** refactor Json renderer into components ([1c1402e](https://github.com/fuf-stack/pixels/commit/1c1402ea6b5413f20f16252070c1217a634f8f76))
* **uniform:** lower Table row count to avoid timeout ([8f1333f](https://github.com/fuf-stack/pixels/commit/8f1333fb51bbe86f267039c94e22553d4f4083ca))
* **uniform:** more refactoring and fixes for FieldArray ([b8514fa](https://github.com/fuf-stack/pixels/commit/b8514fa7833aa09bc9da91abf98e18186d3e0fb3))
* use v8 for coverage + exclude some code ([d2cc6d8](https://github.com/fuf-stack/pixels/commit/d2cc6d8d4c95c183de6b2427d4520bf43b24cc9f))

## [0.29.3](https://github.com/fuf-stack/pixels/compare/pixels-v0.29.2...pixels-v0.29.3) (2024-12-15)


### Bug Fixes

* **deps:** update [@nextui](https://github.com/nextui) monorepo ([#616](https://github.com/fuf-stack/pixels/issues/616)) ([0e52467](https://github.com/fuf-stack/pixels/commit/0e524675f0019e9cbf7db7ba3b8bbea7d994a6fd))
* **deps:** update dependency framer-motion to v11.14.1 ([#623](https://github.com/fuf-stack/pixels/issues/623)) ([44e96cb](https://github.com/fuf-stack/pixels/commit/44e96cbd0517233cc45217578e18a29041e3cbf0))
* **deps:** update dependency framer-motion to v11.14.3 ([#626](https://github.com/fuf-stack/pixels/issues/626)) ([2a76d24](https://github.com/fuf-stack/pixels/commit/2a76d2497f57a1ac4d5e86dd1ad584e36748ed43))
* **deps:** update dependency framer-motion to v11.14.4 ([#627](https://github.com/fuf-stack/pixels/issues/627)) ([d0eb6aa](https://github.com/fuf-stack/pixels/commit/d0eb6aa0d587ba96e550ec4ca78cd0b5880aae1c))
* **pixels:** fix modal stories with interactions ([9733de5](https://github.com/fuf-stack/pixels/commit/9733de57e00ea57a523af90f008771685e746a05))
* **pixels:** fix test id attribute in ScrollShadow ([36ca94c](https://github.com/fuf-stack/pixels/commit/36ca94c25cb634b86ad1d35747224dd2581e1727))
* **storybook-config:** fix story-storyshots types ([8b071dd](https://github.com/fuf-stack/pixels/commit/8b071ddd6388396e87601e45c1bfafbca8cb26fa))

## [0.29.2](https://github.com/fuf-stack/pixels/compare/pixels-v0.29.1...pixels-v0.29.2) (2024-12-10)


### Bug Fixes

* **deps:** update [@nextui](https://github.com/nextui) monorepo ([f791491](https://github.com/fuf-stack/pixels/commit/f791491ded1ef916323e4e4560b0b0ed69801021))
* **deps:** update dependency @nextui-org/accordion to v2.2.1 ([#578](https://github.com/fuf-stack/pixels/issues/578)) ([e282110](https://github.com/fuf-stack/pixels/commit/e282110629e59717bd83bdfdf8bd9a4f17a4922b))
* **deps:** update dependency @nextui-org/accordion to v2.2.2 ([#584](https://github.com/fuf-stack/pixels/issues/584)) ([6b5713b](https://github.com/fuf-stack/pixels/commit/6b5713bbef7831bd37b8aa98a83c6a26d8f72b32))
* **deps:** update dependency @nextui-org/avatar to v2.2.1 ([#579](https://github.com/fuf-stack/pixels/issues/579)) ([ea96e13](https://github.com/fuf-stack/pixels/commit/ea96e133236b59f4727c80576842e6fbb43d401a))
* **deps:** update dependency @nextui-org/avatar to v2.2.2 ([#585](https://github.com/fuf-stack/pixels/issues/585)) ([bc2c3f7](https://github.com/fuf-stack/pixels/commit/bc2c3f7196fc51774fcb2e0c0dc42701b340de7e))
* **deps:** update dependency @nextui-org/badge to v2.2.1 ([#580](https://github.com/fuf-stack/pixels/issues/580)) ([bba41b7](https://github.com/fuf-stack/pixels/commit/bba41b7c1e67ed130a19989e2e4150e11a28e3f3))
* **deps:** update dependency @nextui-org/badge to v2.2.2 ([#586](https://github.com/fuf-stack/pixels/issues/586)) ([62a2f90](https://github.com/fuf-stack/pixels/commit/62a2f901d93a74bca55b0a7bf5a5298cd4c0bcdc))
* **deps:** update dependency @nextui-org/breadcrumbs to v2.2.1 ([#581](https://github.com/fuf-stack/pixels/issues/581)) ([75ca2fd](https://github.com/fuf-stack/pixels/commit/75ca2fd6c7271e899d87a5a650e4b8b9f77bc06f))
* **deps:** update dependency @nextui-org/breadcrumbs to v2.2.2 ([#587](https://github.com/fuf-stack/pixels/issues/587)) ([b779f0d](https://github.com/fuf-stack/pixels/commit/b779f0d1f610a9046c6cd59a328a3b2cc835119a))
* **deps:** update dependency @nextui-org/card to v2.2.1 ([#583](https://github.com/fuf-stack/pixels/issues/583)) ([36daded](https://github.com/fuf-stack/pixels/commit/36dadedd58930e74df8bfa29b0909ee13f3265d4))
* **deps:** update dependency @nextui-org/card to v2.2.2 ([#588](https://github.com/fuf-stack/pixels/issues/588)) ([98a776e](https://github.com/fuf-stack/pixels/commit/98a776e204f42ef1a52c69f96dd5ffabab490461))
* **deps:** update dependency @nextui-org/card to v2.2.6 ([7440ac9](https://github.com/fuf-stack/pixels/commit/7440ac986fc1bd5ef1fea1a91a3999b4dd3a1b9e))
* **deps:** update dependency @nextui-org/chip to v2.2.2 ([#590](https://github.com/fuf-stack/pixels/issues/590)) ([aeb49ea](https://github.com/fuf-stack/pixels/commit/aeb49eaa8fffc1bbb3abc7177c4a4357861f4ea9))
* **deps:** update dependency @nextui-org/divider to v2.2.2 ([#591](https://github.com/fuf-stack/pixels/issues/591)) ([d27c991](https://github.com/fuf-stack/pixels/commit/d27c991f99c61f799a74952f648a870a67fe4a67))
* **deps:** update dependency @nextui-org/modal to v2.2.2 ([#594](https://github.com/fuf-stack/pixels/issues/594)) ([9750bfc](https://github.com/fuf-stack/pixels/commit/9750bfc5f36c2893c28a314e611e56bc2638acf1))
* **deps:** update dependency @nextui-org/popover to v2.3.2 ([#595](https://github.com/fuf-stack/pixels/issues/595)) ([b2648ea](https://github.com/fuf-stack/pixels/commit/b2648eac4fec8d7885aeb4a21bd83daa8cd12cb8))
* **deps:** update dependency @nextui-org/scroll-shadow to v2.3.2 ([#597](https://github.com/fuf-stack/pixels/issues/597)) ([b1f17bd](https://github.com/fuf-stack/pixels/commit/b1f17bd98392fe0f6525c2f569ebef8a11a657db))
* **deps:** update dependency framer-motion to v11.12.0 ([#543](https://github.com/fuf-stack/pixels/issues/543)) ([7576487](https://github.com/fuf-stack/pixels/commit/75764872730bef460aa56bffa0c6db1c85a69559))
* **deps:** update dependency framer-motion to v11.13.1 ([#560](https://github.com/fuf-stack/pixels/issues/560)) ([3ab47b0](https://github.com/fuf-stack/pixels/commit/3ab47b09ead87ec332961b83973846d99c8ab37c))
* **deps:** update dependency framer-motion to v11.13.3 ([#606](https://github.com/fuf-stack/pixels/issues/606)) ([0c765d1](https://github.com/fuf-stack/pixels/commit/0c765d1bea00c0a865e59a482f874b73710c0082))
* **deps:** update dependency framer-motion to v11.13.4 ([#610](https://github.com/fuf-stack/pixels/issues/610)) ([587e666](https://github.com/fuf-stack/pixels/commit/587e666407b0f050f16f6c80c6540bde47f5165a))
* **deps:** update dependency framer-motion to v11.13.5 ([c43ed2f](https://github.com/fuf-stack/pixels/commit/c43ed2f1b6e5958169976b864649f02b075f5d8a))
* **deps:** update dependency next-themes to v0.4.4 ([#574](https://github.com/fuf-stack/pixels/issues/574)) ([6e33c94](https://github.com/fuf-stack/pixels/commit/6e33c94b44e9253f15de7359798368c96a705896))
* **deps:** update dependency react-icons to v5.4.0 ([fc731f7](https://github.com/fuf-stack/pixels/commit/fc731f70823dd67b53454747d3017326bb50c4fd))
* **deps:** update dependency react-icons to v5.4.0 ([576e16d](https://github.com/fuf-stack/pixels/commit/576e16d62a085496a1670ea9945ce6ea915be6b4))
* **pixels,uniform:** add react v19 support ([5817432](https://github.com/fuf-stack/pixels/commit/581743255197ac762c301d5ff9f60562b3797ae3))
* **pixels,uniform:** update icon snapshots ([2a48476](https://github.com/fuf-stack/pixels/commit/2a48476f9693c9e4bcfd82c74e810773b79cb398))
* **pixels,uniform:** update nextui to latest + update snapshots ([a55a0f1](https://github.com/fuf-stack/pixels/commit/a55a0f12375a61d67a67df5833712fcdf0f89cb2))

## [0.29.1](https://github.com/fuf-stack/pixels/compare/pixels-v0.29.0...pixels-v0.29.1) (2024-11-27)


### Bug Fixes

* **uniform:** update @dnd-kit/core to v6.2.0 + update snapshots ([c696723](https://github.com/fuf-stack/pixels/commit/c69672378df5a3a6889c05329dda83a56fe04a61))

## [0.29.0](https://github.com/fuf-stack/pixels/compare/pixels-v0.28.0...pixels-v0.29.0) (2024-11-27)


### Features

* **pixels:** bring test coverage to 100% ([579aeda](https://github.com/fuf-stack/pixels/commit/579aeda8c2ceb79928c3af7ea4ef1566b489bb87))


### Bug Fixes

* **pixels:** add tabs tailwind styles ([60f969d](https://github.com/fuf-stack/pixels/commit/60f969d9bfe11848ff201f8a58e8ceea3bf08c73))
* **pixels:** refactore tabs and tab stories ([bb444bb](https://github.com/fuf-stack/pixels/commit/bb444bbdcf2df5ea76a5d2d4788e6b6de575110a))

## [0.28.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.27.2...pixels-v0.28.0) (2024-11-19)


### Features

* **pixels:** add tests for more coverage and fix some minor issues ([3f1d839](https://github.com/fuf-stack/uniform/commit/3f1d839e1d0b207e762a64d12c3f07f17cdc79d9))
* **uniform,pixels:** add Tabs component and add tabs option to RadioGroup ([1a16232](https://github.com/fuf-stack/uniform/commit/1a16232162b9fdf8459c4464322ddebb585bdafb))


### Bug Fixes

* **deps:** update dependency framer-motion to v11.11.13 ([#509](https://github.com/fuf-stack/uniform/issues/509)) ([f903a7d](https://github.com/fuf-stack/uniform/commit/f903a7da75c9df77fe62892586cf0287feffc9ef))
* **deps:** update dependency framer-motion to v11.11.15 ([#513](https://github.com/fuf-stack/uniform/issues/513)) ([4be4f9a](https://github.com/fuf-stack/uniform/commit/4be4f9a0dc7df3b89c9a7827c27fb175448b4fc3))
* **deps:** update dependency framer-motion to v11.11.17 ([#515](https://github.com/fuf-stack/uniform/issues/515)) ([f76a216](https://github.com/fuf-stack/uniform/commit/f76a216e796e717cb436ad268b89b8234fe937e9))
* **deps:** update dependency next-themes to v0.4.3 ([#504](https://github.com/fuf-stack/uniform/issues/504)) ([8c2a53e](https://github.com/fuf-stack/uniform/commit/8c2a53eba6105c496128e5daad52cff3019faabc))
* **pixels:** refactor Breadcrumb slots ([c95f028](https://github.com/fuf-stack/uniform/commit/c95f02863c9b2e31def5ad5c16d17837f4642bf2))
* **uniform,pixels:** add Tabs component test snapshot ([c02779e](https://github.com/fuf-stack/uniform/commit/c02779e0e95633b48bcfb345ddf3dbe7af52e9ac))

## [0.27.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.27.1...pixels-v0.27.2) (2024-11-11)


### Bug Fixes

* **pixels:** use next-themes to resolve theme in Json ([9d6e36d](https://github.com/fuf-stack/uniform/commit/9d6e36d54d2802716275d763e6bdf5b69806cea1))

## [0.27.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.27.0...pixels-v0.27.1) (2024-11-11)


### Bug Fixes

* **pixels:** add theme prop to Json component ([53b915a](https://github.com/fuf-stack/uniform/commit/53b915ad98b49ee1321f64637c4284d521f9c2c4))

## [0.27.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.26.0...pixels-v0.27.0) (2024-11-05)


### Features

* **pixels:** add initial ButtonGroup ([826054d](https://github.com/fuf-stack/uniform/commit/826054dc9fd8e213038f640974b11589f2443e4b))

## [0.26.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.25.1...pixels-v0.26.0) (2024-11-05)


### Features

* **pixels:** add delay and closeDelay to tooltip ([30683bc](https://github.com/fuf-stack/uniform/commit/30683bc08d14f4ca41a46a0c536712b67a4205cd))

## [0.25.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.25.0...pixels-v0.25.1) (2024-11-05)


### Bug Fixes

* **deps:** update dependency framer-motion to v11.11.10 ([1bd56ca](https://github.com/fuf-stack/uniform/commit/1bd56cabf6e13db87877b49114f8840719ff2b58))
* **deps:** update dependency framer-motion to v11.11.11 ([e8e7011](https://github.com/fuf-stack/uniform/commit/e8e701139281d2810fd46475f3c1d9994683551d))

## [0.25.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.24.1...pixels-v0.25.0) (2024-10-22)


### Features

* removed fixed width on popover component ([94d48b0](https://github.com/fuf-stack/uniform/commit/94d48b03c0e34f645bb755cebe41fbd580efa1fe))

## [0.24.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.24.0...pixels-v0.24.1) (2024-10-21)


### Bug Fixes

* **deps:** update dependency framer-motion to v11.11.2 ([4466f3a](https://github.com/fuf-stack/uniform/commit/4466f3a23b2b50eb51f6bf455b6b5927661aa9f4))
* **deps:** update dependency framer-motion to v11.11.4 ([0dd94c6](https://github.com/fuf-stack/uniform/commit/0dd94c697601203e3260b989063f47c15c329b90))
* **deps:** update dependency framer-motion to v11.11.7 ([bd35112](https://github.com/fuf-stack/uniform/commit/bd351125c84e5b9e20f2458f9e8edcb32e0abf1c))
* **deps:** update dependency framer-motion to v11.11.8 ([78e04ce](https://github.com/fuf-stack/uniform/commit/78e04cee19e2cc953d255a33bdd945cf147585a7))
* **deps:** update dependency framer-motion to v11.11.9 ([e0f1f1f](https://github.com/fuf-stack/uniform/commit/e0f1f1fea4c94a3421d3af7185582fc02c80fd8b))

## [0.24.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.23.1...pixels-v0.24.0) (2024-10-06)


### Features

* **pixel-motion:** add inital package based in framer-motion ([f26b490](https://github.com/fuf-stack/uniform/commit/f26b490cdd1441575e4d9c6ddaaed8210451e7c5))

## [0.23.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.23.0...pixels-v0.23.1) (2024-10-06)


### Bug Fixes

* **deps:** update nextui monorepo ([6367697](https://github.com/fuf-stack/uniform/commit/6367697e77c933d020edff52b98f533cec1c8520))

## [0.23.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.22.0...pixels-v0.23.0) (2024-09-23)


### Features

* **pixels:** add selectedKeysProp to Accordion ([7aa1fc8](https://github.com/fuf-stack/uniform/commit/7aa1fc8ad441f4cb9db49270952fafcccdd8624f))

## [0.22.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.21.0...pixels-v0.22.0) (2024-08-30)


### Features

* **pixels:** add underline prop to Breadcrumb ([16a6fa7](https://github.com/fuf-stack/uniform/commit/16a6fa73aa57d51c71874ddda183b1efcb949024))

## [0.21.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.20.0...pixels-v0.21.0) (2024-08-26)


### Features

* **pixels:** add breadcrumbs component ([74ac311](https://github.com/fuf-stack/uniform/commit/74ac3114ae760641626c2747aaf510f7da7039b6))


### Bug Fixes

* **pixels:** fixed type in ScrollShadow component ([6d4ebeb](https://github.com/fuf-stack/uniform/commit/6d4ebeba60026283594f3d8fd550b4bce7098225))

## [0.20.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.19.0...pixels-v0.20.0) (2024-08-26)


### Features

* **pixels:** add bottom and top border for light variant of Accordion ([7efea1a](https://github.com/fuf-stack/uniform/commit/7efea1ad221dd57643955e33d3a32b6597ce03af))

## [0.19.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.18.1...pixels-v0.19.0) (2024-08-23)


### Features

* **pixels:** added ScrollShadow component ([f60ff59](https://github.com/fuf-stack/uniform/commit/f60ff59231a841be62347e0c7e3b46e69e87add7))
* **pixels:** extended Popover component ([6c32edf](https://github.com/fuf-stack/uniform/commit/6c32edfe54b662011f603f26fa6962c8f3d66f61))

## [0.18.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.18.0...pixels-v0.18.1) (2024-08-21)


### Bug Fixes

* **pixels:** added optional flag to portalContainer property in Popover component ([cb50d51](https://github.com/fuf-stack/uniform/commit/cb50d51b19d1a2e7570e9c6de705e690c8483d1e))

## [0.18.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.17.1...pixels-v0.18.0) (2024-08-20)


### Features

* **pixels:** added placement property to Popover component ([05dce43](https://github.com/fuf-stack/uniform/commit/05dce4313d3fcd40d1c7170ea5f0f0469704675d))


### Bug Fixes

* **deps:** update dependency react-icons to v5.3.0 ([a814999](https://github.com/fuf-stack/uniform/commit/a814999aa5805b9a944c2ed1d5722c0984c5563e))

## [0.17.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.17.0...pixels-v0.17.1) (2024-07-11)


### Bug Fixes

* update snapshots after nextui update ([b831bee](https://github.com/fuf-stack/uniform/commit/b831beebd9eaa26896455fa3f2ada8d7d4600f7c))

## [0.17.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.16.4...pixels-v0.17.0) (2024-07-11)


### Features

* **uniform:** add initial Select component  ([#272](https://github.com/fuf-stack/uniform/issues/272)) ([9563809](https://github.com/fuf-stack/uniform/commit/95638095a7b9e25f191e4455ec35947510c17251))

## [0.16.4](https://github.com/fuf-stack/uniform/compare/pixels-v0.16.3...pixels-v0.16.4) (2024-07-10)

### Bug Fixes

- **pixels:** fixed wrong tooltip positioning ([3e37611](https://github.com/fuf-stack/uniform/commit/3e37611511de8e6939ddc430abc66ea3a2220b01))

## [0.16.3](https://github.com/fuf-stack/uniform/compare/pixels-v0.16.2...pixels-v0.16.3) (2024-07-10)

### Bug Fixes

- **pixels:** fixed wrong Tooltip node structure ([f251cdd](https://github.com/fuf-stack/uniform/commit/f251cddaa8caa10edff3196d2d8c6c58a20e3a31))

## [0.16.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.16.1...pixels-v0.16.2) (2024-07-10)

### Bug Fixes

- **pixels:** fixed missing base wrapper slot in Tooltip ([8288198](https://github.com/fuf-stack/uniform/commit/82881981f53935b078d718f3b7374083166815ff))

## [0.16.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.16.0...pixels-v0.16.1) (2024-07-10)

### Bug Fixes

- **pixels:** added missing Label variant slots ([594f00e](https://github.com/fuf-stack/uniform/commit/594f00e954166c534e2556b9a15140d3050ba6d0))
- **veto:** fix ts return type of refineArray ([83e2052](https://github.com/fuf-stack/uniform/commit/83e2052d851dae9098c737a89aa186bd360463e1))

## [0.16.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.15.4...pixels-v0.16.0) (2024-07-09)

### Features

- **pixels:** add slots to Label ([6c9b044](https://github.com/fuf-stack/uniform/commit/6c9b044e44e3954e8eebafca8ce1e09d662543d8))
- **pixels:** add slots to Tooltip ([71c0d83](https://github.com/fuf-stack/uniform/commit/71c0d83230a3a5406413c1859d55511b37276a44))

## [0.15.4](https://github.com/fuf-stack/uniform/compare/pixels-v0.15.3...pixels-v0.15.4) (2024-07-08)

### Bug Fixes

- **pixels:** change Accordion paddings to allow stryling of header ([295a94f](https://github.com/fuf-stack/uniform/commit/295a94fb05c895417ea0d58bfeb66dd1652fca98))

## [0.15.3](https://github.com/fuf-stack/uniform/compare/pixels-v0.15.2...pixels-v0.15.3) (2024-07-06)

### Bug Fixes

- fix repo urls ([fc79102](https://github.com/fuf-stack/uniform/commit/fc791022cf9bdc72234f6e16013bcc0aa382f174))

## [0.15.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.15.1...pixels-v0.15.2) (2024-07-06)

### Bug Fixes

- fix repository urls ([7d39c94](https://github.com/fuf-stack/uniform/commit/7d39c94bc3b73dd8820024db3ec6b131d9970f54))

## [0.15.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.15.0...pixels-v0.15.1) (2024-07-05)

### Bug Fixes

- **pixels:** fix Accordion divider color ([91412c6](https://github.com/fuf-stack/uniform/commit/91412c6a373935874b3b13ab794de69a024e5503))

## [0.15.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.14.1...pixels-v0.15.0) (2024-07-05)

### Features

- **pixels:** added isOneChar and noOutline to Badge component ([1ff7e24](https://github.com/fuf-stack/uniform/commit/1ff7e24fc201ad509c504e505db4a8152c336fb7))

## [0.14.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.14.0...pixels-v0.14.1) (2024-07-05)

### Bug Fixes

- **pixels:** fixed missing Badge exports ([c13ed7c](https://github.com/fuf-stack/uniform/commit/c13ed7c8d17be624cb88508cee511a3c9fafed9b))

## [0.14.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.13.0...pixels-v0.14.0) (2024-07-05)

### Features

- added Badge component ([157266a](https://github.com/fuf-stack/uniform/commit/157266a540d015669b823ff852e70b7117baf836))

## [0.13.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.12.0...pixels-v0.13.0) (2024-07-04)

### Features

- **pixels:** added slot support to Avatar component, added radius property to Label component ([4224b29](https://github.com/fuf-stack/uniform/commit/4224b290dabe34e9e3234fafc708c254aefe26c4))

### Bug Fixes

- **pixels:** fixed missing Label snapshot ([436eca7](https://github.com/fuf-stack/uniform/commit/436eca77d173780c2b3e0d2631072ba5a7d7146c))

## [0.12.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.11.0...pixels-v0.12.0) (2024-07-04)

### Features

- **pixels:** add variant to label ([aa66ced](https://github.com/fuf-stack/uniform/commit/aa66ced339dbf6f1d5225f4caeaa0169db3cb83b))

## [0.11.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.10.1...pixels-v0.11.0) (2024-06-26)

### Features

- **pixels:** use border style instead of hr divider in Accordion component ([04e95c3](https://github.com/fuf-stack/uniform/commit/04e95c31c8c2758ae2c15129d056b20c97404965))
- **pixels:** use divide instead of border-b in Accordion component ([653f64b](https://github.com/fuf-stack/uniform/commit/653f64bbd5c0bf9cd62aaf51ea601567ae1ac09d))

## [0.10.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.10.0...pixels-v0.10.1) (2024-06-05)

### Bug Fixes

- **pixels:** update package description ([c079374](https://github.com/fuf-stack/uniform/commit/c079374dcd7a446ced2a135cafb4e30b865ce486))

## [0.10.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.9.3...pixels-v0.10.0) (2024-06-05)

### Features

- **pixel-utils:** add initial package ([e09d5a2](https://github.com/fuf-stack/uniform/commit/e09d5a2f1092f5a0f7bb006eac332a5cb38d1fd9))

## [0.9.3](https://github.com/fuf-stack/uniform/compare/pixels-v0.9.2...pixels-v0.9.3) (2024-06-05)

### Bug Fixes

- **pixels:** add helper types TVClassName and TVProps ([04e9ae0](https://github.com/fuf-stack/uniform/commit/04e9ae0a7e47b60d8db534f84cf905d6f14527d9))

## [0.9.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.9.1...pixels-v0.9.2) (2024-06-05)

### Bug Fixes

- **pixels:** remove children prop from accordion ([1454866](https://github.com/fuf-stack/uniform/commit/1454866c6ba41f6cfe5259041787cfef650fd6e3))

## [0.9.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.9.0...pixels-v0.9.1) (2024-06-05)

### Bug Fixes

- **pixels:** allow children in accordion for astro ([4ee9d3a](https://github.com/fuf-stack/uniform/commit/4ee9d3ac7aee4d54a8b716b7ee3f1d191772f8bb))

## [0.9.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.8.4...pixels-v0.9.0) (2024-06-05)

### Features

- **pixels:** add variantsToClassNames helper ([59cd05d](https://github.com/fuf-stack/uniform/commit/59cd05d6f6075f0c63424b82404e8f1bd3bdffb8))

## [0.8.4](https://github.com/fuf-stack/uniform/compare/pixels-v0.8.3...pixels-v0.8.4) (2024-06-05)

### Bug Fixes

- **pixels:** add indicatorLeft prop to accordion ([3f8a199](https://github.com/fuf-stack/uniform/commit/3f8a19951f2341279c786c6d2344f4eb708da8fc))

## [0.8.3](https://github.com/fuf-stack/uniform/compare/pixels-v0.8.2...pixels-v0.8.3) (2024-06-05)

### Bug Fixes

- **pixels:** add tailwind variants to accordion ([0dee82c](https://github.com/fuf-stack/uniform/commit/0dee82cd5891fd10810633c43e196fa4ff579552))

## [0.8.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.8.1...pixels-v0.8.2) (2024-06-04)

### Bug Fixes

- **pixels:** remove children render logic from accordion ([b9a04f0](https://github.com/fuf-stack/uniform/commit/b9a04f0ac337333ed6f03066137bcd181763d30f))

## [0.8.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.8.0...pixels-v0.8.1) (2024-06-04)

### Bug Fixes

- **deps:** update nextui monorepo ([98b9382](https://github.com/fuf-stack/uniform/commit/98b938227600472d40f4e5753ddfcfb845f517e5))
- **pixels:** accordion required props ([026aa17](https://github.com/fuf-stack/uniform/commit/026aa173d6b9f4844e92e5484faea065c32b70c2))
- **pixels:** allow rendering accordion items as react children ([8251313](https://github.com/fuf-stack/uniform/commit/8251313dad52bc67cf3cc1cf82730628c86ea041))
- **pixels:** use storybook useArgs in Modal story ([19c656e](https://github.com/fuf-stack/uniform/commit/19c656e58ac31a2bda6496b504385e7a286d2dc5))

## [0.8.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.7.2...pixels-v0.8.0) (2024-05-29)

### Features

- **pixels:** add initial accordion ([cc3cf96](https://github.com/fuf-stack/uniform/commit/cc3cf96082c3d8f76b480b0a8b609f5e3d929b20))

## [0.7.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.7.1...pixels-v0.7.2) (2024-05-28)

### Bug Fixes

- **pixels:** bundle react-json-view for now ([daf06c7](https://github.com/fuf-stack/uniform/commit/daf06c7cd85e120e5a88070a9761b76025ba1839))

## [0.7.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.7.0...pixels-v0.7.1) (2024-05-28)

### Bug Fixes

- **pixels:** add Json themes to component ([13328d9](https://github.com/fuf-stack/uniform/commit/13328d9244bd6490a391f0119ca825ea2872746a))

## [0.7.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.6.0...pixels-v0.7.0) (2024-05-28)

### Features

- **pixels:** add initial AvatarGroup component ([6f03630](https://github.com/fuf-stack/uniform/commit/6f0363065b5569e1e5b49c578b2f6fe55576bc0e))

### Bug Fixes

- **pixels:** add correct module export ([16c783d](https://github.com/fuf-stack/uniform/commit/16c783dfd01467d476d5763f717bd8e952ab7784))

## [0.6.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.9...pixels-v0.6.0) (2024-05-24)

### Features

- **pixels:** add initial avatar component ([7870a51](https://github.com/fuf-stack/uniform/commit/7870a515feb91836db4986c08de3874455a7ac99))

### Bug Fixes

- **pixels:** update storyshots ([3a2a657](https://github.com/fuf-stack/uniform/commit/3a2a657762e83b647e6b712d5967b4899b20662f))

## [0.5.9](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.8...pixels-v0.5.9) (2024-05-07)

### Bug Fixes

- **pixels:** export nextui theme ([363fe14](https://github.com/fuf-stack/uniform/commit/363fe14587fce0f7fb96bef8174ed0b31a6fed76))

## [0.5.8](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.7...pixels-v0.5.8) (2024-05-07)

### Bug Fixes

- **deps:** update dependency react-icons to v5.2.0 ([41b3577](https://github.com/fuf-stack/uniform/commit/41b3577f1ece67686e72569b91d5d608283d7290))
- **deps:** update dependency react-icons to v5.2.1 ([ebb3e80](https://github.com/fuf-stack/uniform/commit/ebb3e8015c5bd76b4e95b7e3a875c84d32d77ce5))
- **pixels:** add @nextui-org/theme as dep ([4fa160a](https://github.com/fuf-stack/uniform/commit/4fa160addeb5372da932a36b78dc1cb9d07bd1ab))

## [0.5.7](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.6...pixels-v0.5.7) (2024-04-29)

### Bug Fixes

- **pixels,uniform:** add react to peer deps ([37412e5](https://github.com/fuf-stack/uniform/commit/37412e51e8199bf6359e09efc1167ddc63c2e838))

## [0.5.6](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.5...pixels-v0.5.6) (2024-04-29)

### Bug Fixes

- **pixels,uniform:** move react to dev deps ([ec8e8d4](https://github.com/fuf-stack/uniform/commit/ec8e8d4e8e281d9434e00d7b81de0a9769371627))

## [0.5.5](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.4...pixels-v0.5.5) (2024-04-26)

### Bug Fixes

- **pixels:** add modal_body id to body of modal ([0d1b26a](https://github.com/fuf-stack/uniform/commit/0d1b26ab823d42e83d042c2a91cb061367a76d71))

## [0.5.4](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.3...pixels-v0.5.4) (2024-04-25)

### Bug Fixes

- **pixels:** fix button color of success und warning ([da21dd4](https://github.com/fuf-stack/uniform/commit/da21dd42d1dd753a2c4293fae6a8c3ec09c9112d))

## [0.5.3](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.2...pixels-v0.5.3) (2024-04-25)

### Bug Fixes

- **pixels:** fixed not needed onClick in Tooltip component ([4032802](https://github.com/fuf-stack/uniform/commit/4032802d78da41e9616a76fbd9b5c02c418934a0))

## [0.5.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.1...pixels-v0.5.2) (2024-04-24)

### Bug Fixes

- **deps:** update nextui monorepo ([4e77f5e](https://github.com/fuf-stack/uniform/commit/4e77f5edfcaa301ec567903742c71d163a8015ff))

## [0.5.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.5.0...pixels-v0.5.1) (2024-04-24)

### Bug Fixes

- **pixels:** fix outside scroll bar in full size modal ([127be69](https://github.com/fuf-stack/uniform/commit/127be694b0a9d644bbe49d0e3dd2cf0300f13ba9))

## [0.5.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.4.0...pixels-v0.5.0) (2024-04-24)

### Features

- **pixels:** refactor Modal sizes + update tailwind variants ([8f80363](https://github.com/fuf-stack/uniform/commit/8f80363acbddd8aed080fe637267cbdc3c844abd))

## [0.4.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.3.2...pixels-v0.4.0) (2024-04-22)

### Features

- **pixels:** add inital package ([ad580ee](https://github.com/fuf-stack/uniform/commit/ad580eec37a2fefc5a61e08ce25c8e0328ba582f))
- **pixels:** add Json component ([9635444](https://github.com/fuf-stack/uniform/commit/96354443067d20d68bfa5749199612de0f0a0adc))
- **pixels:** add more components ([90eb0e7](https://github.com/fuf-stack/uniform/commit/90eb0e7750724f0a658725af8d29dbe07f39d682))
- **uniform:** add initial package ([c189b28](https://github.com/fuf-stack/uniform/commit/c189b287a83d43f41db715de8a9d5ebe0a558a1d))

### Bug Fixes

- **deps:** update nextui monorepo ([bbb3441](https://github.com/fuf-stack/uniform/commit/bbb3441cb71c4c765d2480d5a2cdf3d506dce6c3))
- **pixels,uniform:** improve build logic ([0c84e24](https://github.com/fuf-stack/uniform/commit/0c84e245547978b278b43021bfd9268bc3720875))
- **pixels:** add exports definition ([052874c](https://github.com/fuf-stack/uniform/commit/052874c5d6709b5aa31e10f6f4a34ac40dd20c3d))
- **pixels:** add hooks ([4ab0414](https://github.com/fuf-stack/uniform/commit/4ab0414df62ad9b14aed61ab8c04a60df0a64aff))
- **pixels:** add npm publish config ([e148803](https://github.com/fuf-stack/uniform/commit/e148803d5259943dd53e059d1fa1c506556f03d9))
- **pixels:** add prop to disable button animations ([5442509](https://github.com/fuf-stack/uniform/commit/54425098f4c1833ded4b6edfbe0582800147647b))
- **pixels:** export all types in Menu ([3702054](https://github.com/fuf-stack/uniform/commit/37020547004e6bb9fda156a9524e2a5e637f499d))
- **pixels:** export JsonProps ([195489f](https://github.com/fuf-stack/uniform/commit/195489f6c64faa0da91c44a62907f16680b02027))
- **pixels:** export modalSizeOptions in Modal ([626d73b](https://github.com/fuf-stack/uniform/commit/626d73b2fc67a271fcda950e30e1c64bf7f02755))
- **pixels:** export tooltipPlacementOptions in Popover ([d1235b2](https://github.com/fuf-stack/uniform/commit/d1235b2c4487b35176bdc6c52e00593605a9bd24))
- **pixels:** fix exports definition ([ab58ff9](https://github.com/fuf-stack/uniform/commit/ab58ff9464fe41327fce7fd03b083e57b9fbfaaf))
- **pixels:** fix indes of Tooltip ([4eaaaf7](https://github.com/fuf-stack/uniform/commit/4eaaaf7d9c07f8c66bf2b66f5c7b5dee9fcfbd1d))
- **pixels:** fix Menu snapshots ([62c29b3](https://github.com/fuf-stack/uniform/commit/62c29b39eb673aa8ad66ad2e0df891f606a8656f))
- **pixels:** fix passing refs to Menu ([2a5add8](https://github.com/fuf-stack/uniform/commit/2a5add8aca28b0f60475b929cb012f25d2dbf3a8))
- **pixels:** fixed jumping copy icon in Json component ([2c558f5](https://github.com/fuf-stack/uniform/commit/2c558f507f3b5b8ac87f263745d16388db5260e7))
- **pixels:** move components into components folder ([9da42b1](https://github.com/fuf-stack/uniform/commit/9da42b10afe5a65351c93850139531659d1f6780))
- **pixels:** refactor Json component ([e98be37](https://github.com/fuf-stack/uniform/commit/e98be374740e65ba6524d244165e0861ac9a9a22))
- **pixels:** remove components folder again ([5eb5281](https://github.com/fuf-stack/uniform/commit/5eb5281eedf695436e13077f367244ec6bea0f8d))
- **pixels:** remove Json styles ([ed92af4](https://github.com/fuf-stack/uniform/commit/ed92af44771a6b27893ec89375906e6b8009aaec))
- **pixels:** some refactorings in Menu component ([40b779a](https://github.com/fuf-stack/uniform/commit/40b779a7f5b59e1f769520167e026007343ecc68))
- **pixels:** try to fix build ([61b9e0d](https://github.com/fuf-stack/uniform/commit/61b9e0d6218e1b09bd7ff5b4653a9738ac446c09))
- **pixels:** try to use @uiw/react-json-view in Json ([8d9773f](https://github.com/fuf-stack/uniform/commit/8d9773f75236fa1485ee9cef653fa9c76e594777))
- **pixels:** udate all component index exports ([17a6044](https://github.com/fuf-stack/uniform/commit/17a6044d0920de008c735fb0f40dfcc37b325f01))
- **pixels:** update dependency @uiw/react-json-view to v2.0.0-alpha.24 ([76c377f](https://github.com/fuf-stack/uniform/commit/76c377f5510a24665e893d148dfcd41c4d9cf97b))
- **pixels:** update homepage ([8e9ef13](https://github.com/fuf-stack/uniform/commit/8e9ef13d9ae2014b2795d38e7f0d2e8e9d7e7d4f))
- **pixels:** update snapshots ([99bbe4a](https://github.com/fuf-stack/uniform/commit/99bbe4acf33d11046f554cee46cc7c87264bb20f))
- **uniform:** update dependency react-icons to v5.1.0 ([ac6152a](https://github.com/fuf-stack/uniform/commit/ac6152ad6668f238031e9a0560b0d015063cb741))
- **uniform:** update dependency tailwind-variants to v0.2.1 ([98d2509](https://github.com/fuf-stack/uniform/commit/98d25090b18f1b766b4bf39fce54ab6a24b7d8b1))

## [0.3.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.3.1...pixels-v0.3.2) (2024-04-16)

### Bug Fixes

- **pixels:** export modalSizeOptions in Modal ([85112e5](https://github.com/fuf-stack/uniform/commit/85112e526e39761a230dad3c15a5052bc2256cb9))
- **pixels:** export tooltipPlacementOptions in Popover ([5589aef](https://github.com/fuf-stack/uniform/commit/5589aef5f540ace137bbeed865f6b189a8990981))
- **pixels:** fix indes of Tooltip ([725ff9f](https://github.com/fuf-stack/uniform/commit/725ff9f5d16db921839cbcca98fc0d41b75cc859))

## [0.3.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.3.0...pixels-v0.3.1) (2024-04-16)

### Bug Fixes

- **pixels:** export all types in Menu ([e9d1304](https://github.com/fuf-stack/uniform/commit/e9d1304f1b2e0f5677d66537d839436e55fe6974))

## [0.3.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.2.5...pixels-v0.3.0) (2024-04-16)

### Features

- **uniform:** add initial package ([c189b28](https://github.com/fuf-stack/uniform/commit/c189b287a83d43f41db715de8a9d5ebe0a558a1d))

### Bug Fixes

- **pixels,uniform:** improve build logic ([adc013d](https://github.com/fuf-stack/uniform/commit/adc013df9f12403acb6beeff0891b0f698a78701))
- **pixels:** fixed jumping copy icon in Json component ([135dd00](https://github.com/fuf-stack/uniform/commit/135dd00eb9838d021f68aa9f9e790706012adb77))

## [0.2.5](https://github.com/fuf-stack/uniform/compare/pixels-v0.2.4...pixels-v0.2.5) (2024-04-15)

### Bug Fixes

- **pixels:** udate all component index exports ([17a6044](https://github.com/fuf-stack/uniform/commit/17a6044d0920de008c735fb0f40dfcc37b325f01))

## [0.2.4](https://github.com/fuf-stack/uniform/compare/pixels-v0.2.3...pixels-v0.2.4) (2024-04-14)

### Bug Fixes

- **pixels:** refactor Json component ([e98be37](https://github.com/fuf-stack/uniform/commit/e98be374740e65ba6524d244165e0861ac9a9a22))
- **pixels:** update snapshots ([99bbe4a](https://github.com/fuf-stack/uniform/commit/99bbe4acf33d11046f554cee46cc7c87264bb20f))

## [0.2.3](https://github.com/fuf-stack/uniform/compare/pixels-v0.2.2...pixels-v0.2.3) (2024-04-14)

### Bug Fixes

- **pixels:** try to use @uiw/react-json-view in Json ([8d9773f](https://github.com/fuf-stack/uniform/commit/8d9773f75236fa1485ee9cef653fa9c76e594777))

## [0.2.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.2.1...pixels-v0.2.2) (2024-04-14)

### Bug Fixes

- **pixels:** export JsonProps ([195489f](https://github.com/fuf-stack/uniform/commit/195489f6c64faa0da91c44a62907f16680b02027))

## [0.2.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.2.0...pixels-v0.2.1) (2024-04-14)

### Bug Fixes

- **pixels:** remove Json styles ([ed92af4](https://github.com/fuf-stack/uniform/commit/ed92af44771a6b27893ec89375906e6b8009aaec))
- **pixels:** try to fix build ([61b9e0d](https://github.com/fuf-stack/uniform/commit/61b9e0d6218e1b09bd7ff5b4653a9738ac446c09))

## [0.2.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.1.2...pixels-v0.2.0) (2024-04-14)

### Features

- **pixels:** add Json component ([9635444](https://github.com/fuf-stack/uniform/commit/96354443067d20d68bfa5749199612de0f0a0adc))

## [0.1.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.1.1...pixels-v0.1.2) (2024-04-14)

### Bug Fixes

- **pixels:** fix Menu snapshots ([62c29b3](https://github.com/fuf-stack/uniform/commit/62c29b39eb673aa8ad66ad2e0df891f606a8656f))
- **pixels:** fix passing refs to Menu ([2a5add8](https://github.com/fuf-stack/uniform/commit/2a5add8aca28b0f60475b929cb012f25d2dbf3a8))

## [0.1.1](https://github.com/fuf-stack/uniform/compare/pixels-v0.1.0...pixels-v0.1.1) (2024-04-14)

### Bug Fixes

- **pixels:** some refactorings in Menu component ([40b779a](https://github.com/fuf-stack/uniform/commit/40b779a7f5b59e1f769520167e026007343ecc68))

## [0.1.0](https://github.com/fuf-stack/uniform/compare/pixels-v0.0.8...pixels-v0.1.0) (2024-04-14)

### Features

- **pixels:** add more components ([90eb0e7](https://github.com/fuf-stack/uniform/commit/90eb0e7750724f0a658725af8d29dbe07f39d682))

## [0.0.8](https://github.com/fuf-stack/uniform/compare/pixels-v0.0.7...pixels-v0.0.8) (2024-04-12)

### Bug Fixes

- **pixels:** update homepage ([8e9ef13](https://github.com/fuf-stack/uniform/commit/8e9ef13d9ae2014b2795d38e7f0d2e8e9d7e7d4f))

## [0.0.7](https://github.com/fuf-stack/uniform/compare/pixels-v0.0.6...pixels-v0.0.7) (2024-04-12)

### Bug Fixes

- **pixels:** remove components folder again ([5eb5281](https://github.com/fuf-stack/uniform/commit/5eb5281eedf695436e13077f367244ec6bea0f8d))

## [0.0.6](https://github.com/fuf-stack/uniform/compare/pixels-v0.0.5...pixels-v0.0.6) (2024-04-12)

### Bug Fixes

- **pixels:** add hooks ([4ab0414](https://github.com/fuf-stack/uniform/commit/4ab0414df62ad9b14aed61ab8c04a60df0a64aff))

## [0.0.5](https://github.com/fuf-stack/uniform/compare/pixels-v0.0.4...pixels-v0.0.5) (2024-04-12)

### Bug Fixes

- **pixels:** move components into components folder ([9da42b1](https://github.com/fuf-stack/uniform/commit/9da42b10afe5a65351c93850139531659d1f6780))

## [0.0.4](https://github.com/fuf-stack/uniform/compare/pixels-v0.0.3...pixels-v0.0.4) (2024-04-12)

### Bug Fixes

- **pixels:** fix exports definition ([ab58ff9](https://github.com/fuf-stack/uniform/commit/ab58ff9464fe41327fce7fd03b083e57b9fbfaaf))

## [0.0.3](https://github.com/fuf-stack/uniform/compare/pixels-v0.0.2...pixels-v0.0.3) (2024-04-12)

### Bug Fixes

- **pixels:** add exports definition ([052874c](https://github.com/fuf-stack/uniform/commit/052874c5d6709b5aa31e10f6f4a34ac40dd20c3d))

## [0.0.2](https://github.com/fuf-stack/uniform/compare/pixels-v0.0.1...pixels-v0.0.2) (2024-04-12)

### Bug Fixes

- **pixels:** add npm publish config ([e148803](https://github.com/fuf-stack/uniform/commit/e148803d5259943dd53e059d1fa1c506556f03d9))

## 0.0.1 (2024-04-12)

### Features

- **pixels:** add inital package ([ad580ee](https://github.com/fuf-stack/uniform/commit/ad580eec37a2fefc5a61e08ce25c8e0328ba582f))

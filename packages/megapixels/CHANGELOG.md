# Changelog

## [2.0.0-next.10](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.9...megapixels-v2.0.0-next.10) (2026-12-14)


### Bug Fixes

* **deps:** update dependency @tanstack/react-virtual to v3.14.29 ([#2064](https://github.com/fuf-stack/pixels/issues/2064)) ([3cc5c32](https://github.com/fuf-stack/pixels/commit/3cc5c324a71703b69b5a3b207d605a382418ab04))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 2.0.0-next.12

## [2.0.0-next.9](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.8...megapixels-v2.0.0-next.9) (2026-12-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 2.0.0-next.11

## [2.0.0-next.8](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.7...megapixels-v2.0.0-next.8) (2026-12-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 2.0.0-next.8
    * @fuf-stack/uniform bumped to 2.0.0-next.10

## [2.0.0-next.7](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.6...megapixels-v2.0.0-next.7) (2026-12-08)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 2.0.0-next.9
    * @fuf-stack/veto bumped to 2.0.0-next.4

## [2.0.0-next.6](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.5...megapixels-v2.0.0-next.6) (2026-12-07)


### Bug Fixes

* **deps:** update dependency @tanstack/react-virtual to v3.14.27 ([#2041](https://github.com/fuf-stack/pixels/issues/2041)) ([a691d79](https://github.com/fuf-stack/pixels/commit/a691d7903f44f564c55420ebd696647bfeb296f4))
* **deps:** update dependency @tanstack/react-virtual to v3.14.28 ([#2045](https://github.com/fuf-stack/pixels/issues/2045)) ([13ce118](https://github.com/fuf-stack/pixels/commit/13ce11845ebd49630467a086f50ea6a1f21396ac))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.5
    * @fuf-stack/pixels bumped to 2.0.0-next.7
    * @fuf-stack/uniform bumped to 2.0.0-next.8

## [2.0.0-next.5](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.4...megapixels-v2.0.0-next.5) (2026-12-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.4
    * @fuf-stack/pixels bumped to 2.0.0-next.6
    * @fuf-stack/uniform bumped to 2.0.0-next.7

## [2.0.0-next.4](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.3...megapixels-v2.0.0-next.4) (2026-11-27)


### Features

* **pixels-theme:** derive class merging from the project's Tailwind theme ([a0c7413](https://github.com/fuf-stack/pixels/commit/a0c74136be6468837d204e8c7ea06048fdf54675))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.3
    * @fuf-stack/pixels bumped to 2.0.0-next.5
    * @fuf-stack/uniform bumped to 2.0.0-next.6

## [2.0.0-next.3](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.2...megapixels-v2.0.0-next.3) (2026-11-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.2
    * @fuf-stack/pixels bumped to 2.0.0-next.4
    * @fuf-stack/uniform bumped to 2.0.0-next.5

## [2.0.0-next.2](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.1...megapixels-v2.0.0-next.2) (2026-11-23)


### Features

* **uniform:** unify field label and helper styles ([9a1b71c](https://github.com/fuf-stack/pixels/commit/9a1b71cb23f3cc6ec3d5cc0abd91f45295a56695))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 2.0.0-next.4

## [2.0.0-next.1](https://github.com/fuf-stack/pixels/compare/megapixels-v2.0.0-next.0...megapixels-v2.0.0-next.1) (2026-11-23)


### ⚠ BREAKING CHANGES

* **megapixels:** DataTable uses feature-bound TanStack Table v9 column and row types. Import DataTableColumnDef and DataTableRow from @fuf-stack/megapixels/DataTable, use sortFn instead of sortingFn, and table.state instead of table.getState().
* Remove the pixel-utils heroui export and public Uniform useInput, useUniformField and useUniformFieldArray hook exports. Applications must import pixel-utils/tokens.css, configure Tailwind source scanning and replace custom --heroui-* variables with --pixel-* variables. Custom fields must migrate to the supported controller and form-context APIs. Selectors targeting removed internal markup or state attributes must migrate to the documented slots and supported attributes.

### Features

* **megapixels:** close all notifications when notification.close() has no id ([41406c0](https://github.com/fuf-stack/pixels/commit/41406c03de86165ba5ededd178da1843cb6f8b26))
* replace HeroUI with owned components and Tailwind 4 styling ([df27899](https://github.com/fuf-stack/pixels/commit/df27899a1675df276d40bebc7ae745e3dc31be5a))
* **uniform:** add readOnly to form fields ([44c72f5](https://github.com/fuf-stack/pixels/commit/44c72f599dd0d75747683b5206dd0174fab07757))
* **uniform:** add readOnly to form fields in next ([c48677a](https://github.com/fuf-stack/pixels/commit/c48677adc6fe0aca4cdea8b80b8f504b7081dec1))


### Bug Fixes

* **deps:** update dependency @base-ui/react to v1.9.0 ([563f990](https://github.com/fuf-stack/pixels/commit/563f9900741c9a668f142ca7a6fc7028abb33b2d))
* **deps:** update dependency @base-ui/react to v1.9.0 ([a6752ac](https://github.com/fuf-stack/pixels/commit/a6752ac864e1a2c12d2c29dce90b58231b6e03db))
* **deps:** update dependency @tanstack/react-table to v9 ([9000dc9](https://github.com/fuf-stack/pixels/commit/9000dc945c202bb8089d7c16133522ebcb93e593))
* **deps:** update dependency @tanstack/react-table to v9 ([8d0e6ef](https://github.com/fuf-stack/pixels/commit/8d0e6ef60da85cdfe73b1d1b56670ff2c259e69e))
* **deps:** update dependency @tanstack/react-virtual to v3.14.15 ([#1935](https://github.com/fuf-stack/pixels/issues/1935)) ([11584d0](https://github.com/fuf-stack/pixels/commit/11584d0ce3042854227a5be162bad9061cae6c20))
* **deps:** update dependency @tanstack/react-virtual to v3.14.17 ([#1938](https://github.com/fuf-stack/pixels/issues/1938)) ([9d99c43](https://github.com/fuf-stack/pixels/commit/9d99c43c4a18957a9a5804fcd835cb3849cf1186))
* **deps:** update dependency @tanstack/react-virtual to v3.14.18 ([#1941](https://github.com/fuf-stack/pixels/issues/1941)) ([cd4dc7e](https://github.com/fuf-stack/pixels/commit/cd4dc7efd8a3614939931874e53e482fbda95e99))
* **deps:** update dependency @tanstack/react-virtual to v3.14.19 ([#1943](https://github.com/fuf-stack/pixels/issues/1943)) ([c5f9e5d](https://github.com/fuf-stack/pixels/commit/c5f9e5da396124ade08ea1a7c922257e625d4852))
* **deps:** update dependency @tanstack/react-virtual to v3.14.20 ([#1949](https://github.com/fuf-stack/pixels/issues/1949)) ([b77c1cb](https://github.com/fuf-stack/pixels/commit/b77c1cbafae9071425275a2451951382355923b8))
* **deps:** update dependency @tanstack/react-virtual to v3.14.21 ([#1952](https://github.com/fuf-stack/pixels/issues/1952)) ([9a3ba4c](https://github.com/fuf-stack/pixels/commit/9a3ba4cb1227bfb2623a1be7982e9212254c9344))
* **deps:** update dependency @tanstack/react-virtual to v3.14.22 ([#1958](https://github.com/fuf-stack/pixels/issues/1958)) ([360d606](https://github.com/fuf-stack/pixels/commit/360d60656be8c4eaceb34e1bc82dd7840d9971a9))
* **deps:** update dependency @tanstack/react-virtual to v3.14.23 ([#1963](https://github.com/fuf-stack/pixels/issues/1963)) ([028a9a5](https://github.com/fuf-stack/pixels/commit/028a9a52b6736c823a521f8f15332d6ba632d436))
* **deps:** update dependency @tanstack/react-virtual to v3.14.24 ([#1970](https://github.com/fuf-stack/pixels/issues/1970)) ([9744ca5](https://github.com/fuf-stack/pixels/commit/9744ca5ded921b7d0e07a719998f52502fd7a55a))
* **deps:** update dependency sonner to v2.0.8 ([9c11a80](https://github.com/fuf-stack/pixels/commit/9c11a80b9dda79f0b155e71a290c5012ae30909f))
* **megapixels:** migrate DataTable to TanStack Table v9 ([956e27f](https://github.com/fuf-stack/pixels/commit/956e27f30f8e3663bb8932abed8e8809c244a9c6))
* **release:** merge main into next and repair prerelease bootstrap ([3bb219d](https://github.com/fuf-stack/pixels/commit/3bb219d42bbba9bdff8612e27209d142ff26ca63))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 2.0.0-next.3
    * @fuf-stack/uniform bumped to 2.0.0-next.3
    * @fuf-stack/veto bumped to 2.0.0-next.3

## [1.0.0-next.2](https://github.com/fuf-stack/pixels/compare/megapixels-v1.0.0-next.1...megapixels-v1.0.0-next.2) (2026-11-13)


### ⚠ BREAKING CHANGES

* **megapixels:** DataTable uses feature-bound TanStack Table v9 column and row types. Import DataTableColumnDef and DataTableRow from @fuf-stack/megapixels/DataTable, use sortFn instead of sortingFn, and table.state instead of table.getState().

### Features

* **megapixels:** close all notifications when notification.close() has no id ([41406c0](https://github.com/fuf-stack/pixels/commit/41406c03de86165ba5ededd178da1843cb6f8b26))


### Bug Fixes

* **deps:** update dependency @base-ui/react to v1.9.0 ([563f990](https://github.com/fuf-stack/pixels/commit/563f9900741c9a668f142ca7a6fc7028abb33b2d))
* **deps:** update dependency @base-ui/react to v1.9.0 ([a6752ac](https://github.com/fuf-stack/pixels/commit/a6752ac864e1a2c12d2c29dce90b58231b6e03db))
* **deps:** update dependency @tanstack/react-table to v9 ([9000dc9](https://github.com/fuf-stack/pixels/commit/9000dc945c202bb8089d7c16133522ebcb93e593))
* **deps:** update dependency @tanstack/react-table to v9 ([8d0e6ef](https://github.com/fuf-stack/pixels/commit/8d0e6ef60da85cdfe73b1d1b56670ff2c259e69e))
* **deps:** update dependency @tanstack/react-virtual to v3.14.17 ([#1938](https://github.com/fuf-stack/pixels/issues/1938)) ([9d99c43](https://github.com/fuf-stack/pixels/commit/9d99c43c4a18957a9a5804fcd835cb3849cf1186))
* **deps:** update dependency @tanstack/react-virtual to v3.14.18 ([#1941](https://github.com/fuf-stack/pixels/issues/1941)) ([cd4dc7e](https://github.com/fuf-stack/pixels/commit/cd4dc7efd8a3614939931874e53e482fbda95e99))
* **deps:** update dependency @tanstack/react-virtual to v3.14.19 ([#1943](https://github.com/fuf-stack/pixels/issues/1943)) ([c5f9e5d](https://github.com/fuf-stack/pixels/commit/c5f9e5da396124ade08ea1a7c922257e625d4852))
* **deps:** update dependency @tanstack/react-virtual to v3.14.20 ([#1949](https://github.com/fuf-stack/pixels/issues/1949)) ([b77c1cb](https://github.com/fuf-stack/pixels/commit/b77c1cbafae9071425275a2451951382355923b8))
* **deps:** update dependency @tanstack/react-virtual to v3.14.21 ([#1952](https://github.com/fuf-stack/pixels/issues/1952)) ([9a3ba4c](https://github.com/fuf-stack/pixels/commit/9a3ba4cb1227bfb2623a1be7982e9212254c9344))
* **deps:** update dependency @tanstack/react-virtual to v3.14.22 ([#1958](https://github.com/fuf-stack/pixels/issues/1958)) ([360d606](https://github.com/fuf-stack/pixels/commit/360d60656be8c4eaceb34e1bc82dd7840d9971a9))
* **deps:** update dependency @tanstack/react-virtual to v3.14.23 ([#1963](https://github.com/fuf-stack/pixels/issues/1963)) ([028a9a5](https://github.com/fuf-stack/pixels/commit/028a9a52b6736c823a521f8f15332d6ba632d436))
* **deps:** update dependency sonner to v2.0.8 ([9c11a80](https://github.com/fuf-stack/pixels/commit/9c11a80b9dda79f0b155e71a290c5012ae30909f))
* **megapixels:** migrate DataTable to TanStack Table v9 ([956e27f](https://github.com/fuf-stack/pixels/commit/956e27f30f8e3663bb8932abed8e8809c244a9c6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 2.0.0-next.2
    * @fuf-stack/uniform bumped to 2.0.0-next.2
    * @fuf-stack/veto bumped to 2.0.0-next.2

## [1.0.0-next.1](https://github.com/fuf-stack/pixels/compare/megapixels-v1.0.0-next.0...megapixels-v1.0.0-next.1) (2026-10-25)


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
    * @fuf-stack/pixels bumped to 2.0.0-next.1
    * @fuf-stack/uniform bumped to 2.0.0-next.1
    * @fuf-stack/veto bumped to 2.0.0-next.1

## [1.1.3](https://github.com/fuf-stack/pixels/compare/megapixels-v1.1.2...megapixels-v1.1.3) (2026-12-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.32.0

## [1.1.2](https://github.com/fuf-stack/pixels/compare/megapixels-v1.1.1...megapixels-v1.1.2) (2026-12-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.31.1
    * @fuf-stack/veto bumped to 1.11.2

## [1.1.1](https://github.com/fuf-stack/pixels/compare/megapixels-v1.1.0...megapixels-v1.1.1) (2026-12-07)


### Bug Fixes

* **deps:** update dependency @tanstack/react-virtual to v3.14.27 ([#2041](https://github.com/fuf-stack/pixels/issues/2041)) ([a691d79](https://github.com/fuf-stack/pixels/commit/a691d7903f44f564c55420ebd696647bfeb296f4))
* **deps:** update dependency @tanstack/react-virtual to v3.14.28 ([#2045](https://github.com/fuf-stack/pixels/issues/2045)) ([13ce118](https://github.com/fuf-stack/pixels/commit/13ce11845ebd49630467a086f50ea6a1f21396ac))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.5.1
    * @fuf-stack/pixels bumped to 1.15.2
    * @fuf-stack/uniform bumped to 1.31.0

## [1.1.0](https://github.com/fuf-stack/pixels/compare/megapixels-v1.0.1...megapixels-v1.1.0) (2026-11-23)


### Features

* **uniform:** add readOnly to form fields ([5d80818](https://github.com/fuf-stack/pixels/commit/5d80818de4bf35c5e336b7392bf2ad25e858e8ef))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.30.0

## [1.0.1](https://github.com/fuf-stack/pixels/compare/megapixels-v1.0.0...megapixels-v1.0.1) (2026-11-18)


### Bug Fixes

* **deps:** update dependency @tanstack/react-virtual to v3.14.25 ([#1981](https://github.com/fuf-stack/pixels/issues/1981)) ([aca33ea](https://github.com/fuf-stack/pixels/commit/aca33ea5a95eaf4ea264bd5c908b3535f0dd2093))
* **deps:** update dependency @tanstack/react-virtual to v3.14.26 ([#1991](https://github.com/fuf-stack/pixels/issues/1991)) ([b4f11e0](https://github.com/fuf-stack/pixels/commit/b4f11e0b862ac37e75558fb0aa0e008f4707d9a8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.5.0
    * @fuf-stack/pixels bumped to 1.15.1
    * @fuf-stack/uniform bumped to 1.29.0

## [1.0.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.17.1...megapixels-v1.0.0) (2026-11-13)


### ⚠ BREAKING CHANGES

* **megapixels:** DataTable uses feature-bound TanStack Table v9 column and row types. Import DataTableColumnDef and DataTableRow from @fuf-stack/megapixels/DataTable, use sortFn instead of sortingFn, and table.state instead of table.getState().

### Features

* **megapixels:** close all notifications when notification.close() has no id ([41406c0](https://github.com/fuf-stack/pixels/commit/41406c03de86165ba5ededd178da1843cb6f8b26))


### Bug Fixes

* **deps:** update dependency @base-ui/react to v1.9.0 ([563f990](https://github.com/fuf-stack/pixels/commit/563f9900741c9a668f142ca7a6fc7028abb33b2d))
* **deps:** update dependency @base-ui/react to v1.9.0 ([a6752ac](https://github.com/fuf-stack/pixels/commit/a6752ac864e1a2c12d2c29dce90b58231b6e03db))
* **deps:** update dependency @tanstack/react-table to v9 ([9000dc9](https://github.com/fuf-stack/pixels/commit/9000dc945c202bb8089d7c16133522ebcb93e593))
* **deps:** update dependency @tanstack/react-table to v9 ([8d0e6ef](https://github.com/fuf-stack/pixels/commit/8d0e6ef60da85cdfe73b1d1b56670ff2c259e69e))
* **deps:** update dependency @tanstack/react-virtual to v3.14.14 ([#1926](https://github.com/fuf-stack/pixels/issues/1926)) ([6e7f074](https://github.com/fuf-stack/pixels/commit/6e7f0744b58b365fe803720d1808f88aa706e092))
* **deps:** update dependency @tanstack/react-virtual to v3.14.15 ([#1935](https://github.com/fuf-stack/pixels/issues/1935)) ([11584d0](https://github.com/fuf-stack/pixels/commit/11584d0ce3042854227a5be162bad9061cae6c20))
* **deps:** update dependency @tanstack/react-virtual to v3.14.17 ([#1938](https://github.com/fuf-stack/pixels/issues/1938)) ([9d99c43](https://github.com/fuf-stack/pixels/commit/9d99c43c4a18957a9a5804fcd835cb3849cf1186))
* **deps:** update dependency @tanstack/react-virtual to v3.14.18 ([#1941](https://github.com/fuf-stack/pixels/issues/1941)) ([cd4dc7e](https://github.com/fuf-stack/pixels/commit/cd4dc7efd8a3614939931874e53e482fbda95e99))
* **deps:** update dependency @tanstack/react-virtual to v3.14.19 ([#1943](https://github.com/fuf-stack/pixels/issues/1943)) ([c5f9e5d](https://github.com/fuf-stack/pixels/commit/c5f9e5da396124ade08ea1a7c922257e625d4852))
* **deps:** update dependency @tanstack/react-virtual to v3.14.20 ([#1949](https://github.com/fuf-stack/pixels/issues/1949)) ([b77c1cb](https://github.com/fuf-stack/pixels/commit/b77c1cbafae9071425275a2451951382355923b8))
* **deps:** update dependency @tanstack/react-virtual to v3.14.21 ([#1952](https://github.com/fuf-stack/pixels/issues/1952)) ([9a3ba4c](https://github.com/fuf-stack/pixels/commit/9a3ba4cb1227bfb2623a1be7982e9212254c9344))
* **deps:** update dependency @tanstack/react-virtual to v3.14.22 ([#1958](https://github.com/fuf-stack/pixels/issues/1958)) ([360d606](https://github.com/fuf-stack/pixels/commit/360d60656be8c4eaceb34e1bc82dd7840d9971a9))
* **deps:** update dependency @tanstack/react-virtual to v3.14.23 ([#1963](https://github.com/fuf-stack/pixels/issues/1963)) ([028a9a5](https://github.com/fuf-stack/pixels/commit/028a9a52b6736c823a521f8f15332d6ba632d436))
* **deps:** update dependency @tanstack/react-virtual to v3.14.24 ([#1970](https://github.com/fuf-stack/pixels/issues/1970)) ([9744ca5](https://github.com/fuf-stack/pixels/commit/9744ca5ded921b7d0e07a719998f52502fd7a55a))
* **deps:** update dependency sonner to v2.0.8 ([9c11a80](https://github.com/fuf-stack/pixels/commit/9c11a80b9dda79f0b155e71a290c5012ae30909f))
* **megapixels:** migrate DataTable to TanStack Table v9 ([956e27f](https://github.com/fuf-stack/pixels/commit/956e27f30f8e3663bb8932abed8e8809c244a9c6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.15.0
    * @fuf-stack/uniform bumped to 1.28.1
    * @fuf-stack/veto bumped to 1.11.1

## [0.17.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.17.0...megapixels-v0.17.1) (2026-10-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.4.1
    * @fuf-stack/pixels bumped to 1.14.1
    * @fuf-stack/uniform bumped to 1.28.0

## [0.17.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.16.1...megapixels-v0.17.0) (2026-10-14)


### Features

* expand verification and contribution tooling ([cf200f0](https://github.com/fuf-stack/pixels/commit/cf200f0f6985e010b34b81eed494356c27099d55))


### Bug Fixes

* **deps:** update dependency @base-ui/react to v1.8.0 ([d8e688f](https://github.com/fuf-stack/pixels/commit/d8e688fc84feefbee830d5b9ac84e77ad80b7f8d))
* **deps:** update dependency @base-ui/react to v1.8.0 ([59a5006](https://github.com/fuf-stack/pixels/commit/59a50068319ef29cf2313f38abe9eeeaa44d817b))
* **deps:** update dependency @tanstack/react-virtual to v3.14.10 ([#1852](https://github.com/fuf-stack/pixels/issues/1852)) ([b47c480](https://github.com/fuf-stack/pixels/commit/b47c480428d8d987981a92b6daea5b3edb5bc057))
* **deps:** update dependency @tanstack/react-virtual to v3.14.13 ([#1890](https://github.com/fuf-stack/pixels/issues/1890)) ([32fb151](https://github.com/fuf-stack/pixels/commit/32fb151cbfee0d5c53a7eaf61a434b412a8e2660))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.4.0
    * @fuf-stack/pixels bumped to 1.14.0
    * @fuf-stack/uniform bumped to 1.27.0
    * @fuf-stack/veto bumped to 1.11.0

## [0.16.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.16.0...megapixels-v0.16.1) (2026-08-13)


### Bug Fixes

* **deps:** update dependency @base-ui/react to v1.7.0 ([#1838](https://github.com/fuf-stack/pixels/issues/1838)) ([09842f7](https://github.com/fuf-stack/pixels/commit/09842f74c0181856c4f8552ff777e5114428a05d))
* **deps:** update dependency @tanstack/react-virtual to v3.14.9 ([#1822](https://github.com/fuf-stack/pixels/issues/1822)) ([508afad](https://github.com/fuf-stack/pixels/commit/508afad6c63c307c9308491081912af980c2b8a1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.3.2
    * @fuf-stack/pixels bumped to 1.13.2
    * @fuf-stack/uniform bumped to 1.26.1
    * @fuf-stack/veto bumped to 1.10.0

## [0.16.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.15.0...megapixels-v0.16.0) (2026-07-29)


### Features

* **uniform,megapixels:** add className slots to Form and FormDebugViewer ([2fed04a](https://github.com/fuf-stack/pixels/commit/2fed04a1caf0e4a080071463b3f53e8d282f20a0))


### Bug Fixes

* **deps:** update dependency @tanstack/react-virtual to v3.14.6 ([#1784](https://github.com/fuf-stack/pixels/issues/1784)) ([58b739b](https://github.com/fuf-stack/pixels/commit/58b739b19e94be97a658112fec99d56dd7486ffe))
* **deps:** update dependency @tanstack/react-virtual to v3.14.7 ([#1805](https://github.com/fuf-stack/pixels/issues/1805)) ([4d87f94](https://github.com/fuf-stack/pixels/commit/4d87f945d2026c3a11b81e3e50a74f15646dc8f5))
* **deps:** update dependency @tanstack/react-virtual to v3.14.8 ([#1811](https://github.com/fuf-stack/pixels/issues/1811)) ([3ecef48](https://github.com/fuf-stack/pixels/commit/3ecef4802e0e3db8e0ba169a08b4260e3fcaa740))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.3.1
    * @fuf-stack/pixels bumped to 1.13.1
    * @fuf-stack/uniform bumped to 1.26.0

## [0.15.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.14.4...megapixels-v0.15.0) (2026-07-17)


### Features

* build esm only, no cjs anymore ([7856711](https://github.com/fuf-stack/pixels/commit/78567111820395bb9b0017c04820e0c8efea0e9f))


### Bug Fixes

* **deps:** update dependency @tanstack/react-virtual to v3.14.5 ([62eb634](https://github.com/fuf-stack/pixels/commit/62eb63491e833221d68e633dbd28d3ef491ea257))
* **deps:** update dependency react-icons to v5.7.0 ([#1769](https://github.com/fuf-stack/pixels/issues/1769)) ([22db442](https://github.com/fuf-stack/pixels/commit/22db442b51cb3de20cf9962a619c7872019a842d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.3.0
    * @fuf-stack/pixel-utils bumped to 1.4.0
    * @fuf-stack/pixels bumped to 1.13.0
    * @fuf-stack/uniform bumped to 1.25.0
    * @fuf-stack/veto bumped to 1.9.0

## [0.14.4](https://github.com/fuf-stack/pixels/compare/megapixels-v0.14.3...megapixels-v0.14.4) (2026-07-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.24.12

## [0.14.3](https://github.com/fuf-stack/pixels/compare/megapixels-v0.14.2...megapixels-v0.14.3) (2026-07-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.12.1
    * @fuf-stack/uniform bumped to 1.24.11

## [0.14.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.14.1...megapixels-v0.14.2) (2026-07-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.24.10
    * @fuf-stack/veto bumped to 1.8.0

## [0.14.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.14.0...megapixels-v0.14.1) (2026-07-05)


### Bug Fixes

* **megapixels:** fix some imports for cjs compatibility ([fc9ad2a](https://github.com/fuf-stack/pixels/commit/fc9ad2af1bd3db39476b65162b03dda499cf3b4e))

## [0.14.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.13.5...megapixels-v0.14.0) (2026-07-05)


### Features

* **megapixels,pixels:** add DataTable component ([e3077cb](https://github.com/fuf-stack/pixels/commit/e3077cb907a9776f76c5cf398d5067fdfacceb3f))
* **megapixels:** add expandable DataTable rows ([ee5f1f6](https://github.com/fuf-stack/pixels/commit/ee5f1f6853dabc17ae1b2c38a24c2b0d7c8d0b18))
* **megapixels:** add infinite scroll and virtualization to DataTable, add VirtualList component ([14940d6](https://github.com/fuf-stack/pixels/commit/14940d619b29874e4ffb4412d421ce82a41ad83e))
* **megapixels:** support expandable sub DataTable rows ([98f082f](https://github.com/fuf-stack/pixels/commit/98f082fce3897771b362050ff219244650290ddf))
* **pixels,megapixels:** integrate ScrollShadow with virtualized infinite scroll ([2618186](https://github.com/fuf-stack/pixels/commit/26181865a55c33e212af123c7b0aefc6f5dd940d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.12.0
    * @fuf-stack/uniform bumped to 1.24.9

## [0.13.5](https://github.com/fuf-stack/pixels/compare/megapixels-v0.13.4...megapixels-v0.13.5) (2026-07-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.24.8
    * @fuf-stack/veto bumped to 1.7.4

## [0.13.4](https://github.com/fuf-stack/pixels/compare/megapixels-v0.13.3...megapixels-v0.13.4) (2026-06-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.24.7

## [0.13.3](https://github.com/fuf-stack/pixels/compare/megapixels-v0.13.2...megapixels-v0.13.3) (2026-06-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.8
    * @fuf-stack/uniform bumped to 1.24.6

## [0.13.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.13.1...megapixels-v0.13.2) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.7
    * @fuf-stack/uniform bumped to 1.24.5

## [0.13.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.13.0...megapixels-v0.13.1) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.6
    * @fuf-stack/uniform bumped to 1.24.4

## [0.13.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.12.0...megapixels-v0.13.0) (2026-06-25)


### Features

* **atelier:** add customizable app frame package with core APIs and story/test coverage ([ecdcabd](https://github.com/fuf-stack/pixels/commit/ecdcabde04430d952011c35db97231f84fee59e9))
* **pixels:** add closeNotification to NotificationRenderProps ([d991d7b](https://github.com/fuf-stack/pixels/commit/d991d7bd5f237d2a12e213a42532d44802165759))


### Bug Fixes

* **pixels:** mark Toaster as react-aria top layer so toasts work over modals ([4c76058](https://github.com/fuf-stack/pixels/commit/4c76058c9f0f7fe928f39a79b67e116520ab0fd3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.5
    * @fuf-stack/uniform bumped to 1.24.3

## [0.12.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.36...megapixels-v0.12.0) (2026-06-17)


### Features

* **megapixels:** added notification Toast over Modal stacked ([da0140a](https://github.com/fuf-stack/pixels/commit/da0140a6bdc37b8a6400db5cda76dd3ea2804adc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.24.2

## [0.11.36](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.35...megapixels-v0.11.36) (2026-06-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.24.1

## [0.11.35](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.34...megapixels-v0.11.35) (2026-06-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.24.0

## [0.11.34](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.33...megapixels-v0.11.34) (2026-06-06)


### Bug Fixes

* **pixels:** some Alert and Toast style fixes ([26f8115](https://github.com/fuf-stack/pixels/commit/26f81157d3a535442504a2ffd749fbb2b6a02e46))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.4
    * @fuf-stack/uniform bumped to 1.23.2

## [0.11.33](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.32...megapixels-v0.11.33) (2026-06-06)


### Bug Fixes

* **pixels:** fix Alert default style ([2028f43](https://github.com/fuf-stack/pixels/commit/2028f43b85ed4cdde979cecb9c7d3719a9b4d770))
* **pixels:** improve Alert styles and stories ([d0aec48](https://github.com/fuf-stack/pixels/commit/d0aec4811477fd1852da3d7226dd88b324214b39))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.3
    * @fuf-stack/uniform bumped to 1.23.1

## [0.11.32](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.31...megapixels-v0.11.32) (2026-06-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.23.0

## [0.11.31](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.30...megapixels-v0.11.31) (2026-06-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.11

## [0.11.30](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.29...megapixels-v0.11.30) (2026-06-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.10

## [0.11.29](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.28...megapixels-v0.11.29) (2026-06-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.9

## [0.11.28](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.27...megapixels-v0.11.28) (2026-06-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.8

## [0.11.27](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.26...megapixels-v0.11.27) (2026-06-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.7

## [0.11.26](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.25...megapixels-v0.11.26) (2026-06-04)


### Bug Fixes

* reformat some code ([f40f4b0](https://github.com/fuf-stack/pixels/commit/f40f4b05a9eb03baf0b1dc972425e79a4cfe0db2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.3.2
    * @fuf-stack/pixels bumped to 1.11.2
    * @fuf-stack/uniform bumped to 1.22.6
    * @fuf-stack/veto bumped to 1.7.3

## [0.11.25](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.24...megapixels-v0.11.25) (2026-06-04)


### Bug Fixes

* add shared dep-bundled dts config and annotate buttonVariants for portable types ([ab3e5d6](https://github.com/fuf-stack/pixels/commit/ab3e5d66fbf84324dd20ecc4db0b097ed1a80e44))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.2.2
    * @fuf-stack/pixel-utils bumped to 1.3.1
    * @fuf-stack/pixels bumped to 1.11.1
    * @fuf-stack/uniform bumped to 1.22.5
    * @fuf-stack/veto bumped to 1.7.2

## [0.11.24](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.23...megapixels-v0.11.24) (2026-06-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.4

## [0.11.23](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.22...megapixels-v0.11.23) (2026-06-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.3

## [0.11.22](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.21...megapixels-v0.11.22) (2026-06-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.0
    * @fuf-stack/uniform bumped to 1.22.2

## [0.11.21](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.20...megapixels-v0.11.21) (2026-06-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.1

## [0.11.20](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.19...megapixels-v0.11.20) (2026-06-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.22.0

## [0.11.19](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.18...megapixels-v0.11.19) (2026-06-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.21.0

## [0.11.18](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.17...megapixels-v0.11.18) (2026-06-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.18

## [0.11.17](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.16...megapixels-v0.11.17) (2026-06-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.2.1
    * @fuf-stack/pixels bumped to 1.10.2
    * @fuf-stack/uniform bumped to 1.20.17

## [0.11.16](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.15...megapixels-v0.11.16) (2026-06-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.16

## [0.11.15](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.14...megapixels-v0.11.15) (2026-05-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.15
    * @fuf-stack/veto bumped to 1.7.1

## [0.11.14](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.13...megapixels-v0.11.14) (2026-05-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.14
    * @fuf-stack/veto bumped to 1.7.0

## [0.11.13](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.12...megapixels-v0.11.13) (2026-05-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.13
    * @fuf-stack/veto bumped to 1.6.0

## [0.11.12](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.11...megapixels-v0.11.12) (2026-05-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.12
    * @fuf-stack/veto bumped to 1.5.6

## [0.11.11](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.10...megapixels-v0.11.11) (2026-05-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.10.1
    * @fuf-stack/uniform bumped to 1.20.11
    * @fuf-stack/veto bumped to 1.5.5

## [0.11.10](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.9...megapixels-v0.11.10) (2026-05-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.10
    * @fuf-stack/veto bumped to 1.5.4

## [0.11.9](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.8...megapixels-v0.11.9) (2026-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.9
    * @fuf-stack/veto bumped to 1.5.3

## [0.11.8](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.7...megapixels-v0.11.8) (2026-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.8
    * @fuf-stack/veto bumped to 1.5.2

## [0.11.7](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.6...megapixels-v0.11.7) (2026-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.7
    * @fuf-stack/veto bumped to 1.5.1

## [0.11.6](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.5...megapixels-v0.11.6) (2026-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.6
    * @fuf-stack/veto bumped to 1.5.0

## [0.11.5](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.4...megapixels-v0.11.5) (2026-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.5
    * @fuf-stack/veto bumped to 1.4.1

## [0.11.4](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.3...megapixels-v0.11.4) (2026-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.4
    * @fuf-stack/veto bumped to 1.4.0

## [0.11.3](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.2...megapixels-v0.11.3) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.3
    * @fuf-stack/veto bumped to 1.3.0

## [0.11.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.1...megapixels-v0.11.2) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.2
    * @fuf-stack/veto bumped to 1.2.1

## [0.11.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.11.0...megapixels-v0.11.1) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.20.1
    * @fuf-stack/veto bumped to 1.2.0

## [0.11.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.10.5...megapixels-v0.11.0) (2026-05-21)


### Features

* upgrade to typescript v6 ([ca06ae3](https://github.com/fuf-stack/pixels/commit/ca06ae3de100d5521c693ffbc669b88f964e568e))


### Bug Fixes

* **deps:** update [@heroui](https://github.com/heroui) monorepo ([f323f7b](https://github.com/fuf-stack/pixels/commit/f323f7b28e35084f6812c6cd93c77efb76faa912))
* **deps:** update dependency zod to v4.4.3 ([9d77b75](https://github.com/fuf-stack/pixels/commit/9d77b75d26db36d0a4dd7221ee7c86a648c66bda))
* **pixel-utils:** fix version tv conflict in repo with overrides ([580ea8b](https://github.com/fuf-stack/pixels/commit/580ea8b2159a450c7b0759326cfedf6a0fb34db5))
* **pixels,uniform:** update all snaps after new hero version ([7fd3ecb](https://github.com/fuf-stack/pixels/commit/7fd3ecb745ad17a636b62bcdfbcd6e9b000feb1d))
* **veto:** preserve optional refined schemas across Zod 4.4 intersections ([46c9846](https://github.com/fuf-stack/pixels/commit/46c9846cba5ec2553df90d1f932ffa98d389b7ef))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.3.0
    * @fuf-stack/pixels bumped to 1.10.0
    * @fuf-stack/uniform bumped to 1.20.0
    * @fuf-stack/veto bumped to 1.1.0

## [0.10.5](https://github.com/fuf-stack/pixels/compare/megapixels-v0.10.4...megapixels-v0.10.5) (2026-04-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.19.5
    * @fuf-stack/veto bumped to 1.0.4

## [0.10.4](https://github.com/fuf-stack/pixels/compare/megapixels-v0.10.3...megapixels-v0.10.4) (2026-04-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.19.4
    * @fuf-stack/veto bumped to 1.0.3

## [0.10.3](https://github.com/fuf-stack/pixels/compare/megapixels-v0.10.2...megapixels-v0.10.3) (2026-04-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.19.3
    * @fuf-stack/veto bumped to 1.0.2

## [0.10.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.10.1...megapixels-v0.10.2) (2026-04-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.19.2
    * @fuf-stack/veto bumped to 1.0.1

## [0.10.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.10.0...megapixels-v0.10.1) (2026-04-22)


### Bug Fixes

* **veto,uniform:** restore v4 compatibility for requiredness and error formatting ([77f492f](https://github.com/fuf-stack/pixels/commit/77f492f2b4d7c3932509423b1b5342b15e68a887))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.19.1
    * @fuf-stack/veto bumped to 1.0.0

## [0.10.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.15...megapixels-v0.10.0) (2026-04-13)


### Features

* **pixels:** replace color prop with unified variant prop ([a4fa20a](https://github.com/fuf-stack/pixels/commit/a4fa20a9a3f1ea1910a410bbc976894d839520f6))


### Bug Fixes

* **deps:** update dependency react-icons to v5.6.0 ([#1559](https://github.com/fuf-stack/pixels/issues/1559)) ([f04d739](https://github.com/fuf-stack/pixels/commit/f04d739320b47aa7226be463f4d29df5e56b6445))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.2.0
    * @fuf-stack/pixel-utils bumped to 1.2.0
    * @fuf-stack/pixels bumped to 1.9.0
    * @fuf-stack/uniform bumped to 1.19.0

## [0.9.15](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.14...megapixels-v0.9.15) (2026-02-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.18.3

## [0.9.14](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.13...megapixels-v0.9.14) (2026-02-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.18.2

## [0.9.13](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.12...megapixels-v0.9.13) (2026-02-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.8.0
    * @fuf-stack/uniform bumped to 1.18.1

## [0.9.12](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.11...megapixels-v0.9.12) (2026-02-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.4
    * @fuf-stack/pixels bumped to 1.7.4
    * @fuf-stack/uniform bumped to 1.18.0

## [0.9.11](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.10...megapixels-v0.9.11) (2026-01-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.17.1

## [0.9.10](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.9...megapixels-v0.9.10) (2026-01-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.17.0

## [0.9.9](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.8...megapixels-v0.9.9) (2026-01-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.16.1

## [0.9.8](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.7...megapixels-v0.9.8) (2026-01-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.16.0

## [0.9.7](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.6...megapixels-v0.9.7) (2026-01-28)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.15.0

## [0.9.6](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.5...megapixels-v0.9.6) (2026-01-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.3
    * @fuf-stack/pixels bumped to 1.7.3
    * @fuf-stack/uniform bumped to 1.14.0

## [0.9.5](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.4...megapixels-v0.9.5) (2026-01-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.2
    * @fuf-stack/pixels bumped to 1.7.2
    * @fuf-stack/uniform bumped to 1.13.0

## [0.9.4](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.3...megapixels-v0.9.4) (2026-01-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.12.0

## [0.9.3](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.2...megapixels-v0.9.3) (2026-01-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.11.3

## [0.9.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.1...megapixels-v0.9.2) (2026-01-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.1
    * @fuf-stack/pixel-utils bumped to 1.1.1
    * @fuf-stack/pixels bumped to 1.7.1
    * @fuf-stack/uniform bumped to 1.11.2
    * @fuf-stack/veto bumped to 0.13.2

## [0.9.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.9.0...megapixels-v0.9.1) (2025-12-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.11.1
    * @fuf-stack/veto bumped to 0.13.1

## [0.9.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.8.0...megapixels-v0.9.0) (2025-12-16)


### Features

* update to latest react v19 + fix normalized snapshots for react v19 ([0ae6496](https://github.com/fuf-stack/pixels/commit/0ae64962e442f1af09246ae32a34eea0e7060b0a))
* use tsdown for bundling ([7a701c4](https://github.com/fuf-stack/pixels/commit/7a701c4eaa3601a438487b2e89bcb682381f4157))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-motion bumped to 1.1.0
    * @fuf-stack/pixel-utils bumped to 1.1.0
    * @fuf-stack/pixels bumped to 1.7.0
    * @fuf-stack/uniform bumped to 1.11.0
    * @fuf-stack/veto bumped to 0.13.0

## [0.8.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.7.3...megapixels-v0.8.0) (2025-11-19)


### Features

* **megapixels:** add support for react nodes in label of Filter checkboxes ([775d7fd](https://github.com/fuf-stack/pixels/commit/775d7fdbf9b69d5e4a05c77509f90581f9f931fd))

## [0.7.3](https://github.com/fuf-stack/pixels/compare/megapixels-v0.7.2...megapixels-v0.7.3) (2025-11-18)


### Bug Fixes

* **uniform:** disable autocomplete for inputs ([52e8101](https://github.com/fuf-stack/pixels/commit/52e810115d8fcf238b41ca633523445c78b3cc18))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.10.4

## [0.7.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.7.1...megapixels-v0.7.2) (2025-11-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.10.3

## [0.7.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.7.0...megapixels-v0.7.1) (2025-11-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 1.10.2
    * @fuf-stack/veto bumped to 0.12.7

## [0.7.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.6.2...megapixels-v0.7.0) (2025-11-11)


### Features

* **megapixels:** add initial Filter component ([fae1545](https://github.com/fuf-stack/pixels/commit/fae15451fa4f3e8d052be2f6fa47e9fdeb0040d1))
* **uniform:** big refactoring for better animations ([75d823d](https://github.com/fuf-stack/pixels/commit/75d823d948f6a2ceb8915d1f65e9863af9b4b712))


### Bug Fixes

* **deps:** update dependency debug to v4.4.3 ([#1239](https://github.com/fuf-stack/pixels/issues/1239)) ([e2a4692](https://github.com/fuf-stack/pixels/commit/e2a4692954d12e348320e7f1e76ff6bfb158cbc8))
* **megapixels:** add debug to Filter ([49825be](https://github.com/fuf-stack/pixels/commit/49825bec1df0fa33ce5aef99ed3380b72e78c31c))
* **megapixels:** add descriptions to filter config options ([217c1a6](https://github.com/fuf-stack/pixels/commit/217c1a67e851c57270ae19cfef930458424227d4))
* **megapixels:** add more test ids to Filter ([2656e8a](https://github.com/fuf-stack/pixels/commit/2656e8aeddcf81ea4530fa97584fa0dc5e906867))
* **megapixels:** add props to Filter debug ([8b9e8d0](https://github.com/fuf-stack/pixels/commit/8b9e8d0d58f4cd76b116e3f34e3be32b81d052f4))
* **megapixels:** add slots to Filter component ([ea673c1](https://github.com/fuf-stack/pixels/commit/ea673c1c15775ed0ffabc4ae1f2de7085d08854c))
* **megapixels:** bump ([895ee64](https://github.com/fuf-stack/pixels/commit/895ee644c926e161ba2fea6a7e3662bff73399d7))
* **megapixels:** bump ([14b795f](https://github.com/fuf-stack/pixels/commit/14b795f532064809462c9e5e9bf4fee771939ead))
* **megapixels:** expose more types from Filter ([3371293](https://github.com/fuf-stack/pixels/commit/3371293f85c28fc92d0b292e446dc44af89eae23))
* **megapixels:** fix Filter aria label in snap ([c4c9b95](https://github.com/fuf-stack/pixels/commit/c4c9b95ec032262846f1fcd6ed60ae91ff3c667c))
* **megapixels:** fix FilterChildRenderFn type ([c1a2f36](https://github.com/fuf-stack/pixels/commit/c1a2f36da8acb68e7d312e17e461ada697290bea))
* **megapixels:** fix repo url in package.json ([17feacc](https://github.com/fuf-stack/pixels/commit/17feacca99af8ebffb48eab4e3e44c06e13ed57c))
* **megapixels:** fix uniform hook imports ([7844a09](https://github.com/fuf-stack/pixels/commit/7844a09b8936a56489ada080552e74578b0d4559))
* **megapixels:** improve base styles of Filter ([6c578d2](https://github.com/fuf-stack/pixels/commit/6c578d216d786b1f625e15239b72d40805beaabc))
* **megapixels:** improve styles of Filter ([a247fda](https://github.com/fuf-stack/pixels/commit/a247fdac6093b8f6c999a7c94a37ecc794825f38))
* **megapixels:** make Filter accept null as input value ([7cc15f9](https://github.com/fuf-stack/pixels/commit/7cc15f9361b17df507ace98b61c19dcdddeaa562))
* **megapixels:** rename filter checkboxgroup to checkboxes in Filter ([7f0fd80](https://github.com/fuf-stack/pixels/commit/7f0fd8063377352844fc109ab089ca35be3c2d09))
* **pixels,megapixels:** add some test ids to Menu and Filter ([164af92](https://github.com/fuf-stack/pixels/commit/164af92cc53b6eb34e24a416e7d182a3a7c0d094))
* reformat all code ([dfad412](https://github.com/fuf-stack/pixels/commit/dfad4120ad16e9ca2890bb4a7d9d7ac3b41a7413))
* **uniform:** improve aria-labels in all components ([e17eec1](https://github.com/fuf-stack/pixels/commit/e17eec1245d975050db7ab4e6e93c65963bf72b0))

## [0.6.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.6.1...megapixels-v0.6.2) (2025-11-11)


### Bug Fixes

* **megapixels:** fix Filter aria label in snap ([c4c9b95](https://github.com/fuf-stack/pixels/commit/c4c9b95ec032262846f1fcd6ed60ae91ff3c667c))
* **megapixels:** fix uniform hook imports ([7844a09](https://github.com/fuf-stack/pixels/commit/7844a09b8936a56489ada080552e74578b0d4559))
* **uniform:** improve aria-labels in all components ([e17eec1](https://github.com/fuf-stack/pixels/commit/e17eec1245d975050db7ab4e6e93c65963bf72b0))

## [0.6.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.6.0...megapixels-v0.6.1) (2025-11-07)


### Bug Fixes

* **megapixels:** bump ([895ee64](https://github.com/fuf-stack/pixels/commit/895ee644c926e161ba2fea6a7e3662bff73399d7))

## [0.6.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.5.1...megapixels-v0.6.0) (2025-11-07)


### Features

* **megapixels:** add initial Filter component ([fae1545](https://github.com/fuf-stack/pixels/commit/fae15451fa4f3e8d052be2f6fa47e9fdeb0040d1))
* **megapixels:** add initial megapixels package ([7441f62](https://github.com/fuf-stack/pixels/commit/7441f620f732c257d448d3791885a8af1b5a390a))
* **uniform:** big refactoring for better animations ([75d823d](https://github.com/fuf-stack/pixels/commit/75d823d948f6a2ceb8915d1f65e9863af9b4b712))


### Bug Fixes

* **deps:** update dependency debug to v4.4.3 ([#1239](https://github.com/fuf-stack/pixels/issues/1239)) ([e2a4692](https://github.com/fuf-stack/pixels/commit/e2a4692954d12e348320e7f1e76ff6bfb158cbc8))
* **megapixels:** add debug to Filter ([49825be](https://github.com/fuf-stack/pixels/commit/49825bec1df0fa33ce5aef99ed3380b72e78c31c))
* **megapixels:** add descriptions to filter config options ([217c1a6](https://github.com/fuf-stack/pixels/commit/217c1a67e851c57270ae19cfef930458424227d4))
* **megapixels:** add more test ids to Filter ([2656e8a](https://github.com/fuf-stack/pixels/commit/2656e8aeddcf81ea4530fa97584fa0dc5e906867))
* **megapixels:** add props to Filter debug ([8b9e8d0](https://github.com/fuf-stack/pixels/commit/8b9e8d0d58f4cd76b116e3f34e3be32b81d052f4))
* **megapixels:** add slots to Filter component ([ea673c1](https://github.com/fuf-stack/pixels/commit/ea673c1c15775ed0ffabc4ae1f2de7085d08854c))
* **megapixels:** bump ([14b795f](https://github.com/fuf-stack/pixels/commit/14b795f532064809462c9e5e9bf4fee771939ead))
* **megapixels:** expose more types from Filter ([3371293](https://github.com/fuf-stack/pixels/commit/3371293f85c28fc92d0b292e446dc44af89eae23))
* **megapixels:** fix FilterChildRenderFn type ([c1a2f36](https://github.com/fuf-stack/pixels/commit/c1a2f36da8acb68e7d312e17e461ada697290bea))
* **megapixels:** fix repo url in package.json ([17feacc](https://github.com/fuf-stack/pixels/commit/17feacca99af8ebffb48eab4e3e44c06e13ed57c))
* **megapixels:** improve base styles of Filter ([6c578d2](https://github.com/fuf-stack/pixels/commit/6c578d216d786b1f625e15239b72d40805beaabc))
* **megapixels:** improve styles of Filter ([a247fda](https://github.com/fuf-stack/pixels/commit/a247fdac6093b8f6c999a7c94a37ecc794825f38))
* **megapixels:** make Filter accept null as input value ([7cc15f9](https://github.com/fuf-stack/pixels/commit/7cc15f9361b17df507ace98b61c19dcdddeaa562))
* **megapixels:** rename filter checkboxgroup to checkboxes in Filter ([7f0fd80](https://github.com/fuf-stack/pixels/commit/7f0fd8063377352844fc109ab089ca35be3c2d09))
* **pixels,megapixels:** add some test ids to Menu and Filter ([164af92](https://github.com/fuf-stack/pixels/commit/164af92cc53b6eb34e24a416e7d182a3a7c0d094))
* reformat all code ([dfad412](https://github.com/fuf-stack/pixels/commit/dfad4120ad16e9ca2890bb4a7d9d7ac3b41a7413))

## [0.5.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.5.0...megapixels-v0.5.1) (2025-11-07)


### Bug Fixes

* **megapixels:** bump ([14b795f](https://github.com/fuf-stack/pixels/commit/14b795f532064809462c9e5e9bf4fee771939ead))
* **megapixels:** fix repo url in package.json ([17feacc](https://github.com/fuf-stack/pixels/commit/17feacca99af8ebffb48eab4e3e44c06e13ed57c))

## [0.5.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.4.1...megapixels-v0.5.0) (2025-11-06)


### Features

* **megapixels:** add initial Filter component ([fae1545](https://github.com/fuf-stack/pixels/commit/fae15451fa4f3e8d052be2f6fa47e9fdeb0040d1))
* **megapixels:** add initial megapixels package ([7441f62](https://github.com/fuf-stack/pixels/commit/7441f620f732c257d448d3791885a8af1b5a390a))
* **uniform:** big refactoring for better animations ([75d823d](https://github.com/fuf-stack/pixels/commit/75d823d948f6a2ceb8915d1f65e9863af9b4b712))


### Bug Fixes

* **deps:** update dependency debug to v4.4.3 ([#1239](https://github.com/fuf-stack/pixels/issues/1239)) ([e2a4692](https://github.com/fuf-stack/pixels/commit/e2a4692954d12e348320e7f1e76ff6bfb158cbc8))
* **megapixels:** add debug to Filter ([49825be](https://github.com/fuf-stack/pixels/commit/49825bec1df0fa33ce5aef99ed3380b72e78c31c))
* **megapixels:** add descriptions to filter config options ([217c1a6](https://github.com/fuf-stack/pixels/commit/217c1a67e851c57270ae19cfef930458424227d4))
* **megapixels:** add more test ids to Filter ([2656e8a](https://github.com/fuf-stack/pixels/commit/2656e8aeddcf81ea4530fa97584fa0dc5e906867))
* **megapixels:** add props to Filter debug ([8b9e8d0](https://github.com/fuf-stack/pixels/commit/8b9e8d0d58f4cd76b116e3f34e3be32b81d052f4))
* **megapixels:** add slots to Filter component ([ea673c1](https://github.com/fuf-stack/pixels/commit/ea673c1c15775ed0ffabc4ae1f2de7085d08854c))
* **megapixels:** expose more types from Filter ([3371293](https://github.com/fuf-stack/pixels/commit/3371293f85c28fc92d0b292e446dc44af89eae23))
* **megapixels:** fix FilterChildRenderFn type ([c1a2f36](https://github.com/fuf-stack/pixels/commit/c1a2f36da8acb68e7d312e17e461ada697290bea))
* **megapixels:** improve base styles of Filter ([6c578d2](https://github.com/fuf-stack/pixels/commit/6c578d216d786b1f625e15239b72d40805beaabc))
* **megapixels:** improve styles of Filter ([a247fda](https://github.com/fuf-stack/pixels/commit/a247fdac6093b8f6c999a7c94a37ecc794825f38))
* **megapixels:** make Filter accept null as input value ([7cc15f9](https://github.com/fuf-stack/pixels/commit/7cc15f9361b17df507ace98b61c19dcdddeaa562))
* **megapixels:** rename filter checkboxgroup to checkboxes in Filter ([7f0fd80](https://github.com/fuf-stack/pixels/commit/7f0fd8063377352844fc109ab089ca35be3c2d09))
* **pixels,megapixels:** add some test ids to Menu and Filter ([164af92](https://github.com/fuf-stack/pixels/commit/164af92cc53b6eb34e24a416e7d182a3a7c0d094))
* reformat all code ([dfad412](https://github.com/fuf-stack/pixels/commit/dfad4120ad16e9ca2890bb4a7d9d7ac3b41a7413))

## [0.4.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.4.0...megapixels-v0.4.1) (2025-10-25)


### Bug Fixes

* reformat all code ([dfad412](https://github.com/fuf-stack/pixels/commit/dfad4120ad16e9ca2890bb4a7d9d7ac3b41a7413))

## [0.4.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.3.5...megapixels-v0.4.0) (2025-10-24)


### Features

* **uniform:** big refactoring for better animations ([75d823d](https://github.com/fuf-stack/pixels/commit/75d823d948f6a2ceb8915d1f65e9863af9b4b712))


### Bug Fixes

* **megapixels:** rename filter checkboxgroup to checkboxes in Filter ([7f0fd80](https://github.com/fuf-stack/pixels/commit/7f0fd8063377352844fc109ab089ca35be3c2d09))

## [0.3.5](https://github.com/fuf-stack/pixels/compare/megapixels-v0.3.4...megapixels-v0.3.5) (2025-10-07)


### Bug Fixes

* **megapixels:** fix FilterChildRenderFn type ([c1a2f36](https://github.com/fuf-stack/pixels/commit/c1a2f36da8acb68e7d312e17e461ada697290bea))

## [0.3.4](https://github.com/fuf-stack/pixels/compare/megapixels-v0.3.3...megapixels-v0.3.4) (2025-10-04)


### Bug Fixes

* **megapixels:** make Filter accept null as input value ([7cc15f9](https://github.com/fuf-stack/pixels/commit/7cc15f9361b17df507ace98b61c19dcdddeaa562))

## [0.3.3](https://github.com/fuf-stack/pixels/compare/megapixels-v0.3.2...megapixels-v0.3.3) (2025-10-04)


### Bug Fixes

* **megapixels:** add props to Filter debug ([8b9e8d0](https://github.com/fuf-stack/pixels/commit/8b9e8d0d58f4cd76b116e3f34e3be32b81d052f4))

## [0.3.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.3.1...megapixels-v0.3.2) (2025-10-03)


### Bug Fixes

* **deps:** update dependency debug to v4.4.3 ([#1239](https://github.com/fuf-stack/pixels/issues/1239)) ([e2a4692](https://github.com/fuf-stack/pixels/commit/e2a4692954d12e348320e7f1e76ff6bfb158cbc8))
* **megapixels:** add debug to Filter ([49825be](https://github.com/fuf-stack/pixels/commit/49825bec1df0fa33ce5aef99ed3380b72e78c31c))

## [0.3.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.3.0...megapixels-v0.3.1) (2025-09-25)


### Bug Fixes

* **megapixels:** add more test ids to Filter ([2656e8a](https://github.com/fuf-stack/pixels/commit/2656e8aeddcf81ea4530fa97584fa0dc5e906867))

## [0.3.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.2.3...megapixels-v0.3.0) (2025-09-25)


### Features

* **megapixels:** add initial Filter component ([fae1545](https://github.com/fuf-stack/pixels/commit/fae15451fa4f3e8d052be2f6fa47e9fdeb0040d1))
* **megapixels:** add initial megapixels package ([7441f62](https://github.com/fuf-stack/pixels/commit/7441f620f732c257d448d3791885a8af1b5a390a))


### Bug Fixes

* **megapixels:** add descriptions to filter config options ([217c1a6](https://github.com/fuf-stack/pixels/commit/217c1a67e851c57270ae19cfef930458424227d4))
* **megapixels:** add slots to Filter component ([ea673c1](https://github.com/fuf-stack/pixels/commit/ea673c1c15775ed0ffabc4ae1f2de7085d08854c))
* **megapixels:** expose more types from Filter ([3371293](https://github.com/fuf-stack/pixels/commit/3371293f85c28fc92d0b292e446dc44af89eae23))
* **megapixels:** improve base styles of Filter ([6c578d2](https://github.com/fuf-stack/pixels/commit/6c578d216d786b1f625e15239b72d40805beaabc))
* **megapixels:** improve styles of Filter ([a247fda](https://github.com/fuf-stack/pixels/commit/a247fdac6093b8f6c999a7c94a37ecc794825f38))
* **pixels,megapixels:** add some test ids to Menu and Filter ([164af92](https://github.com/fuf-stack/pixels/commit/164af92cc53b6eb34e24a416e7d182a3a7c0d094))
* **uniform:** bump version ([9b96e5c](https://github.com/fuf-stack/pixels/commit/9b96e5cc2cab72cbd71f6a1354ef1c7111bf92cb))

## [0.2.3](https://github.com/fuf-stack/pixels/compare/megapixels-v0.2.2...megapixels-v0.2.3) (2025-09-25)


### Bug Fixes

* **pixels,megapixels:** add some test ids to Menu and Filter ([164af92](https://github.com/fuf-stack/pixels/commit/164af92cc53b6eb34e24a416e7d182a3a7c0d094))

## [0.2.2](https://github.com/fuf-stack/pixels/compare/megapixels-v0.2.1...megapixels-v0.2.2) (2025-09-23)


### Bug Fixes

* **megapixels:** improve base styles of Filter ([6c578d2](https://github.com/fuf-stack/pixels/commit/6c578d216d786b1f625e15239b72d40805beaabc))

## [0.2.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.2.0...megapixels-v0.2.1) (2025-09-23)


### Bug Fixes

* **megapixels:** expose more types from Filter ([3371293](https://github.com/fuf-stack/pixels/commit/3371293f85c28fc92d0b292e446dc44af89eae23))

## [0.2.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.1.1...megapixels-v0.2.0) (2025-09-23)


### Features

* **megapixels:** add initial Filter component ([fae1545](https://github.com/fuf-stack/pixels/commit/fae15451fa4f3e8d052be2f6fa47e9fdeb0040d1))
* **megapixels:** add initial megapixels package ([7441f62](https://github.com/fuf-stack/pixels/commit/7441f620f732c257d448d3791885a8af1b5a390a))


### Bug Fixes

* **megapixels:** add descriptions to filter config options ([217c1a6](https://github.com/fuf-stack/pixels/commit/217c1a67e851c57270ae19cfef930458424227d4))
* **megapixels:** add slots to Filter component ([ea673c1](https://github.com/fuf-stack/pixels/commit/ea673c1c15775ed0ffabc4ae1f2de7085d08854c))
* **megapixels:** improve styles of Filter ([a247fda](https://github.com/fuf-stack/pixels/commit/a247fdac6093b8f6c999a7c94a37ecc794825f38))
* **uniform:** bump version ([9b96e5c](https://github.com/fuf-stack/pixels/commit/9b96e5cc2cab72cbd71f6a1354ef1c7111bf92cb))

## [0.1.1](https://github.com/fuf-stack/pixels/compare/megapixels-v0.1.0...megapixels-v0.1.1) (2025-09-23)


### Bug Fixes

* **megapixels:** add slots to Filter component ([ea673c1](https://github.com/fuf-stack/pixels/commit/ea673c1c15775ed0ffabc4ae1f2de7085d08854c))
* **megapixels:** improve styles of Filter ([a247fda](https://github.com/fuf-stack/pixels/commit/a247fdac6093b8f6c999a7c94a37ecc794825f38))

## [0.1.0](https://github.com/fuf-stack/pixels/compare/megapixels-v0.0.1...megapixels-v0.1.0) (2025-09-22)


### Features

* **megapixels:** add initial Filter component ([fae1545](https://github.com/fuf-stack/pixels/commit/fae15451fa4f3e8d052be2f6fa47e9fdeb0040d1))

## 0.0.1 (2025-09-16)


### Features

* **megapixels:** add initial megapixels package ([7441f62](https://github.com/fuf-stack/pixels/commit/7441f620f732c257d448d3791885a8af1b5a390a))


### Bug Fixes

* **uniform:** bump version ([9b96e5c](https://github.com/fuf-stack/pixels/commit/9b96e5cc2cab72cbd71f6a1354ef1c7111bf92cb))
* **uniform:** version bump only ([da5b132](https://github.com/fuf-stack/pixels/commit/da5b13241beb7ccfadecaa5ec9b958d4fc4e7ba7))

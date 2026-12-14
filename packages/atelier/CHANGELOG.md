# Changelog

## [1.0.0-next.11](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.10...atelier-v1.0.0-next.11) (2026-12-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 2.0.0-next.12
  * devDependencies
    * @fuf-stack/megapixels bumped to 2.0.0-next.10

## [1.0.0-next.10](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.9...atelier-v1.0.0-next.10) (2026-12-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 2.0.0-next.11
  * devDependencies
    * @fuf-stack/megapixels bumped to 2.0.0-next.9

## [1.0.0-next.9](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.8...atelier-v1.0.0-next.9) (2026-12-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 2.0.0-next.8
    * @fuf-stack/uniform bumped to 2.0.0-next.10
  * devDependencies
    * @fuf-stack/megapixels bumped to 2.0.0-next.8

## [1.0.0-next.8](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.7...atelier-v1.0.0-next.8) (2026-12-08)


### Features

* **atelier:** fill LoginForm fields with initialValues ([855a8bd](https://github.com/fuf-stack/pixels/commit/855a8bdcdd047a8c560f0e6c0472313917029279))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/uniform bumped to 2.0.0-next.9
    * @fuf-stack/veto bumped to 2.0.0-next.4
  * devDependencies
    * @fuf-stack/megapixels bumped to 2.0.0-next.7

## [1.0.0-next.7](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.6...atelier-v1.0.0-next.7) (2026-12-07)


### Features

* **atelier:** accept usernames that are not email addresses in Login ([4e2a1a7](https://github.com/fuf-stack/pixels/commit/4e2a1a7edb80862af4a264e864778a00b205154f))
* **atelier:** split Login into a page frame and LoginForm ([857cdde](https://github.com/fuf-stack/pixels/commit/857cdde8ca00dd14fc83660ea4ac661120688ccd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.5
    * @fuf-stack/pixels bumped to 2.0.0-next.7
    * @fuf-stack/uniform bumped to 2.0.0-next.8
  * devDependencies
    * @fuf-stack/megapixels bumped to 2.0.0-next.6

## [1.0.0-next.6](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.5...atelier-v1.0.0-next.6) (2026-12-02)


### Features

* **atelier:** add Login and UserMenu, rework Frame layout ([1cce300](https://github.com/fuf-stack/pixels/commit/1cce300113692c8957555fe9ab6714a47874fc46))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.4
    * @fuf-stack/pixels bumped to 2.0.0-next.6
    * @fuf-stack/uniform bumped to 2.0.0-next.7
  * devDependencies
    * @fuf-stack/megapixels bumped to 2.0.0-next.5

## [1.0.0-next.5](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.4...atelier-v1.0.0-next.5) (2026-11-27)


### Features

* **pixels-theme:** derive class merging from the project's Tailwind theme ([a0c7413](https://github.com/fuf-stack/pixels/commit/a0c74136be6468837d204e8c7ea06048fdf54675))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.3
    * @fuf-stack/pixels bumped to 2.0.0-next.5

## [1.0.0-next.4](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.3...atelier-v1.0.0-next.4) (2026-11-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.2
    * @fuf-stack/pixels bumped to 2.0.0-next.4

## [1.0.0-next.3](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.2...atelier-v1.0.0-next.3) (2026-11-23)


### ⚠ BREAKING CHANGES

* Remove the pixel-utils heroui export and public Uniform useInput, useUniformField and useUniformFieldArray hook exports. Applications must import pixel-utils/tokens.css, configure Tailwind source scanning and replace custom --heroui-* variables with --pixel-* variables. Custom fields must migrate to the supported controller and form-context APIs. Selectors targeting removed internal markup or state attributes must migrate to the documented slots and supported attributes.

### Features

* replace HeroUI with owned components and Tailwind 4 styling ([df27899](https://github.com/fuf-stack/pixels/commit/df27899a1675df276d40bebc7ae745e3dc31be5a))


### Bug Fixes

* **release:** merge main into next and repair prerelease bootstrap ([3bb219d](https://github.com/fuf-stack/pixels/commit/3bb219d42bbba9bdff8612e27209d142ff26ca63))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 2.0.0-next.3

## [1.0.0-next.2](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.1...atelier-v1.0.0-next.2) (2026-11-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 2.0.0-next.2

## [1.0.0-next.1](https://github.com/fuf-stack/pixels/compare/atelier-v1.0.0-next.0...atelier-v1.0.0-next.1) (2026-10-25)


### ⚠ BREAKING CHANGES

* Remove the pixel-utils heroui export and public Uniform useInput, useUniformField and useUniformFieldArray hook exports. Applications must import pixel-utils/tokens.css, configure Tailwind source scanning and replace custom --heroui-* variables with --pixel-* variables. Custom fields must migrate to the supported controller and form-context APIs. Selectors targeting removed internal markup or state attributes must migrate to the documented slots and supported attributes.

### Features

* replace HeroUI with owned components and Tailwind 4 styling ([df27899](https://github.com/fuf-stack/pixels/commit/df27899a1675df276d40bebc7ae745e3dc31be5a))


### Bug Fixes

* **release:** merge main into next and repair prerelease bootstrap ([3bb219d](https://github.com/fuf-stack/pixels/commit/3bb219d42bbba9bdff8612e27209d142ff26ca63))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 2.0.0-next.1
    * @fuf-stack/pixels bumped to 2.0.0-next.1

## [0.4.4](https://github.com/fuf-stack/pixels/compare/atelier-v0.4.3...atelier-v0.4.4) (2026-12-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.5.1
    * @fuf-stack/pixels bumped to 1.15.2

## [0.4.3](https://github.com/fuf-stack/pixels/compare/atelier-v0.4.2...atelier-v0.4.3) (2026-11-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.5.0
    * @fuf-stack/pixels bumped to 1.15.1

## [0.4.2](https://github.com/fuf-stack/pixels/compare/atelier-v0.4.1...atelier-v0.4.2) (2026-11-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.15.0

## [0.4.1](https://github.com/fuf-stack/pixels/compare/atelier-v0.4.0...atelier-v0.4.1) (2026-10-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.4.1
    * @fuf-stack/pixels bumped to 1.14.1

## [0.4.0](https://github.com/fuf-stack/pixels/compare/atelier-v0.3.2...atelier-v0.4.0) (2026-10-14)


### Features

* expand verification and contribution tooling ([cf200f0](https://github.com/fuf-stack/pixels/commit/cf200f0f6985e010b34b81eed494356c27099d55))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.14.0

## [0.3.2](https://github.com/fuf-stack/pixels/compare/atelier-v0.3.1...atelier-v0.3.2) (2026-08-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.13.2

## [0.3.1](https://github.com/fuf-stack/pixels/compare/atelier-v0.3.0...atelier-v0.3.1) (2026-07-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.13.1

## [0.3.0](https://github.com/fuf-stack/pixels/compare/atelier-v0.2.5...atelier-v0.3.0) (2026-07-17)


### Features

* build esm only, no cjs anymore ([7856711](https://github.com/fuf-stack/pixels/commit/78567111820395bb9b0017c04820e0c8efea0e9f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixel-utils bumped to 1.4.0
    * @fuf-stack/pixels bumped to 1.13.0

## [0.2.5](https://github.com/fuf-stack/pixels/compare/atelier-v0.2.4...atelier-v0.2.5) (2026-07-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.12.1

## [0.2.4](https://github.com/fuf-stack/pixels/compare/atelier-v0.2.3...atelier-v0.2.4) (2026-07-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.12.0

## [0.2.3](https://github.com/fuf-stack/pixels/compare/atelier-v0.2.2...atelier-v0.2.3) (2026-06-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.8

## [0.2.2](https://github.com/fuf-stack/pixels/compare/atelier-v0.2.1...atelier-v0.2.2) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.7

## [0.2.1](https://github.com/fuf-stack/pixels/compare/atelier-v0.2.0...atelier-v0.2.1) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.6

## [0.2.0](https://github.com/fuf-stack/pixels/compare/atelier-v0.1.0...atelier-v0.2.0) (2026-06-25)


### Features

* **atelier:** add customizable app frame package with core APIs and story/test coverage ([ecdcabd](https://github.com/fuf-stack/pixels/commit/ecdcabde04430d952011c35db97231f84fee59e9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @fuf-stack/pixels bumped to 1.11.5

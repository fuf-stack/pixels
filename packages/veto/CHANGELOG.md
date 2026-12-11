# Changelog

## [2.0.0-next.4](https://github.com/fuf-stack/pixels/compare/veto-v2.0.0-next.3...veto-v2.0.0-next.4) (2026-12-08)


### Bug Fixes

* **veto:** report max() and length() errors with refineArray refinements ([77d1d39](https://github.com/fuf-stack/pixels/commit/77d1d39e2bd4557473002571bc012cfe0db872b7))

## [2.0.0-next.3](https://github.com/fuf-stack/pixels/compare/veto-v2.0.0-next.2...veto-v2.0.0-next.3) (2026-11-23)


### ⚠ BREAKING CHANGES

* Remove the pixel-utils heroui export and public Uniform useInput, useUniformField and useUniformFieldArray hook exports. Applications must import pixel-utils/tokens.css, configure Tailwind source scanning and replace custom --heroui-* variables with --pixel-* variables. Custom fields must migrate to the supported controller and form-context APIs. Selectors targeting removed internal markup or state attributes must migrate to the documented slots and supported attributes.

### Features

* replace HeroUI with owned components and Tailwind 4 styling ([df27899](https://github.com/fuf-stack/pixels/commit/df27899a1675df276d40bebc7ae745e3dc31be5a))


### Bug Fixes

* **deps:** update dependency zod to v4.6.7 ([#1940](https://github.com/fuf-stack/pixels/issues/1940)) ([151b7e3](https://github.com/fuf-stack/pixels/commit/151b7e3ff46bda068ee4d777359d378f22087fb4))
* **release:** merge main into next and repair prerelease bootstrap ([3bb219d](https://github.com/fuf-stack/pixels/commit/3bb219d42bbba9bdff8612e27209d142ff26ca63))

## [2.0.0-next.2](https://github.com/fuf-stack/pixels/compare/veto-v2.0.0-next.1...veto-v2.0.0-next.2) (2026-11-13)


### Bug Fixes

* **deps:** update dependency zod to v4.6.7 ([#1940](https://github.com/fuf-stack/pixels/issues/1940)) ([151b7e3](https://github.com/fuf-stack/pixels/commit/151b7e3ff46bda068ee4d777359d378f22087fb4))

## [2.0.0-next.1](https://github.com/fuf-stack/pixels/compare/veto-v2.0.0-next.0...veto-v2.0.0-next.1) (2026-10-25)


### ⚠ BREAKING CHANGES

* Remove the pixel-utils heroui export and public Uniform useInput, useUniformField and useUniformFieldArray hook exports. Applications must import pixel-utils/tokens.css, configure Tailwind source scanning and replace custom --heroui-* variables with --pixel-* variables. Custom fields must migrate to the supported controller and form-context APIs. Selectors targeting removed internal markup or state attributes must migrate to the documented slots and supported attributes.

### Features

* replace HeroUI with owned components and Tailwind 4 styling ([df27899](https://github.com/fuf-stack/pixels/commit/df27899a1675df276d40bebc7ae745e3dc31be5a))


### Bug Fixes

* **release:** merge main into next and repair prerelease bootstrap ([3bb219d](https://github.com/fuf-stack/pixels/commit/3bb219d42bbba9bdff8612e27209d142ff26ca63))

## [1.11.2](https://github.com/fuf-stack/pixels/compare/veto-v1.11.1...veto-v1.11.2) (2026-12-07)


### Bug Fixes

* **veto:** report max() and length() errors with refineArray refinements ([77d1d39](https://github.com/fuf-stack/pixels/commit/77d1d39e2bd4557473002571bc012cfe0db872b7))

## [1.11.1](https://github.com/fuf-stack/pixels/compare/veto-v1.11.0...veto-v1.11.1) (2026-11-13)


### Bug Fixes

* **deps:** update dependency zod to v4.6.5 ([#1905](https://github.com/fuf-stack/pixels/issues/1905)) ([ea11e9f](https://github.com/fuf-stack/pixels/commit/ea11e9ff4651b2bc0307b1374d6c6f91cd778b20))
* **deps:** update dependency zod to v4.6.6 [security] ([#1927](https://github.com/fuf-stack/pixels/issues/1927)) ([bfc7474](https://github.com/fuf-stack/pixels/commit/bfc747434d363bd64d3dab39fa29bd10dc81bfe3))
* **deps:** update dependency zod to v4.6.7 ([#1940](https://github.com/fuf-stack/pixels/issues/1940)) ([151b7e3](https://github.com/fuf-stack/pixels/commit/151b7e3ff46bda068ee4d777359d378f22087fb4))

## [1.11.0](https://github.com/fuf-stack/pixels/compare/veto-v1.10.0...veto-v1.11.0) (2026-10-14)


### Features

* expand verification and contribution tooling ([cf200f0](https://github.com/fuf-stack/pixels/commit/cf200f0f6985e010b34b81eed494356c27099d55))


### Bug Fixes

* **deps:** update dependency zod to v4.5.1 ([#1866](https://github.com/fuf-stack/pixels/issues/1866)) ([e6ccb91](https://github.com/fuf-stack/pixels/commit/e6ccb910160061b47e8c2030002986e1d2283677))
* **deps:** update dependency zod to v4.5.2 ([#1867](https://github.com/fuf-stack/pixels/issues/1867)) ([b603704](https://github.com/fuf-stack/pixels/commit/b60370442a5383aa10ae3c92e6412a9bf7ab11cb))
* **deps:** update dependency zod to v4.5.4 ([#1869](https://github.com/fuf-stack/pixels/issues/1869)) ([91cf261](https://github.com/fuf-stack/pixels/commit/91cf26114f74277764543dfb60535ea971dce41a))

## [1.10.0](https://github.com/fuf-stack/pixels/compare/veto-v1.9.0...veto-v1.10.0) (2026-08-13)


### Features

* **veto:** allow stringToJSON to accept already-parsed JSON ([20ec660](https://github.com/fuf-stack/pixels/commit/20ec66015caa85f68e2923a630fb93a1320b5946))

## [1.9.0](https://github.com/fuf-stack/pixels/compare/veto-v1.8.0...veto-v1.9.0) (2026-07-17)


### Features

* build esm only, no cjs anymore ([7856711](https://github.com/fuf-stack/pixels/commit/78567111820395bb9b0017c04820e0c8efea0e9f))

## [1.8.0](https://github.com/fuf-stack/pixels/compare/veto-v1.7.4...veto-v1.8.0) (2026-07-11)


### Features

* **veto:** add deepPartial schema helper ([ed5f600](https://github.com/fuf-stack/pixels/commit/ed5f600e27713ff46b24fd904f41acf3b4e087ab))

## [1.7.4](https://github.com/fuf-stack/pixels/compare/veto-v1.7.3...veto-v1.7.4) (2026-07-02)


### Bug Fixes

* **veto:** add better min max validation messages ([6f1101c](https://github.com/fuf-stack/pixels/commit/6f1101c7986f8538c01b409413f9bf077e5ac557))
* **veto:** treat empty string input in numbers as required field ([c85b6d8](https://github.com/fuf-stack/pixels/commit/c85b6d87da7e24a8f325b447e70762f852180275))

## [1.7.3](https://github.com/fuf-stack/pixels/compare/veto-v1.7.2...veto-v1.7.3) (2026-06-04)


### Bug Fixes

* reformat some code ([f40f4b0](https://github.com/fuf-stack/pixels/commit/f40f4b05a9eb03baf0b1dc972425e79a4cfe0db2))

## [1.7.2](https://github.com/fuf-stack/pixels/compare/veto-v1.7.1...veto-v1.7.2) (2026-06-04)


### Bug Fixes

* add shared dep-bundled dts config and annotate buttonVariants for portable types ([ab3e5d6](https://github.com/fuf-stack/pixels/commit/ab3e5d66fbf84324dd20ecc4db0b097ed1a80e44))

## [1.7.1](https://github.com/fuf-stack/pixels/compare/veto-v1.7.0...veto-v1.7.1) (2026-05-27)


### Bug Fixes

* **veto:** avoid "Unmergable intersection" in refineArray ([4fba571](https://github.com/fuf-stack/pixels/commit/4fba571625bb32d3edb75e5684c7d2ef26310125))
* **veto:** avoid "Unmergable intersection" in refineObject ([ba1934b](https://github.com/fuf-stack/pixels/commit/ba1934b07353855d39af6e54057ec752311c5ba9))

## [1.7.0](https://github.com/fuf-stack/pixels/compare/veto-v1.6.0...veto-v1.7.0) (2026-05-27)


### Features

* **veto:** add ipV4, ipV6, cidrV4, cidrV6 types ([d5146aa](https://github.com/fuf-stack/pixels/commit/d5146aa26fee21afeb68d067de72ca3c3e03eeba))
* **veto:** support function form for or() error option ([279e851](https://github.com/fuf-stack/pixels/commit/279e8519daff9e254478b06818dc801c9a06017b))

## [1.6.0](https://github.com/fuf-stack/pixels/compare/veto-v1.5.6...veto-v1.6.0) (2026-05-27)


### Features

* **veto:** add multi-schema or type with optional unified error message ([c7dcc96](https://github.com/fuf-stack/pixels/commit/c7dcc96359882a9243ef0469f7b669c44019113b))
* **veto:** support 2+ schemas in and type ([1fb1298](https://github.com/fuf-stack/pixels/commit/1fb12981ab7af13c66fccaf4b2d4cdde8577b024))

## [1.5.6](https://github.com/fuf-stack/pixels/compare/veto-v1.5.5...veto-v1.5.6) (2026-05-26)


### Bug Fixes

* **veto:** preserve strict unknown-key behavior in refineObject ([ddd1b7a](https://github.com/fuf-stack/pixels/commit/ddd1b7ad58daa843043d3587b67eea7e7121758c))

## [1.5.5](https://github.com/fuf-stack/pixels/compare/veto-v1.5.4...veto-v1.5.5) (2026-05-26)


### Bug Fixes

* **veto:** preserve optional refineObject typing and harden object/discriminated union tests ([c07f08f](https://github.com/fuf-stack/pixels/commit/c07f08f5845dfcf9cc044e12d412a2098aed79a2))

## [1.5.4](https://github.com/fuf-stack/pixels/compare/veto-v1.5.3...veto-v1.5.4) (2026-05-23)


### Bug Fixes

* **veto:** stabilize invalid_union normalization and discriminator error output ([e735fe8](https://github.com/fuf-stack/pixels/commit/e735fe8b15296c1c11d6b9733a462bad86116951))

## [1.5.3](https://github.com/fuf-stack/pixels/compare/veto-v1.5.2...veto-v1.5.3) (2026-05-22)


### Bug Fixes

* **veto:** stabilize union and discriminated-union error normalization ([b4e9857](https://github.com/fuf-stack/pixels/commit/b4e9857e49e9acfb15a644f047aae3dab4b7f906))

## [1.5.2](https://github.com/fuf-stack/pixels/compare/veto-v1.5.1...veto-v1.5.2) (2026-05-22)


### Bug Fixes

* **veto:** normalize missing discriminators message to Field is required ([98e4a6f](https://github.com/fuf-stack/pixels/commit/98e4a6f6753ab3ce841ae6487eab195a7a7526be))

## [1.5.1](https://github.com/fuf-stack/pixels/compare/veto-v1.5.0...veto-v1.5.1) (2026-05-22)


### Bug Fixes

* **veto:** allign record with zod v4 ([a3549fe](https://github.com/fuf-stack/pixels/commit/a3549fe5cc78062818e2bd9988b80736f067d49f))

## [1.5.0](https://github.com/fuf-stack/pixels/compare/veto-v1.4.1...veto-v1.5.0) (2026-05-22)


### Features

* **veto:** extract refineArray and add type-safe custom helper guards ([b73e4fd](https://github.com/fuf-stack/pixels/commit/b73e4fdb9a54b6b9f27043fd6ab207c37750f031))
* **veto:** extract refineObject and add type-safe custom refinement helpers ([71530df](https://github.com/fuf-stack/pixels/commit/71530df7172e3045a2ade261af9dba6ac5bd7122))


### Bug Fixes

* **veto:** type unique mapFn input as partial element and skip invalid items ([a89d52b](https://github.com/fuf-stack/pixels/commit/a89d52bf2c5ee748b128d0df48b312c5a102fd80))

## [1.4.1](https://github.com/fuf-stack/pixels/compare/veto-v1.4.0...veto-v1.4.1) (2026-05-22)


### Bug Fixes

* **veto:** bundle missing zod types ([d608f8b](https://github.com/fuf-stack/pixels/commit/d608f8be0612561deb5ca69682c5d192740d12f8))

## [1.4.0](https://github.com/fuf-stack/pixels/compare/veto-v1.3.0...veto-v1.4.0) (2026-05-22)


### Features

* **veto:** bundle zod runtime and types into dist ([38712a6](https://github.com/fuf-stack/pixels/commit/38712a6217d9c51bf5b63b337cbaa4278174f887))


### Bug Fixes

* **veto:** do not bundle zod js ([e585920](https://github.com/fuf-stack/pixels/commit/e5859204edd08376cb94759062e9a13cca61be88))

## [1.3.0](https://github.com/fuf-stack/pixels/compare/veto-v1.2.1...veto-v1.3.0) (2026-05-21)


### Features

* **veto:** declare zod as peerDependency instead of dependency ([9522a63](https://github.com/fuf-stack/pixels/commit/9522a63f46cc517560c0783b2198af2c3e926975))


### Bug Fixes

* **veto:** remove schemaFactory again ([9895068](https://github.com/fuf-stack/pixels/commit/989506847326227f97040eb4f8734813be4658a7))

## [1.2.1](https://github.com/fuf-stack/pixels/compare/veto-v1.2.0...veto-v1.2.1) (2026-05-21)


### Bug Fixes

* **veto:** guard vInferFactory against non-factory inputs ([b0cea5b](https://github.com/fuf-stack/pixels/commit/b0cea5bb4c682015bcbaee44476ed4a4152e7b21))

## [1.2.0](https://github.com/fuf-stack/pixels/compare/veto-v1.1.0...veto-v1.2.0) (2026-05-21)


### Features

* **veto:** make schemaFactory truly portable via output-type metadata ([4c2abf2](https://github.com/fuf-stack/pixels/commit/4c2abf20cd8072433813d0056b40c0cabdbaa2af))

## [1.1.0](https://github.com/fuf-stack/pixels/compare/veto-v1.0.4...veto-v1.1.0) (2026-05-21)


### Features

* upgrade to typescript v6 ([ca06ae3](https://github.com/fuf-stack/pixels/commit/ca06ae3de100d5521c693ffbc669b88f964e568e))
* **veto:** add portable schemaFactory inference support with args ([13c908c](https://github.com/fuf-stack/pixels/commit/13c908ce5edcd26602a044ff11e0584ddaa4116a))


### Bug Fixes

* **deps:** update dependency zod to v4.4.3 ([9d77b75](https://github.com/fuf-stack/pixels/commit/9d77b75d26db36d0a4dd7221ee7c86a648c66bda))
* **deps:** update dependency zod to v4.4.3 ([9b650a9](https://github.com/fuf-stack/pixels/commit/9b650a97d192ee536488623f8d49cdbdd046a5d7))
* **veto:** preserve optional refined schemas across Zod 4.4 intersections ([46c9846](https://github.com/fuf-stack/pixels/commit/46c9846cba5ec2553df90d1f932ffa98d389b7ef))

## [1.0.4](https://github.com/fuf-stack/pixels/compare/veto-v1.0.3...veto-v1.0.4) (2026-04-30)


### Bug Fixes

* **veto:** add some docs ([301f2e8](https://github.com/fuf-stack/pixels/commit/301f2e84c0f5c663c1c4546b58c7deb0b08176e9))

## [1.0.3](https://github.com/fuf-stack/pixels/compare/veto-v1.0.2...veto-v1.0.3) (2026-04-30)


### Bug Fixes

* **veto:** stabilize schema wrapper typings for discriminated unions and arrays ([0625643](https://github.com/fuf-stack/pixels/commit/0625643c6e3bb6d8028e728eb5150401736e2807))

## [1.0.2](https://github.com/fuf-stack/pixels/compare/veto-v1.0.1...veto-v1.0.2) (2026-04-30)


### Bug Fixes

* **veto:** align json and record schema typing with zod v4 ([d19ef88](https://github.com/fuf-stack/pixels/commit/d19ef88ee2ecf30d5769b92fb0770718354ec294))
* **veto:** expand type coverage for schema wrappers and refinements ([d04b123](https://github.com/fuf-stack/pixels/commit/d04b123f5cc12eb001745b03b7936848a98d24e8))

## [1.0.1](https://github.com/fuf-stack/pixels/compare/veto-v1.0.0...veto-v1.0.1) (2026-04-29)


### Bug Fixes

* **veto:** add zod v4 string refinement type/runtime coverage ([b467a50](https://github.com/fuf-stack/pixels/commit/b467a501ab934e7e4b89dc66c83fd1744d00aa3b))

## [1.0.0](https://github.com/fuf-stack/pixels/compare/veto-v0.13.2...veto-v1.0.0) (2026-04-22)


### ⚠ BREAKING CHANGES

* **veto:** veto v1 upgrades zod from v3 to v4, drops zodex, and switches schema serialization to native JSON Schema. See docs/veto-v1-upgrade.md for the full migration guide and packages/veto/codemods/v1-upgrade for an automated upgrade.

### Features

* **veto:** release v1 with zod v4, tsdown build, and JSON Schema serialization ([ad4df4a](https://github.com/fuf-stack/pixels/commit/ad4df4a1df136dbb40c91a183e15a5de96b759da))


### Bug Fixes

* **veto,uniform:** restore v4 compatibility for requiredness and error formatting ([77f492f](https://github.com/fuf-stack/pixels/commit/77f492f2b4d7c3932509423b1b5342b15e68a887))
* **veto:** keep nested requiredness independent from optional parents ([c5d7763](https://github.com/fuf-stack/pixels/commit/c5d7763176124e50a6f80ab8542e873d9db4fa32))
* **veto:** preserve mixed refineObject errors and use reportInput in normalization ([27e6c80](https://github.com/fuf-stack/pixels/commit/27e6c8095f41f7eeaedc25704f03873623906e19))

## [1.0.0] (unreleased)

### ⚠ BREAKING CHANGES

- **deps:** upgraded `zod` from `3.x` to `4.x`. Consumers must install Zod v4 in their project.
- **deps:** dropped the `zodex` dependency. The `SzType` re-export from `@fuf-stack/veto` is gone — use the new `SerializedSchema` type instead.
- **serializeSchema:** now returns JSON Schema (via `z.toJSONSchema`) instead of zodex's tagged tree. Custom `checkSchemaPath` callbacks must traverse JSON Schema fields (`properties`, `items`, `oneOf`/`anyOf`/`allOf`, `additionalProperties`).
- **errors:** issue payloads now reflect Zod v4 internals. veto preserves the v0 contract for the most common cases (`code`, `message`, `received`, `expected`, `options`, `keys`, ...) via a global error map and an issue normalizer, but consumers asserting on exact field-by-field equality should re-validate their snapshots. Notably:
  - `invalid_union_discriminator` is reported as `invalid_union` (Zod v4 collapsed the codes); veto still surfaces `message: 'Field is required'` and `options: [...]` when the discriminator is missing.
  - `invalid_value` is normalized back to `invalid_enum_value` / `invalid_literal` for downstream compatibility.
- **build:** package is now built with `tsdown` instead of `tsup`. The published artifacts (`dist/index.js`, `dist/index.mjs`, `dist/index.d.ts`) keep the same shape.

### Features

- **codemod:** added `pnpm --filter @fuf-stack/veto codemod:v1` to help consumer codebases migrate (rewrites `SzType` imports, warns on legacy zodex tag checks).
- **docs:** added `docs/veto-v1-upgrade.md` with the upgrade guide.

## [0.13.2](https://github.com/fuf-stack/pixels/compare/veto-v0.13.1...veto-v0.13.2) (2026-01-20)


### Bug Fixes

* **deps:** update dependency zod to v3.25.76 ([#1058](https://github.com/fuf-stack/pixels/issues/1058)) ([99cd113](https://github.com/fuf-stack/pixels/commit/99cd1130dbc97b56991a8919a4067a04f8070c76))
* **veto:** revert bundling of package to tsup ([e6f43ce](https://github.com/fuf-stack/pixels/commit/e6f43ce93a875851def71efbc52048c85f12bc3e))

## [0.13.1](https://github.com/fuf-stack/pixels/compare/veto-v0.13.0...veto-v0.13.1) (2025-12-16)


### Bug Fixes

* **veto:** include zod types into build ([ccaa396](https://github.com/fuf-stack/pixels/commit/ccaa396fce2e58441bfc43b06cc2893a18224cf8))

## [0.13.0](https://github.com/fuf-stack/pixels/compare/veto-v0.12.7...veto-v0.13.0) (2025-12-16)


### Features

* use tsdown for bundling ([7a701c4](https://github.com/fuf-stack/pixels/commit/7a701c4eaa3601a438487b2e89bcb682381f4157))

## [0.12.7](https://github.com/fuf-stack/pixels/compare/veto-v0.12.6...veto-v0.12.7) (2025-11-12)


### Bug Fixes

* reformat all code ([dfad412](https://github.com/fuf-stack/pixels/commit/dfad4120ad16e9ca2890bb4a7d9d7ac3b41a7413))
* **uniform:** rename FieldArray to Array ([a808259](https://github.com/fuf-stack/pixels/commit/a8082592b3544a75a0eeb2c5879a32f0dc94a5ba))


### Reverts

* **uniform:** rename Array to FieldArray again ([d7285b1](https://github.com/fuf-stack/pixels/commit/d7285b1efcbdf41426813b9f9d47065fe3895faa))

## [0.12.6](https://github.com/fuf-stack/pixels/compare/veto-v0.12.5...veto-v0.12.6) (2025-09-22)


### Bug Fixes

* **veto:** export also zodex types ([e624d13](https://github.com/fuf-stack/pixels/commit/e624d13fa66095f0159bdc89db8c406879f09a26))
* **veto:** expose more types ([b1ba2ca](https://github.com/fuf-stack/pixels/commit/b1ba2ca721277cf99784df0fbe502fd8dfb6d073))

## [0.12.5](https://github.com/fuf-stack/pixels/compare/veto-v0.12.4...veto-v0.12.5) (2025-09-22)


### Bug Fixes

* **veto:** expose type VStringRefinements ([872e90c](https://github.com/fuf-stack/pixels/commit/872e90ceda44448d21c2c0ee65d7e4a3b682e928))

## [0.12.4](https://github.com/fuf-stack/pixels/compare/veto-v0.12.3...veto-v0.12.4) (2025-09-22)


### Bug Fixes

* **veto:** lock zod version to 3.24.3 ([a729fd6](https://github.com/fuf-stack/pixels/commit/a729fd6e819b3907b2b1abf739c537927f2cccc7))

## [0.12.3](https://github.com/fuf-stack/pixels/compare/veto-v0.12.2...veto-v0.12.3) (2025-09-22)


### Bug Fixes

* **veto:** try to fix type issue with string ([accbd83](https://github.com/fuf-stack/pixels/commit/accbd831ae07bf67e261e427e1ec731296d684ea))

## [0.12.2](https://github.com/fuf-stack/pixels/compare/veto-v0.12.1...veto-v0.12.2) (2025-09-22)


### Bug Fixes

* reformat most components with latest eslint-config-fuf ([e686859](https://github.com/fuf-stack/pixels/commit/e686859e3755068ddbd586d67ac150b957b04ac3))
* **veto:** always trim strings frist during validation ([4b8f558](https://github.com/fuf-stack/pixels/commit/4b8f55878451180c9b65f9f0e0b7a18a7fe57209))

## [0.12.1](https://github.com/fuf-stack/pixels/compare/veto-v0.12.0...veto-v0.12.1) (2025-06-24)


### Bug Fixes

* **deps:** update dependency zod to v3.25.67 ([#1033](https://github.com/fuf-stack/pixels/issues/1033)) ([65af28f](https://github.com/fuf-stack/pixels/commit/65af28f61c6438dcfafe27bdad644218ed9f31e2))
* **uniform:** bump version ([9b96e5c](https://github.com/fuf-stack/pixels/commit/9b96e5cc2cab72cbd71f6a1354ef1c7111bf92cb))

## [0.12.0](https://github.com/fuf-stack/pixels/compare/veto-v0.11.0...veto-v0.12.0) (2025-06-06)


### Features

* **uniform:** add client validation + many render cycle performance optimizations ([c16a110](https://github.com/fuf-stack/pixels/commit/c16a1102f962cd72ce7c4a4705501cb85e318e17))


### Bug Fixes

* **deps:** update dependency zod to v3.24.4 ([#958](https://github.com/fuf-stack/pixels/issues/958)) ([5f27f7e](https://github.com/fuf-stack/pixels/commit/5f27f7e28bc7d349c12cf15a2921a3ed396be76c))
* **deps:** update dependency zod to v3.25.20 ([#989](https://github.com/fuf-stack/pixels/issues/989)) ([721a081](https://github.com/fuf-stack/pixels/commit/721a081cddde915a0d76360c9721eb6e619a7ad8))
* **deps:** update dependency zod to v3.25.23 ([#991](https://github.com/fuf-stack/pixels/issues/991)) ([6736050](https://github.com/fuf-stack/pixels/commit/6736050109deb9a0b40dc2d5c87b69439893b1cc))
* **deps:** update dependency zod to v3.25.28 ([#995](https://github.com/fuf-stack/pixels/issues/995)) ([16ed870](https://github.com/fuf-stack/pixels/commit/16ed87027db5535c91778e00bfcb6c6ddf92addf))
* **deps:** update dependency zod to v3.25.3 ([802030f](https://github.com/fuf-stack/pixels/commit/802030fd02582ea7c4c27f65cf2b888791de9691))
* **deps:** update dependency zod to v3.25.3 ([e59387b](https://github.com/fuf-stack/pixels/commit/e59387ba408288a489fb643a50a9b3880d1871f8))
* **deps:** update dependency zod to v3.25.30 ([#997](https://github.com/fuf-stack/pixels/issues/997)) ([546a8dd](https://github.com/fuf-stack/pixels/commit/546a8dd906ade85069bbc5df452ad355ceaf439f))
* **deps:** update dependency zod to v3.25.31 ([#1000](https://github.com/fuf-stack/pixels/issues/1000)) ([130174c](https://github.com/fuf-stack/pixels/commit/130174cb8d99337ca23aaab637d72c21bdb4b20e))
* **deps:** update dependency zod to v3.25.32 ([#1001](https://github.com/fuf-stack/pixels/issues/1001)) ([4f61849](https://github.com/fuf-stack/pixels/commit/4f618493786628ca1b6f8b222a5d9dd3c1beb3e8))
* **deps:** update dependency zod to v3.25.34 ([#1004](https://github.com/fuf-stack/pixels/issues/1004)) ([80296cf](https://github.com/fuf-stack/pixels/commit/80296cf1e1cae4682ec49327ce45fd5cde4feaef))
* **deps:** update dependency zod to v3.25.36 ([#1005](https://github.com/fuf-stack/pixels/issues/1005)) ([b6d3bf1](https://github.com/fuf-stack/pixels/commit/b6d3bf18d1375fee252739f736982fae5b36b128))
* **deps:** update dependency zod to v3.25.42 ([#1007](https://github.com/fuf-stack/pixels/issues/1007)) ([bca56f3](https://github.com/fuf-stack/pixels/commit/bca56f32f1a1dec2af610977a14081b611bce513))
* **deps:** update dependency zod to v3.25.46 ([#1009](https://github.com/fuf-stack/pixels/issues/1009)) ([7274ef6](https://github.com/fuf-stack/pixels/commit/7274ef6185e782c42d43507076c60806fa8d144c))
* **deps:** update dependency zod to v3.25.48 ([#1010](https://github.com/fuf-stack/pixels/issues/1010)) ([c336c1c](https://github.com/fuf-stack/pixels/commit/c336c1c507bba364680d402e70b4673153f8b864))
* **deps:** update dependency zod to v3.25.49 ([#1013](https://github.com/fuf-stack/pixels/issues/1013)) ([310955f](https://github.com/fuf-stack/pixels/commit/310955fb33ff0974ab4b4c7353ccd6f1af26c5ab))
* **deps:** update dependency zod to v3.25.50 ([#1019](https://github.com/fuf-stack/pixels/issues/1019)) ([2ba9ad4](https://github.com/fuf-stack/pixels/commit/2ba9ad41d9fbe60ecdb782eb008969727f65d81e))
* **deps:** update dependency zod to v3.25.51 ([#1020](https://github.com/fuf-stack/pixels/issues/1020)) ([d45eda7](https://github.com/fuf-stack/pixels/commit/d45eda71b6e2235f30a4029053454f0617f10a76))

## [0.11.0](https://github.com/fuf-stack/pixels/compare/veto-v0.10.2...veto-v0.11.0) (2025-04-23)


### Features

* **veto:** add custom validation to refineArray ([f001291](https://github.com/fuf-stack/pixels/commit/f001291ad42e63ad1f31d4a63eef07167861debe))
* **veto:** add stringToJSON validator ([f693c20](https://github.com/fuf-stack/pixels/commit/f693c20967b5dc904b5ce2afbc09483ae4d4b783))


### Bug Fixes

* **deps:** update dependency validator to v13.15.0 ([#842](https://github.com/fuf-stack/pixels/issues/842)) ([75940e1](https://github.com/fuf-stack/pixels/commit/75940e12f481b827a5083403ddcb932c395fa4e1))
* **deps:** update dependency zod to v3.24.3 ([#907](https://github.com/fuf-stack/pixels/issues/907)) ([684df63](https://github.com/fuf-stack/pixels/commit/684df6370326895488620775ed96eef2e559d0f2))
* **uniform:** version bump only ([da5b132](https://github.com/fuf-stack/pixels/commit/da5b13241beb7ccfadecaa5ec9b958d4fc4e7ba7))
* **veto:** allow optional strings in refineString ([00debd6](https://github.com/fuf-stack/pixels/commit/00debd63561b3227b5a85d46072c77faf314e04b))
* **veto:** bundle zodex + remove validator dep ([50a21df](https://github.com/fuf-stack/pixels/commit/50a21df8b469adbdda14ec3597c994017aeb084c))
* **veto:** do not return VetoOptional in VStringRefined ([f9b7400](https://github.com/fuf-stack/pixels/commit/f9b74001370c3172575bb5edc54cf86bc0a60780))
* **veto:** fix type issue in refineString ([eb6609d](https://github.com/fuf-stack/pixels/commit/eb6609d3620ff2e0ac83be7e97afc654a05dc7df))
* **veto:** fix types for custom refineArray ([7497136](https://github.com/fuf-stack/pixels/commit/74971362be37db8f0024ab45f766cf6d70d78436))
* **veto:** improve build process to bundle all dts types ([7a7c440](https://github.com/fuf-stack/pixels/commit/7a7c440f344da3d5ea52e7bcdca80e84eb9d8e5a))

## [0.10.2](https://github.com/fuf-stack/pixels/compare/veto-v0.10.1...veto-v0.10.2) (2025-04-23)


### Bug Fixes

* **uniform:** version bump only ([da5b132](https://github.com/fuf-stack/pixels/commit/da5b13241beb7ccfadecaa5ec9b958d4fc4e7ba7))

## [0.10.1](https://github.com/fuf-stack/pixels/compare/veto-v0.10.0...veto-v0.10.1) (2025-04-22)


### Bug Fixes

* **deps:** update dependency zod to v3.24.3 ([#907](https://github.com/fuf-stack/pixels/issues/907)) ([684df63](https://github.com/fuf-stack/pixels/commit/684df6370326895488620775ed96eef2e559d0f2))

## [0.10.0](https://github.com/fuf-stack/pixels/compare/veto-v0.9.6...veto-v0.10.0) (2025-04-15)


### Features

* **veto:** add stringToJSON validator ([f693c20](https://github.com/fuf-stack/pixels/commit/f693c20967b5dc904b5ce2afbc09483ae4d4b783))

## [0.9.6](https://github.com/fuf-stack/pixels/compare/veto-v0.9.5...veto-v0.9.6) (2025-04-01)


### Bug Fixes

* **veto:** improve build process to bundle all dts types ([7a7c440](https://github.com/fuf-stack/pixels/commit/7a7c440f344da3d5ea52e7bcdca80e84eb9d8e5a))

## [0.9.5](https://github.com/fuf-stack/pixels/compare/veto-v0.9.4...veto-v0.9.5) (2025-03-31)


### Bug Fixes

* **deps:** update dependency validator to v13.15.0 ([#842](https://github.com/fuf-stack/pixels/issues/842)) ([75940e1](https://github.com/fuf-stack/pixels/commit/75940e12f481b827a5083403ddcb932c395fa4e1))
* **veto:** bundle zodex + remove validator dep ([50a21df](https://github.com/fuf-stack/pixels/commit/50a21df8b469adbdda14ec3597c994017aeb084c))

## [0.9.4](https://github.com/fuf-stack/pixels/compare/veto-v0.9.3...veto-v0.9.4) (2025-01-21)


### Bug Fixes

* **veto:** do not return VetoOptional in VStringRefined ([f9b7400](https://github.com/fuf-stack/pixels/commit/f9b74001370c3172575bb5edc54cf86bc0a60780))

## [0.9.3](https://github.com/fuf-stack/pixels/compare/veto-v0.9.2...veto-v0.9.3) (2025-01-21)


### Bug Fixes

* **veto:** fix type issue in refineString ([eb6609d](https://github.com/fuf-stack/pixels/commit/eb6609d3620ff2e0ac83be7e97afc654a05dc7df))

## [0.9.2](https://github.com/fuf-stack/pixels/compare/veto-v0.9.1...veto-v0.9.2) (2025-01-20)


### Bug Fixes

* **veto:** allow optional strings in refineString ([00debd6](https://github.com/fuf-stack/pixels/commit/00debd63561b3227b5a85d46072c77faf314e04b))

## [0.9.1](https://github.com/fuf-stack/pixels/compare/veto-v0.9.0...veto-v0.9.1) (2025-01-10)


### Bug Fixes

* **veto:** fix types for custom refineArray ([7497136](https://github.com/fuf-stack/pixels/commit/74971362be37db8f0024ab45f766cf6d70d78436))

## [0.9.0](https://github.com/fuf-stack/pixels/compare/veto-v0.8.1...veto-v0.9.0) (2025-01-10)


### Features

* **veto:** add custom validation to refineArray ([f001291](https://github.com/fuf-stack/pixels/commit/f001291ad42e63ad1f31d4a63eef07167861debe))

## [0.8.1](https://github.com/fuf-stack/pixels/compare/veto-v0.8.0...veto-v0.8.1) (2024-12-20)


### Bug Fixes

* **veto:** adjust error message of null fields ([22d6090](https://github.com/fuf-stack/pixels/commit/22d6090c4586c63039ac10f6b750146bfb3683f2))

## [0.8.0](https://github.com/fuf-stack/pixels/compare/veto-v0.7.2...veto-v0.8.0) (2024-12-09)


### Features

* **veto:** add refineObject with custom refinement ([3eed7aa](https://github.com/fuf-stack/pixels/commit/3eed7aa5f35fca7e88ed3fe54873f7904e149eb6))

## [0.7.2](https://github.com/fuf-stack/pixels/compare/veto-v0.7.1...veto-v0.7.2) (2024-12-09)


### Bug Fixes

* **veto:** allow optional array schemas in refineArray ([20f6ca0](https://github.com/fuf-stack/pixels/commit/20f6ca0fd8754be8326f8254340b89db6647df70))

## [0.7.1](https://github.com/fuf-stack/pixels/compare/veto-v0.7.0...veto-v0.7.1) (2024-12-05)


### Bug Fixes

* **veto:** add custom to refineString ([da969ac](https://github.com/fuf-stack/pixels/commit/da969acf9583f5040e31e8c810067bde38867fba))

## [0.7.0](https://github.com/fuf-stack/pixels/compare/veto-v0.6.2...veto-v0.7.0) (2024-12-05)


### Features

* **veto:** add refineString with backlist and noConsecutiveCharacters ([23c3946](https://github.com/fuf-stack/pixels/commit/23c394689e744782c74a1e1864c4ccc5266b83aa))


### Bug Fixes

* **veto:** improve noConsecutiveCharacters implementation ([6a1e214](https://github.com/fuf-stack/pixels/commit/6a1e21430f52614d67291da703001779a42040e1))

## [0.6.2](https://github.com/fuf-stack/pixels/compare/veto-v0.6.1...veto-v0.6.2) (2024-12-05)


### Bug Fixes

* **veto:** use preprocess in refineArray to fix missing error issue ([0b91b90](https://github.com/fuf-stack/pixels/commit/0b91b904c35b4caabfaba78823264a5a39dee4a6))

## [0.6.1](https://github.com/fuf-stack/pixels/compare/veto-v0.6.0...veto-v0.6.1) (2024-11-28)


### Bug Fixes

* **veto:** try to add type annotation to new json validator ([cc831d5](https://github.com/fuf-stack/pixels/commit/cc831d562fa79c925e042c813e4429c052a87a16))

## [0.6.0](https://github.com/fuf-stack/pixels/compare/veto-v0.5.0...veto-v0.6.0) (2024-11-28)


### Features

* **veto:** complete refactor of error formatting + package structure ([90a119e](https://github.com/fuf-stack/pixels/commit/90a119e5918e418b927946c7617463fc7926a213))


### Bug Fixes

* **uniform:** start fixing the validation errors ([87af8b4](https://github.com/fuf-stack/pixels/commit/87af8b443cab66ae8e4691255b9f547e25d05faa))

## [0.5.0](https://github.com/fuf-stack/uniform/compare/veto-v0.4.3...veto-v0.5.0) (2024-07-11)


### Features

* **uniform:** add initial Select component  ([#272](https://github.com/fuf-stack/uniform/issues/272)) ([9563809](https://github.com/fuf-stack/uniform/commit/95638095a7b9e25f191e4455ec35947510c17251))

## [0.4.3](https://github.com/fuf-stack/uniform/compare/veto-v0.4.2...veto-v0.4.3) (2024-07-09)

### Bug Fixes

- **veto:** fix VetoSuccess type infer ([6ab6b53](https://github.com/fuf-stack/uniform/commit/6ab6b530a2bbf0930dc91f6a83ada6d6c7a2463e))

## [0.4.2](https://github.com/fuf-stack/uniform/compare/veto-v0.4.1...veto-v0.4.2) (2024-07-09)

### Bug Fixes

- **veto:** fix ts return type of refineArray ([83e2052](https://github.com/fuf-stack/uniform/commit/83e2052d851dae9098c737a89aa186bd360463e1))

## [0.4.1](https://github.com/fuf-stack/uniform/compare/veto-v0.4.0...veto-v0.4.1) (2024-07-09)

### Bug Fixes

- fix repo urls ([fc79102](https://github.com/fuf-stack/uniform/commit/fc791022cf9bdc72234f6e16013bcc0aa382f174))
- fix repository urls ([7d39c94](https://github.com/fuf-stack/uniform/commit/7d39c94bc3b73dd8820024db3ec6b131d9970f54))

## [0.4.0](https://github.com/fuf-stack/uniform/compare/veto-v0.3.32...veto-v0.4.0) (2024-05-27)

### Features

- **veto:** add objectLoose ([bed4cff](https://github.com/fuf-stack/uniform/commit/bed4cffecf78c165fbc69ed436d35032a8e4a189))

## [0.3.32](https://github.com/fuf-stack/uniform/compare/veto-v0.3.31...veto-v0.3.32) (2024-05-23)

### Bug Fixes

- **veto:** refactor exports ([e079b27](https://github.com/fuf-stack/uniform/commit/e079b2781804297624e44aa4ea2ec5a403d5a31a))

## [0.3.31](https://github.com/fuf-stack/uniform/compare/veto-v0.3.30...veto-v0.3.31) (2024-05-22)

### Bug Fixes

- **veto:** add type anotation to discriminatedUnion ([2ccd2ee](https://github.com/fuf-stack/uniform/commit/2ccd2eeffa303c94b7e13b291b13d19cc35e7a8d))

## [0.3.30](https://github.com/fuf-stack/uniform/compare/veto-v0.3.29...veto-v0.3.30) (2024-05-22)

### Bug Fixes

- **veto:** remove zod from peerDeps ([45bd8e9](https://github.com/fuf-stack/uniform/commit/45bd8e9a186845a9ed6cbce10454560905d56f4e))

## [0.3.29](https://github.com/fuf-stack/uniform/compare/veto-v0.3.28...veto-v0.3.29) (2024-05-22)

### Bug Fixes

- **veto:** bundle zod types again with --dts-resolve ([2e4e698](https://github.com/fuf-stack/uniform/commit/2e4e6980821fe6a547b9581a9d1ad667800add7d))

## [0.3.28](https://github.com/fuf-stack/uniform/compare/veto-v0.3.27...veto-v0.3.28) (2024-05-22)

### Bug Fixes

- **veto:** refactor some portable type anotations ([0569b95](https://github.com/fuf-stack/uniform/commit/0569b952dadf3de74637d749976c0f2bb1fce6b5))

## [0.3.27](https://github.com/fuf-stack/uniform/compare/veto-v0.3.26...veto-v0.3.27) (2024-05-22)

### Bug Fixes

- **veto:** add VetoNullable, VArraySchema and VArraySchema ([6d42799](https://github.com/fuf-stack/uniform/commit/6d427995a67eeef5857084b83bb295e5b2f8d480))

## [0.3.26](https://github.com/fuf-stack/uniform/compare/veto-v0.3.25...veto-v0.3.26) (2024-05-22)

### Bug Fixes

- **veto:** add VObjectRefined type ([874dd00](https://github.com/fuf-stack/uniform/commit/874dd0070aa5714bbcf1823e065ec9a9f374b7b9))
- **veto:** use VetoEffects in VObjectRefined ([dd284d5](https://github.com/fuf-stack/uniform/commit/dd284d5b757d1673accc09dd40d41f9164cf1a8b))

## [0.3.25](https://github.com/fuf-stack/uniform/compare/veto-v0.3.24...veto-v0.3.25) (2024-05-22)

### Bug Fixes

- **veto:** add type VEnumSchema ([3cd9156](https://github.com/fuf-stack/uniform/commit/3cd915675643eeaaf233bc806f400af3a400551b))

## [0.3.24](https://github.com/fuf-stack/uniform/compare/veto-v0.3.23...veto-v0.3.24) (2024-05-22)

### Bug Fixes

- **veto:** add VObjectSchema type ([4c4aa8a](https://github.com/fuf-stack/uniform/commit/4c4aa8a5ed13bfe6c6978cfbe4feb32fb8489ad6))

## [0.3.23](https://github.com/fuf-stack/uniform/compare/veto-v0.3.22...veto-v0.3.23) (2024-05-22)

### Bug Fixes

- **veto:** add type VetoOptional ([486a7a1](https://github.com/fuf-stack/uniform/commit/486a7a1908528f02015ba03bdb48b3ff6c42874e))

## [0.3.22](https://github.com/fuf-stack/uniform/compare/veto-v0.3.21...veto-v0.3.22) (2024-05-22)

### Bug Fixes

- **veto:** add options to VStringRefined and add VNumberRefined ([3fc48c7](https://github.com/fuf-stack/uniform/commit/3fc48c798da032cac3db6f37fe8c652efd82e79d))

## [0.3.21](https://github.com/fuf-stack/uniform/compare/veto-v0.3.20...veto-v0.3.21) (2024-05-22)

### Bug Fixes

- **veto:** add VStringRefined type ([f7d3dd2](https://github.com/fuf-stack/uniform/commit/f7d3dd2c0aeb2e96d82eee5adee2cfd37f122a24))

## [0.3.20](https://github.com/fuf-stack/uniform/compare/veto-v0.3.19...veto-v0.3.20) (2024-05-22)

### Bug Fixes

- **veto:** use direct string return type ([2803b0d](https://github.com/fuf-stack/uniform/commit/2803b0d91e2f70011c3d684afaac76dffcc24bd1))

## [0.3.19](https://github.com/fuf-stack/uniform/compare/veto-v0.3.18...veto-v0.3.19) (2024-05-22)

### Bug Fixes

- **veto:** create dts with tsup ([cabc23d](https://github.com/fuf-stack/uniform/commit/cabc23d4b0347706add79137f169f8c8d7dda8ec))

## [0.3.18](https://github.com/fuf-stack/uniform/compare/veto-v0.3.17...veto-v0.3.18) (2024-05-22)

### Bug Fixes

- **veto:** try to make string portable ([2a01afa](https://github.com/fuf-stack/uniform/commit/2a01afad1ba3c93c59e84aaeda5ad3b41dc1fc6c))

## [0.3.17](https://github.com/fuf-stack/uniform/compare/veto-v0.3.16...veto-v0.3.17) (2024-05-22)

### Bug Fixes

- **veto:** refactor some schema types ([4805648](https://github.com/fuf-stack/uniform/commit/480564898eb1d2858ff98b798c62ab333dcb5676))
- **veto:** refactor some types ([9dd9380](https://github.com/fuf-stack/uniform/commit/9dd938096bc87b22f14fa1ef9b4733d21d23cced))

## [0.3.16](https://github.com/fuf-stack/uniform/compare/veto-v0.3.15...veto-v0.3.16) (2024-05-22)

### Bug Fixes

- **veto:** do not inline zod types ([6c313b1](https://github.com/fuf-stack/uniform/commit/6c313b1399db76280273203f1e02377a37d70b11))

## [0.3.15](https://github.com/fuf-stack/uniform/compare/veto-v0.3.14...veto-v0.3.15) (2024-05-22)

### Bug Fixes

- **veto:** use dts-bundle-generator to generate types bundle ([b82220b](https://github.com/fuf-stack/uniform/commit/b82220b76f8a97746e7b02f0e115482b940415b7))

## [0.3.14](https://github.com/fuf-stack/uniform/compare/veto-v0.3.13...veto-v0.3.14) (2024-05-22)

### Bug Fixes

- **veto:** make all validators portable ([fc9bf0b](https://github.com/fuf-stack/uniform/commit/fc9bf0b11b0acae96e8cdfee54064bb7f4a76222))

## [0.3.13](https://github.com/fuf-stack/uniform/compare/veto-v0.3.12...veto-v0.3.13) (2024-05-21)

### Bug Fixes

- **veto:** use --dts-resolve ([c3e8781](https://github.com/fuf-stack/uniform/commit/c3e8781164045e294b070741b1d67a744ef1466b))

## [0.3.12](https://github.com/fuf-stack/uniform/compare/veto-v0.3.11...veto-v0.3.12) (2024-05-21)

### Bug Fixes

- **veto:** improve protable type of string ([b161e51](https://github.com/fuf-stack/uniform/commit/b161e51c0403ffd8c28d437aa4752cd3edcb1afd))

## [0.3.11](https://github.com/fuf-stack/uniform/compare/veto-v0.3.10...veto-v0.3.11) (2024-05-21)

### Bug Fixes

- **veto:** improve protable type of string ([7ffa34e](https://github.com/fuf-stack/uniform/commit/7ffa34e3af0bc3a11c210578b959841c7e54d29a))

## [0.3.10](https://github.com/fuf-stack/uniform/compare/veto-v0.3.9...veto-v0.3.10) (2024-05-21)

### Bug Fixes

- **veto:** improve protable type of string ([516cc5d](https://github.com/fuf-stack/uniform/commit/516cc5dd0de21963156f37ec53691bf389d0330f))

## [0.3.9](https://github.com/fuf-stack/uniform/compare/veto-v0.3.8...veto-v0.3.9) (2024-05-21)

### Bug Fixes

- **veto:** add protable type to string ([7c731d5](https://github.com/fuf-stack/uniform/commit/7c731d53a79138123083e54a35163c5a1114b4f4))

## [0.3.8](https://github.com/fuf-stack/uniform/compare/veto-v0.3.7...veto-v0.3.8) (2024-05-21)

### Bug Fixes

- **veto:** do not use --dts-resolve ([15e0baf](https://github.com/fuf-stack/uniform/commit/15e0baf4d8b9031284042903e13242e1302fbb9d))

## [0.3.7](https://github.com/fuf-stack/uniform/compare/veto-v0.3.6...veto-v0.3.7) (2024-05-21)

### Bug Fixes

- **veto:** add corrext protable type for VObject ([b22f8c1](https://github.com/fuf-stack/uniform/commit/b22f8c1a6b88fed5f07049799388cff5e6fa31fb))

## [0.3.6](https://github.com/fuf-stack/uniform/compare/veto-v0.3.5...veto-v0.3.6) (2024-05-21)

### Bug Fixes

- **veto:** cleanup index exports ([6f26f94](https://github.com/fuf-stack/uniform/commit/6f26f94747dc9c5c29653ea73507cc67d52078cd))

## [0.3.5](https://github.com/fuf-stack/uniform/compare/veto-v0.3.4...veto-v0.3.5) (2024-05-21)

### Bug Fixes

- **veto:** include zod types with --dts-resolve ([684e9b6](https://github.com/fuf-stack/uniform/commit/684e9b6d6101f4aff7e10b187d95ffaf9e2447ac))

## [0.3.4](https://github.com/fuf-stack/uniform/compare/veto-v0.3.3...veto-v0.3.4) (2024-05-21)

### Bug Fixes

- **veto:** try to bundle zod resolved ([f424891](https://github.com/fuf-stack/uniform/commit/f4248919018aa32fee3a7feec6ef649ecf2fb592))

## [0.3.3](https://github.com/fuf-stack/uniform/compare/veto-v0.3.2...veto-v0.3.3) (2024-05-21)

### Bug Fixes

- **veto:** bundle zod types with dts-bundle-generator ([82a2c29](https://github.com/fuf-stack/uniform/commit/82a2c29495420a6e3fd7ef0e0312fc752cc94a09))
- **veto:** try to bundle zod correctly ([b2c61bd](https://github.com/fuf-stack/uniform/commit/b2c61bdd31489844e142be5ed2135980557fa911))

## [0.3.2](https://github.com/fuf-stack/uniform/compare/veto-v0.3.1...veto-v0.3.2) (2024-05-21)

### Bug Fixes

- **veto:** try to export zod types to make them portable ([9f28172](https://github.com/fuf-stack/uniform/commit/9f28172fa3cba2f1bec203cb2a2c60039217afb1))

## [0.3.1](https://github.com/fuf-stack/uniform/compare/veto-v0.3.0...veto-v0.3.1) (2024-05-20)

### Bug Fixes

- **deps:** update dependency validator to v13.12.0 ([145ad79](https://github.com/fuf-stack/uniform/commit/145ad794377f0cc17c58b735026c831cdb9468bc))
- **deps:** update dependency zod to v3.23.7 ([ba5b0dd](https://github.com/fuf-stack/uniform/commit/ba5b0ddce7bd616fbd1fbdfb657a90565c56f424))
- **deps:** update dependency zod to v3.23.8 ([4d8fe8a](https://github.com/fuf-stack/uniform/commit/4d8fe8a678e23912b50bd28561033ce87e099130))

## [0.3.0](https://github.com/fuf-stack/uniform/compare/veto-v0.2.1...veto-v0.3.0) (2024-05-06)

### Features

- **pixels:** refactor Modal sizes + update tailwind variants ([8f80363](https://github.com/fuf-stack/uniform/commit/8f80363acbddd8aed080fe637267cbdc3c844abd))

### Bug Fixes

- **deps:** update dependency zod to v3.23.3 ([37cb1bb](https://github.com/fuf-stack/uniform/commit/37cb1bb56f5312be2d835781c2a98990211ab803))
- **deps:** update dependency zod to v3.23.4 ([494027c](https://github.com/fuf-stack/uniform/commit/494027cdea52bb207383d9e72f6dd628f850438a))
- **deps:** update dependency zod to v3.23.5 ([7acc828](https://github.com/fuf-stack/uniform/commit/7acc82890f28035297c62a8212753c6ee08aaaaa))
- **deps:** update dependency zod to v3.23.6 ([8cdff31](https://github.com/fuf-stack/uniform/commit/8cdff31c67b13a416ae61352c0e72690a6c1c27f))

## [0.2.1](https://github.com/fuf-stack/uniform/compare/veto-v0.2.0...veto-v0.2.1) (2024-04-22)

### Bug Fixes

- **deps:** update dependency zod to v3.22.5 ([970e103](https://github.com/fuf-stack/uniform/commit/970e103dd572dc2547b3dcf281acf16a8fd1160a))
- **deps:** update dependency zod to v3.23.0 ([412eb0b](https://github.com/fuf-stack/uniform/commit/412eb0b984c16413daef11d7f77cbee628d4bf88))

## [0.2.0](https://github.com/fuf-stack/uniform/compare/veto-v0.1.4...veto-v0.2.0) (2024-04-15)

### Features

- **uniform:** add initial package ([c189b28](https://github.com/fuf-stack/uniform/commit/c189b287a83d43f41db715de8a9d5ebe0a558a1d))

## [0.1.4](https://github.com/fuf-stack/uniform/compare/veto-v0.1.3...veto-v0.1.4) (2024-04-12)

### Bug Fixes

- **veto:** expose VNumber ([8138052](https://github.com/fuf-stack/uniform/commit/8138052a97c559aaf68d0f11bd998ac97a02f884))

## [0.1.3](https://github.com/fuf-stack/uniform/compare/veto-v0.1.2...veto-v0.1.3) (2024-04-12)

### Bug Fixes

- **veto:** expose VetoEffects ([fb6cb82](https://github.com/fuf-stack/uniform/commit/fb6cb82e67ad537de407727a713b6aab34c3711d))

## [0.1.2](https://github.com/fuf-stack/uniform/compare/veto-v0.1.1...veto-v0.1.2) (2024-04-12)

### Bug Fixes

- **veto:** make package public ([47ad3d0](https://github.com/fuf-stack/uniform/commit/47ad3d02f5cbcbb112599a75e4cdbe3c47921490))

## [0.1.1](https://github.com/fuf-stack/uniform/compare/veto-v0.1.0...veto-v0.1.1) (2024-04-12)

### Bug Fixes

- **veto:** add keywords ([1f5672c](https://github.com/fuf-stack/uniform/commit/1f5672ca642341e23a1556782433434e1503b386))

## [0.1.0](https://github.com/fuf-stack/uniform/compare/veto-v0.0.1...veto-v0.1.0) (2024-04-12)

### Features

- **veto:** also export z ([3b9d552](https://github.com/fuf-stack/uniform/commit/3b9d5520ab403519e6a8fe3be94333f05d31d4c3))

## 0.0.1 (2024-04-12)

### Features

- **veto:** add initial package ([c2d360a](https://github.com/fuf-stack/uniform/commit/c2d360ab1ab6f7b3b8a1a61c7c3c377dd44ce697))

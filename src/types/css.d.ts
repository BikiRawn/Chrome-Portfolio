/**
 * Ambient module declarations for plain (non-module) CSS side-effect imports,
 * e.g. `import "./globals.css";` in the root layout. `tsc`/`next build` don't
 * actually need this (a side-effect import has no bindings to type), but some
 * editor TypeScript servers flag it anyway — this silences that defensively.
 */
declare module "*.css";

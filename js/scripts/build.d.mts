import type { BuildOptions } from "esbuild";
export declare const entries: Record<string, string>;
export declare const bundleOptions: BuildOptions & { absWorkingDir: string };
export declare const buildOptions: BuildOptions & { absWorkingDir: string };
export declare const serverEntries: Record<string, string>;
export declare const serverBundleOptions: BuildOptions & { absWorkingDir: string };
export declare const serverBuildOptions: BuildOptions & { absWorkingDir: string };

import type { Compiler, Configuration } from "webpack";

type Output = NonNullable<Configuration["output"]>;

export default class ExposeRuntimeCssAssetsPlugin {
  constructor(options: { filename: NonNullable<Output["filename"]> });
  apply(compiler: Compiler): void;
}

import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";

export default {
  target: "async-node",
  mode: "development",
  output: {
    filename: "main.js",
    chunkFilename: "[id]-[contenthash].js",
    path: new URL("./dist", import.meta.url).pathname,
    publicPath: "auto",
    module: true,
  },
  experiments: {
    outputModule: true,
  },
  devServer: {
    hot: true,
    port: 3002,
    devMiddleware: {
      writeToDisk: true, // Force writing files to disk
    },
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "remote",
      filename: "remoteEntry.js",
      library: { type: "commonjs-module" },
      exposes: {
        "./dataService": "./src/dataService.js",
        "./utils": "./src/utils.js",
      },
      shared: {
        express: { singleton: true },
      },
      runtimePlugins: ["@module-federation/node/runtimePlugin"],
    }),
  ],
  externals: {
    express: "module express",
    cors: "module cors",
  },
  resolve: {
    extensions: [".js", ".ts"],
  },
};

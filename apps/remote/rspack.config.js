import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";

export default {
  target: "async-node",
  mode: "development",
  output: {
    filename: "main.cjs",
    chunkFilename: "[id]-[contenthash].js",
    path: new URL("./dist", import.meta.url).pathname,
    publicPath: "auto",
    libraryTarget: "commonjs2",
    module: false,
  },
  devServer: {
    hot: true,
    port: 3002,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "remote",
      filename: "remoteEntry.js",
      library: { type: "commonjs2" },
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

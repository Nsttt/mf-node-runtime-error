import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";

export default {
  target: "async-node",
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    chunkFilename: '[id]-[contenthash].js',
    path: new URL("./dist", import.meta.url).pathname,
    publicPath: "http://localhost:3002/",
    module: true,
  },
  experiments: {
    outputModule: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "remote",
      filename: "remoteEntry.js",
      exposes: {
        "./dataService": "./src/dataService.js",
        "./utils": "./src/utils.js",
      },
      shared: {
        express: { singleton: true },
      },
      runtimePlugins: ['@module-federation/node/runtimePlugin'],
      library: { type: 'module' },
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
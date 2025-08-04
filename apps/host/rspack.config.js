import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";

export default {
  target: "async-node",
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    chunkFilename: '[id]-[contenthash].js',
    path: new URL("./dist", import.meta.url).pathname,
    publicPath: "http://localhost:3001/",
    module: true,
  },
  experiments: {
    outputModule: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "host",
      remotes: {
        remote: "remote@http://localhost:3002/remoteEntry.js",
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
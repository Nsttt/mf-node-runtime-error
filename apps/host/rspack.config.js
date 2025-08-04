export default {
  target: "async-node",
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "main.cjs",
    chunkFilename: "[id]-[contenthash].js",
    path: new URL("./dist", import.meta.url).pathname,
    publicPath: "auto",
    libraryTarget: "commonjs2",
    module: false,
  },
  externals: {
    express: "module express",
    cors: "module cors",
  },
  resolve: {
    extensions: [".js", ".ts"],
  },
  // optimization: {
  //   runtimeChunk: "single",
  // },
};

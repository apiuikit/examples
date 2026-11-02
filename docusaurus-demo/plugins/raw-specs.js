// Makes `import spec from './spec.yaml'` return the file's text, for
// apiuikit's parser components (`OpenAPIRenderer`, `AsyncAPIRenderer`), which
// take the raw document as a string. `asset/source` is built into both webpack
// 5 and Rspack, so no extra loader package is needed.
module.exports = function rawSpecs() {
  return {
    name: 'raw-specs',
    configureWebpack() {
      return {
        module: {
          rules: [{ test: /\.ya?ml$/, type: 'asset/source' }],
        },
      };
    },
  };
};

// See plugins/raw-specs.js: YAML files import as their raw text.
declare module '*.yaml' {
  const source: string;
  export default source;
}
declare module '*.yml' {
  const source: string;
  export default source;
}

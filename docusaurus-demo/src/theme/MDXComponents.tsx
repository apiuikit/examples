// Wraps the theme's MDX component map (the "wrap" form of swizzling) so
// apiuikit's components can be used in every .mdx file without an import.
// See https://docusaurus.io/docs/markdown-features/react#mdx-component-scope
import MDXComponents from '@theme-original/MDXComponents';
import 'apiuikit/style.css';
import * as apiuikit from '@site/src/components/apiuikit';

export default {
  ...MDXComponents,
  ...apiuikit,
};

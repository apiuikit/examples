import { useMemo, type ComponentType } from 'react';
import { useColorMode } from '@docusaurus/theme-common';
import * as apiuikit from 'apiuikit';
import type { ConfigInterface } from 'apiuikit';

// apiuikit has its own light/dark theme. Docusaurus has its own color mode
// toggle. This wrapper feeds the site's mode into apiuikit's `config`, so
// every component follows the navbar toggle. `useColorMode()` is
// hydration-safe: it reports the default mode until the page has hydrated.
function withSiteColorMode<P extends { config?: ConfigInterface }>(Component: ComponentType<P>) {
  function Themed(props: P) {
    const { colorMode } = useColorMode();
    const config = useMemo<ConfigInterface>(
      () => ({ ...props.config, theme: { ...props.config?.theme, mode: colorMode } }),
      [props.config, colorMode],
    );
    return <Component {...props} config={config} />;
  }
  Themed.displayName = `Themed(${Component.displayName ?? Component.name})`;
  return Themed;
}

// Full-page widgets
export const OpenAPI = withSiteColorMode(apiuikit.OpenAPI);
export const AsyncAPI = withSiteColorMode(apiuikit.AsyncAPI);

// Full-page widgets that parse the document from a YAML or JSON string
export const OpenAPIRenderer = withSiteColorMode(apiuikit.OpenAPIRenderer);
export const AsyncAPIRenderer = withSiteColorMode(apiuikit.AsyncAPIRenderer);

// Providers, which share one resolved document (and its config) with the
// sections inside them
export const OpenAPIProvider = withSiteColorMode(apiuikit.OpenAPIProvider);
export const AsyncAPIProvider = withSiteColorMode(apiuikit.AsyncAPIProvider);

// OpenAPI sections
export const OpenAPIInfo = withSiteColorMode(apiuikit.OpenAPIInfo);
export const OpenAPIServers = withSiteColorMode(apiuikit.OpenAPIServers);
export const OpenAPIEndpoints = withSiteColorMode(apiuikit.OpenAPIEndpoints);
export const OpenAPIEndpoint = withSiteColorMode(apiuikit.OpenAPIEndpoint);
export const OpenAPIWebhooks = withSiteColorMode(apiuikit.OpenAPIWebhooks);
export const OpenAPIWebhook = withSiteColorMode(apiuikit.OpenAPIWebhook);

// AsyncAPI sections
export const AsyncAPIInfo = withSiteColorMode(apiuikit.AsyncAPIInfo);
export const AsyncAPIServers = withSiteColorMode(apiuikit.AsyncAPIServers);
export const AsyncAPIOperations = withSiteColorMode(apiuikit.AsyncAPIOperations);
export const AsyncAPIOperation = withSiteColorMode(apiuikit.AsyncAPIOperation);
export const AsyncAPIMessages = withSiteColorMode(apiuikit.AsyncAPIMessages);
export const AsyncAPIMessage = withSiteColorMode(apiuikit.AsyncAPIMessage);

// Schemas, for either spec. AsyncAPISchemas and OpenAPISchemas are
// deprecated aliases of Schemas.
export const Schemas = withSiteColorMode(apiuikit.Schemas);
export const Schema = withSiteColorMode(apiuikit.Schema);
export const AsyncAPISchemas = withSiteColorMode(apiuikit.AsyncAPISchemas);
export const OpenAPISchemas = withSiteColorMode(apiuikit.OpenAPISchemas);

// Schema building blocks. They take no config: they read the theme from the
// provider they're rendered under.
export const SchemaTree = apiuikit.SchemaTree;
export const SchemaTab = apiuikit.SchemaTab;

import { useMemo, type ComponentType } from 'react';
import { useColorMode } from '@docusaurus/theme-common';
import * as apiuikit from 'apiuikit';
import type { ConfigInterface, ThemeConfig } from 'apiuikit';

// Match apiuikit to the rest of the site: the greens are the Infima variables
// in src/css/custom.css, and the backgrounds are Docusaurus's own. The brand
// scale applies to both modes, so dark mode gets a lighter one here, the same
// way custom.css lightens --ifm-color-primary.
const siteTheme: Record<'light' | 'dark', ThemeConfig> = {
  light: {
    mode: 'light',
    colors: { primary: { 500: '#2e8555', 600: '#277148', 700: '#205d3b' } },
    light: { background: '#ffffff' },
  },
  dark: {
    mode: 'dark',
    colors: {
      primary: { 500: '#25c2a0', 600: '#29d5b0', 700: '#4fddbf' },
      neutral: { 50: '#242526', 100: '#303133', 200: '#444950' },
    },
    dark: {
      background: '#1b1b1d',
      surface: '#242526',
      border: '#444950',
      textPrimary: '#e3e3e3',
      textSecondary: '#c4c7cc',
      textMuted: '#9da1a8',
    },
  },
};

// apiuikit has its own light/dark theme. Docusaurus has its own color mode
// toggle. This wrapper feeds the site's mode into apiuikit's `config`, so
// every component follows the navbar toggle. `useColorMode()` is
// hydration-safe: it reports the default mode until the page has hydrated.
// A `config` passed in the page still applies on top.
function withSiteConfig<P extends { config?: ConfigInterface }>(Component: ComponentType<P>) {
  function Themed(props: P) {
    const { colorMode } = useColorMode();
    const config = useMemo<ConfigInterface>(
      () => ({
        ...props.config,
        // "Try It Out" sends real requests from the reader's browser, so only
        // turn it on for specs you trust.
        show: { tryIt: true, ...props.config?.show },
        theme: { ...siteTheme[colorMode], ...props.config?.theme },
      }),
      [props.config, colorMode],
    );
    return <Component {...props} config={config} />;
  }
  Themed.displayName = `Themed(${Component.displayName ?? Component.name})`;
  return Themed;
}

// Full-page widgets
export const OpenAPI = withSiteConfig(apiuikit.OpenAPI);
export const AsyncAPI = withSiteConfig(apiuikit.AsyncAPI);

// Full-page widgets that parse the document from a YAML or JSON string
export const OpenAPIRenderer = withSiteConfig(apiuikit.OpenAPIRenderer);
export const AsyncAPIRenderer = withSiteConfig(apiuikit.AsyncAPIRenderer);

// Providers, which share one resolved document (and its config) with the
// sections inside them
export const OpenAPIProvider = withSiteConfig(apiuikit.OpenAPIProvider);
export const AsyncAPIProvider = withSiteConfig(apiuikit.AsyncAPIProvider);

// OpenAPI sections
export const OpenAPIInfo = withSiteConfig(apiuikit.OpenAPIInfo);
export const OpenAPIServers = withSiteConfig(apiuikit.OpenAPIServers);
export const OpenAPIEndpoints = withSiteConfig(apiuikit.OpenAPIEndpoints);
export const OpenAPIEndpoint = withSiteConfig(apiuikit.OpenAPIEndpoint);
export const OpenAPIWebhooks = withSiteConfig(apiuikit.OpenAPIWebhooks);
export const OpenAPIWebhook = withSiteConfig(apiuikit.OpenAPIWebhook);

// AsyncAPI sections
export const AsyncAPIInfo = withSiteConfig(apiuikit.AsyncAPIInfo);
export const AsyncAPIServers = withSiteConfig(apiuikit.AsyncAPIServers);
export const AsyncAPIOperations = withSiteConfig(apiuikit.AsyncAPIOperations);
export const AsyncAPIOperation = withSiteConfig(apiuikit.AsyncAPIOperation);
export const AsyncAPIMessages = withSiteConfig(apiuikit.AsyncAPIMessages);
export const AsyncAPIMessage = withSiteConfig(apiuikit.AsyncAPIMessage);

// Schemas, for either spec. AsyncAPISchemas and OpenAPISchemas are
// deprecated aliases of Schemas.
export const Schemas = withSiteConfig(apiuikit.Schemas);
export const Schema = withSiteConfig(apiuikit.Schema);
export const AsyncAPISchemas = withSiteConfig(apiuikit.AsyncAPISchemas);
export const OpenAPISchemas = withSiteConfig(apiuikit.OpenAPISchemas);

// Schema building blocks. They take no config: they read the theme from the
// provider they're rendered under.
export const SchemaTree = apiuikit.SchemaTree;
export const SchemaTab = apiuikit.SchemaTab;

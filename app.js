import mermaid from 'mermaid';
import { icons } from '@mermaid-js/plugin-icons';
import { icons as logos } from '@iconify-json/logos';

// Register the plugin (required for mindmap ::icon() and flowchart icon shapes)
await mermaid.registerExternalDiagrams([icons]);

// Register the "logos" pack — this gives you thousands of tech brand logos
mermaid.registerIconPacks([
  {
    name: 'logos',                 // you will reference icons as logos:xxx
    loader: () => Promise.resolve(logos),
  },
]);

mermaid.initialize({ startOnLoad: true });
## Usage

```bash
vp add -D @bergbok/oxfmt-config
```

### Vite+

```typescript
// vite.config.ts
import oxfmtConfig from '@bergbok/oxfmt-config';
import { defineConfig } from 'vite-plus';

export default defineConfig({
	fmt: oxfmtConfig
});
```

### Oxfmt

```typescript
// oxfmt.config.ts
import oxfmtConfig from '@bergbok/oxfmt-config';
import { defineConfig } from 'oxfmt';

export default defineConfig(oxfmtConfig);
```

## Extending

```typescript
import baseConfig from '@bergbok/oxfmt-config';
import type { OxfmtConfig } from 'vite-plus/fmt'; // or 'oxfmt'

// https://oxc.rs/docs/guide/usage/formatter/config-file-reference.html
export default {
	...baseConfig,
	semi: false
} satisfies OxfmtConfig;
```

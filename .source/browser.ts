// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"getting-started.mdx": () => import("../content/docs/getting-started.mdx?collection=docs"), "index.mdx": () => import("../content/docs/index.mdx?collection=docs"), "ruah-cli.mdx": () => import("../content/docs/ruah-cli.mdx?collection=docs"), "ruah-conv.mdx": () => import("../content/docs/ruah-conv.mdx?collection=docs"), "ruah-eval.mdx": () => import("../content/docs/ruah-eval.mdx?collection=docs"), "ruah-guard.mdx": () => import("../content/docs/ruah-guard.mdx?collection=docs"), "ruah-opt.mdx": () => import("../content/docs/ruah-opt.mdx?collection=docs"), "ruah-orch.mdx": () => import("../content/docs/ruah-orch.mdx?collection=docs"), "ruah-verify.mdx": () => import("../content/docs/ruah-verify.mdx?collection=docs"), "ruah-watch.mdx": () => import("../content/docs/ruah-watch.mdx?collection=docs"), "map/index.mdx": () => import("../content/docs/map/index.mdx?collection=docs"), "map/privacy.mdx": () => import("../content/docs/map/privacy.mdx?collection=docs"), "map/terms.mdx": () => import("../content/docs/map/terms.mdx?collection=docs"), }),
};
export default browserCollections;
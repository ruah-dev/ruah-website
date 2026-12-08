// @ts-nocheck
import * as __fd_glob_14 from "../content/docs/map/terms.mdx?collection=docs"
import * as __fd_glob_13 from "../content/docs/map/privacy.mdx?collection=docs"
import * as __fd_glob_12 from "../content/docs/map/index.mdx?collection=docs"
import * as __fd_glob_11 from "../content/docs/ruah-watch.mdx?collection=docs"
import * as __fd_glob_10 from "../content/docs/ruah-verify.mdx?collection=docs"
import * as __fd_glob_9 from "../content/docs/ruah-orch.mdx?collection=docs"
import * as __fd_glob_8 from "../content/docs/ruah-opt.mdx?collection=docs"
import * as __fd_glob_7 from "../content/docs/ruah-guard.mdx?collection=docs"
import * as __fd_glob_6 from "../content/docs/ruah-eval.mdx?collection=docs"
import * as __fd_glob_5 from "../content/docs/ruah-conv.mdx?collection=docs"
import * as __fd_glob_4 from "../content/docs/ruah-cli.mdx?collection=docs"
import * as __fd_glob_3 from "../content/docs/index.mdx?collection=docs"
import * as __fd_glob_2 from "../content/docs/getting-started.mdx?collection=docs"
import { default as __fd_glob_1 } from "../content/docs/map/meta.json?collection=docs"
import { default as __fd_glob_0 } from "../content/docs/meta.json?collection=docs"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const docs = await create.docs("docs", "content/docs", {"meta.json": __fd_glob_0, "map/meta.json": __fd_glob_1, }, {"getting-started.mdx": __fd_glob_2, "index.mdx": __fd_glob_3, "ruah-cli.mdx": __fd_glob_4, "ruah-conv.mdx": __fd_glob_5, "ruah-eval.mdx": __fd_glob_6, "ruah-guard.mdx": __fd_glob_7, "ruah-opt.mdx": __fd_glob_8, "ruah-orch.mdx": __fd_glob_9, "ruah-verify.mdx": __fd_glob_10, "ruah-watch.mdx": __fd_glob_11, "map/index.mdx": __fd_glob_12, "map/privacy.mdx": __fd_glob_13, "map/terms.mdx": __fd_glob_14, });
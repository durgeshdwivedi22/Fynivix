import { n as Shell, t as PageHead } from "./_ssr/shell-DfLwz9bX.mjs";
import { a as Route$5, o as useSite } from "./_ssr/router-jyPXP0tf.mjs";
import { S as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-B9M1puyF.js
var import_jsx_runtime = require_jsx_runtime();
function Post() {
	const { slug } = Route$5.useParams();
	const { state } = useSite();
	const post = state.posts.find((p) => p.slug === slug);
	if (!post) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Insights",
		title: "Missing note"
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: `${post.category} · ${post.date}`,
		title: post.title,
		body: post.excerpt
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "container-page max-w-3xl py-12 text-lg",
		children: post.body
	})] });
}
export { Post as component };

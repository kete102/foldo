import { definePlugin } from "nitro";
import { verifyAccess } from "../../src/lib/server/cloudflare-access";

export default definePlugin((app) => {
	if (process.env.RAILWAY_ENVIRONMENT_NAME !== "staging") return;

	// Nitro serves static assets before global middleware.
	const handle = app.fetch.bind(app);
	app.fetch = async (request) => {
		const assertion = request.headers.get("Cf-Access-Jwt-Assertion");
		if (!(await verifyAccess(assertion))) {
			return new Response("Unauthorized", {
				status: 401,
				headers: { "Cache-Control": "private, no-store" },
			});
		}
		return handle(request);
	};
});

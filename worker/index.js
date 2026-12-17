import functions from '../.wrangler/compiled/index.js';

export default {
  fetch(request, env, context) {
    // Preserve the exact Pages include rule even when a static asset misses.
    if (new URL(request.url).pathname !== '/api/quiz') {
      return env.ASSETS.fetch(request);
    }
    return functions.fetch(request, env, context);
  },
};

// app.html can't see the route's locale, so this hook sets <html lang> and dir
// for every /<locale>/ page. Under adapter-static that happens at build time.
const RTL_LANGUAGES = new Set(['ar', 'fa', 'he', 'ur']);

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
  const locale = event.params.locale;
  if (!locale) return resolve(event);

  const dir = RTL_LANGUAGES.has(locale.split('-')[0]) ? 'rtl' : 'ltr';

  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace(/<html lang="[^"]*"/, `<html lang="${locale}" dir="${dir}"`)
  });
}

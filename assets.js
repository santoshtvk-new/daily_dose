// Resolve alongside the JS bundle even when Flask serves the HTML elsewhere.
export const resource=path=>new URL(path,import.meta.url).href
export const art=name=>resource('assets/'+name)

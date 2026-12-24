// Optional and scoped to the configured Replay site; other sites are unchanged.
try {
    importScripts('/Replay/cdn-router.js');
} catch { /* Local/private cache still works. */ }
const networkFetch = (input, init) => self.replayCdnFetch ? self.replayCdnFetch(input, init) : fetch(input, init);
const STATIC_CACHE_NAME = 'unknown-reality-static-v8';
// Separate cache keeps existing model downloads when Replay's asset policy changes.
const REPLAY_CACHE_NAME = 'unknown-reality-replay-v1';
const REPLAY_ASSET = /^\/Replay(?:[1-7])?\/.+\.(?:svg|png|webp|jpe?g|gif|wav|flac|mp3|mp4|webm|woff2?|ttf|json)$/i;
const APP_ASSET = /^\/(?:assets\/.+\.(?:js|css|svg|png|webp|jpe?g|gif|woff2?|ttf|wasm)|fonts\/.+\.(?:woff2?|ttf))$/;
const HASHED_ASSET = /(?:^|\/)[^/]+-[\w-]{8,}\.(?:js|css|png|webp|wav|flac|mp4|webm)$/;

function isReplayNavigation(request, url) {
    return request.mode === 'navigate' && isReplayPage(url);
}

function isReplayPage(url) {
    return url.pathname === '/' && /^Replay(?:[1-7])?$/.test(url.searchParams.get('content') || '');
}

function isReplayResource(pathname) {
    return REPLAY_ASSET.test(pathname) || APP_ASSET.test(pathname);
}

async function replayFetch(event, url) {
    // Cache storage is optional: private browsing/quota failures must not block playback.
    let cache;
    try {
        cache = await caches.open(REPLAY_CACHE_NAME);
    } catch {
        return networkFetch(event.request);
    }
    const navigation = isReplayNavigation(event.request, url);
    const key = navigation ? event.request : new Request(url.href);
    const range = event.request.headers.get('range');
    // Safari probes two bytes, then asks for the complete movie while its cache
    // warm-up is still downloading. Reuse that in-flight download first.
    if (range && inFlightFullCacheFetches.has(key.url)) await inFlightFullCacheFetches.get(key.url);
    const cached = await cache.match(key);
    const mutable = navigation || url.pathname.endsWith('.json');
    const refresh = async () => {
        const response = await networkFetch(event.request);
        const type = response.headers.get('content-type') || '';
        if (response.status === 200 && !/no-store|private/i.test(response.headers.get('cache-control') || '') &&
            (navigation || !/text\/html/i.test(type))) {
            try {
                const copy = response.clone();
                await cache.put(key, new Response(copy.body, {
                    status: 200,
                    headers: decodedHeaders(copy)
                }));
            } catch { /* Quota exhausted: keep the network response working. */ }
        }
        return response;
    };
    if (mutable) {
        try {
            const response = await refresh();
            if (response.status >= 500 && cached) return cached;
            return response;
        } catch (error) {
            if (cached) return cached;
            throw error;
        }
    }
    if (cached) {
        // Editable logos are shown immediately and checked in the background.
        // Content-hashed resources never make a background request.
        if (!HASHED_ASSET.test(url.pathname) && !range) event.waitUntil(refresh().catch(() => undefined));
        return range ? createRangeResponse(cached, range, 'HIT') : withCacheStatus(cached, 'HIT', url.pathname);
    }
    if (range) {
        const response = await refresh();
        if (response.status === 206 && !/no-store|private/i.test(response.headers.get('cache-control') || '')) {
            const fullRange = /^bytes 0-(\d+)\/(\d+)$/.exec(response.headers.get('content-range') || '');
            if (fullRange && Number(fullRange[1]) + 1 === Number(fullRange[2])) {
                // Chrome often asks for bytes=0- and receives the entire video as 206.
                // Save that existing body as 200 instead of downloading the file twice.
                const copy = response.clone(),
                    headers = decodedHeaders(copy);
                headers.delete('Content-Range');
                const save = putCacheableStaticResponse(cache, new Request(url.href), new Response(copy.body, {
                        status: 200,
                        headers
                    }), url.pathname)
                    .finally(() => inFlightFullCacheFetches.delete(url.href));
                inFlightFullCacheFetches.set(url.href, save);
                event.waitUntil(save);
            } else event.waitUntil(warmFullStaticCache(cache, new Request(url.href), url.pathname));
        }
        return response;
    }
    if (!inFlightStaticFetches.has(key.url)) {
        inFlightStaticFetches.set(key.url, refresh().finally(() => inFlightStaticFetches.delete(key.url)));
    }
    return (await inFlightStaticFetches.get(key.url)).clone();
}
const MEDIAPIPE_LOCAL_ASSET_PATHS = new Set([
    '/fonts/FourCutIntroEN.ttf',
    '/fonts/FourCutIntroKR.ttf',
    '/FuckAndLove3/album-cover.png',
    '/FuckAndLove3/album.png',
    '/FuckAndLove3/song2_v2.wav',
    '/FuckAndLove3/song_v2.wav',
    '/mediapipe/models/face_landmarker.task',
    '/mediapipe/models/hand_landmarker.task',
    '/mediapipe/models/gesture_recognizer.task',
    '/mediapipe/models/pose_landmarker_lite.task',
    '/mediapipe/models/selfie_segmenter_landscape.tflite',
    '/mediapipe/tasks-vision/wasm/vision_wasm_internal.js',
    '/mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm',
    '/mediapipe/tasks-vision/wasm/vision_wasm_nosimd_internal.js',
    '/mediapipe/tasks-vision/wasm/vision_wasm_nosimd_internal.wasm',
]);
const CONTENT_PREVIEW_VIDEO_PATH_PREFIX = '/content-preview-videos/';
const FOUR_CUT_VIDEO_PATHS = new Set([
    '/4Cut/1.mp4',
    '/4Cut/1.webm',
    '/4Cut/1-mobile.webm',
    '/4Cut/2.mp4',
    '/4Cut/2.webm',
    '/4Cut/2-mobile.webm',
    '/4Cut/3.mp4',
    '/4Cut/3.webm',
    '/4Cut/3-mobile.webm',
    '/4Cut/4.mp4',
    '/4Cut/4.webm',
    '/4Cut/4-mobile.webm',
    '/4Cut/ad.mp4',
]);
const inFlightFullCacheFetches = new Map();
const inFlightStaticFetches = new Map();
// Recovered AR resources are immutable; editable JSON stays on the network.
const INVITATION_VERSIONED_ASSET = /^\/VirtualInvitationDemo\/_assets\/[a-f0-9]{20}\/(?:[^/]+\/)*[^/]+\.(?:fbx|glb|png|jpe?g|webp|tiff?|bmp|gif|svg|js|wasm|mp4)$/i;
const INVITATION_CACHE_NAME = 'unknown-reality-invitation-v1';
const INVITATION_CACHE_LIMIT = 128;
let invitationPruning = Promise.resolve();

function trimInvitationCache(cache) {
    // Serialize pruning as several textures can finish together. Cache insertion
    // order retires older revisions without deleting files from the local project.
    invitationPruning = invitationPruning.catch(() => {}).then(async () => {
        const keys = await cache.keys();
        for (const key of keys.slice(0, Math.max(0, keys.length - INVITATION_CACHE_LIMIT))) await cache.delete(key);
    });
    return invitationPruning;
}

function isContentPreviewVideoPath(pathname) {
    return pathname.startsWith(CONTENT_PREVIEW_VIDEO_PATH_PREFIX) && pathname.endsWith('.mp4');
}

function isCacheableVideoPath(pathname) {
    return isContentPreviewVideoPath(pathname) || FOUR_CUT_VIDEO_PATHS.has(pathname) ||
        (INVITATION_VERSIONED_ASSET.test(pathname) && pathname.endsWith('.mp4'));
}

function isStaticCachePath(pathname) {
    return MEDIAPIPE_LOCAL_ASSET_PATHS.has(pathname) || isCacheableVideoPath(pathname) || INVITATION_VERSIONED_ASSET.test(pathname);
}

function isCacheableStaticResponse(response, pathname) {
    if (!response || response.status !== 200) return false;
    if (/(?:^|,)\s*(?:no-store|private)(?:\s|,|=|$)/i.test(response.headers.get('cache-control') || '')) return false;
    const contentType = response.headers.get('content-type') || '';
    if (/text\/html|application\/json/i.test(contentType)) return false;
    if (isCacheableVideoPath(pathname)) {
        return !contentType || !/^text\//i.test(contentType);
    }
    return true;
}

function parseRangeHeader(rangeHeader, size) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
    if (!match) return null;

    const [, rawStart, rawEnd] = match;
    let start = rawStart === '' ? NaN : Number(rawStart);
    let end = rawEnd === '' ? NaN : Number(rawEnd);

    if (Number.isNaN(start) && Number.isNaN(end)) return null;
    if (Number.isNaN(start)) {
        const suffixLength = end;
        if (!Number.isFinite(suffixLength) || suffixLength <= 0) return null;
        start = Math.max(0, size - suffixLength);
        end = size - 1;
    } else {
        if (!Number.isFinite(start) || start < 0) return null;
        if (Number.isNaN(end)) end = size - 1;
    }

    if (!Number.isFinite(end) || end < start || start >= size) return null;
    return {
        start,
        end: Math.min(end, size - 1)
    };
}

function decodedHeaders(response) {
    const headers = new Headers(response.headers);
    // Fetch has already decompressed the body. Synthetic/cached responses must
    // not describe those decoded bytes with the wire encoding or compressed size.
    if (headers.has('content-encoding')) {
        headers.delete('Content-Encoding');
        headers.delete('Content-Length');
        // Stored bodies are decoded, so their representation no longer varies by
        // Accept-Encoding. Preserve other Vary dimensions (for example Origin).
        const vary = (headers.get('Vary') || '').split(',').map(value => value.trim()).filter(value => value && value.toLowerCase() !== 'accept-encoding').join(', ');
        if (vary) headers.set('Vary', vary);
        else headers.delete('Vary');
    }
    return headers;
}

function withCacheStatus(response, cacheStatus, pathname) {
    const headers = decodedHeaders(response);
    if (pathname.endsWith('.wasm')) {
        // WebAssembly.instantiateStreaming requires this exact MIME type. Normalize it
        // here so a bad static-host header is not persisted across refreshes by Cache API.
        headers.set('Content-Type', 'application/wasm');
    }
    headers.set('X-Unknown-Reality-Static-Cache', cacheStatus);
    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
    });
}

async function createRangeResponse(response, rangeHeader, cacheStatus) {
    // Blob slicing avoids allocating and copying the entire video into JS heap
    // for every tiny Safari probe, seek, and loop request.
    const blob = await response.blob();
    const range = parseRangeHeader(rangeHeader, blob.size);
    if (!range) {
        return new Response(null, {
            status: 416,
            headers: {
                'Content-Range': `bytes */${blob.size}`,
                'Accept-Ranges': 'bytes',
                'Cache-Control': 'no-store',
            },
        });
    }

    const {
        start,
        end
    } = range;
    const body = blob.slice(start, end + 1);
    const headers = decodedHeaders(response);
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Content-Length', String(body.size));
    headers.set('Content-Range', `bytes ${start}-${end}/${blob.size}`);
    if (cacheStatus) headers.set('X-Unknown-Reality-Static-Cache', cacheStatus);
    return new Response(body, {
        status: 206,
        statusText: 'Partial Content',
        headers,
    });
}

async function putCacheableStaticResponse(cache, cacheKey, response, pathname) {
    if (!isCacheableStaticResponse(response, pathname)) return false;
    try {
        const copy = response.clone();
        await cache.put(cacheKey, new Response(copy.body, {
            status: copy.status,
            statusText: copy.statusText,
            headers: decodedHeaders(copy)
        }));
        if (INVITATION_VERSIONED_ASSET.test(pathname)) await trimInvitationCache(cache);
        return true;
    } catch {
        return false;
    }
}

function warmFullStaticCache(cache, cacheKey, pathname) {
    const inFlightKey = cacheKey.url;
    if (inFlightFullCacheFetches.has(inFlightKey)) return inFlightFullCacheFetches.get(inFlightKey);

    const fetchPromise = networkFetch(cacheKey)
        .then(async (response) => {
            await putCacheableStaticResponse(cache, cacheKey, response, pathname);
        })
        .catch(() => {
            // The foreground video request has already been sent; retry on the next natural request.
        })
        .finally(() => {
            inFlightFullCacheFetches.delete(inFlightKey);
        });

    inFlightFullCacheFetches.set(inFlightKey, fetchPromise);
    return fetchPromise;
}

self.addEventListener('install', (event) => {
    event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
        .keys()
        .then((cacheNames) =>
            Promise.all(
                cacheNames
                .filter(
                    (cacheName) =>
                    (cacheName.startsWith('unknown-reality-mediapipe-') ||
                        cacheName.startsWith('unknown-reality-static-') ||
                        cacheName.startsWith('unknown-reality-invitation-')) &&
                    cacheName !== STATIC_CACHE_NAME && cacheName !== INVITATION_CACHE_NAME
                )
                .map((cacheName) => caches.delete(cacheName))
            )
        )
        .then(() => caches.open(INVITATION_CACHE_NAME).then(trimInvitationCache))
        .then(() => self.clients.claim())
    );
});

// Resources fetched before the worker controlled this first page are also saved.
// force-cache reuses the browser's HTTP response, rather than forcing a download.
self.addEventListener('message', (event) => {
    if (event.data ?.type !== 'CACHE_REPLAY_RESOURCES' || !Array.isArray(event.data.urls)) return;
    event.waitUntil((async () => {
        let cache;
        try {
            cache = await caches.open(REPLAY_CACHE_NAME);
        } catch {
            return;
        }
        for (const raw of event.data.urls.slice(0, 128)) {
            const url = new URL(raw, self.location.origin);
            const page = isReplayPage(url);
            if (url.origin !== self.location.origin || (!isReplayResource(url.pathname) && !page)) continue;
            const key = new Request(url.href);
            if (inFlightFullCacheFetches.has(key.url)) await inFlightFullCacheFetches.get(key.url);
            if (await cache.match(key)) continue;
            try {
                const response = await networkFetch(key, {
                    cache: url.pathname.endsWith('.json') ? 'no-cache' : 'force-cache'
                });
                if (page || url.pathname.endsWith('.json')) {
                    const expectedType = page ? /text\/html/i : /application\/json/i;
                    if (response.status === 200 && expectedType.test(response.headers.get('content-type') || '') &&
                        !/no-store|private/i.test(response.headers.get('cache-control') || '')) {
                        await cache.put(key, new Response(response.body, {
                            status: 200,
                            headers: decodedHeaders(response)
                        }));
                    }
                } else await putCacheableStaticResponse(cache, key, response, url.pathname);
            } catch { /* Retry naturally. */ }
        }
    })());
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    if (event.request.method === 'GET' && url.origin === self.location.origin &&
        (isReplayResource(url.pathname) || isReplayNavigation(event.request, url))) {
        const response = replayFetch(event, url);
        event.waitUntil(response.catch(() => undefined));
        event.respondWith(response.catch(() => networkFetch(event.request)));
        return;
    }
    if (url.origin !== self.location.origin || !isStaticCachePath(url.pathname)) return;
    if (event.request.method !== 'GET') return;

    const cacheName = INVITATION_VERSIONED_ASSET.test(url.pathname) ? INVITATION_CACHE_NAME : STATIC_CACHE_NAME;
    const responsePromise = caches.open(cacheName).then(async (cache) => {
        const cacheKey = new Request(`${url.pathname}${url.search}`, {
            method: 'GET'
        });
        const rangeHeader = event.request.headers.get('range');
        const cached = await cache.match(cacheKey);
        if (cached) {
            if (!isCacheableStaticResponse(cached, url.pathname)) {
                await cache.delete(cacheKey);
            } else {
                return rangeHeader ?
                    createRangeResponse(cached, rangeHeader, 'HIT') :
                    withCacheStatus(cached, 'HIT', url.pathname);
            }
        }

        // Model selection probes the HTTP cache before choosing its online source.
        // Never turn that cache-only probe into a same-origin network download.
        if (event.request.cache === 'only-if-cached') {
            return new Response(null, {
                status: 504,
                statusText: 'Cache miss'
            });
        }

        if (rangeHeader && isCacheableVideoPath(url.pathname)) {
            const networkResponse = await networkFetch(event.request);
            // Servers may ignore Range and return the whole file. Reuse that body;
            // never download it again, or warm failed/unsatisfiable responses.
            if (networkResponse.status === 200) {
                event.waitUntil(putCacheableStaticResponse(cache, cacheKey, networkResponse, url.pathname));
            } else if (networkResponse.status === 206 && !/no-store|private/i.test(networkResponse.headers.get('cache-control') || '')) {
                event.waitUntil(warmFullStaticCache(cache, cacheKey, url.pathname));
            }
            return withCacheStatus(networkResponse, 'MISS', url.pathname);
        }

        if (!inFlightStaticFetches.has(cacheKey.url)) {
            const pending = networkFetch(cacheKey).then(async response => {
                await putCacheableStaticResponse(cache, cacheKey, response, url.pathname);
                return response;
            }).finally(() => inFlightStaticFetches.delete(cacheKey.url));
            inFlightStaticFetches.set(cacheKey.url, pending);
        }
        const response = (await inFlightStaticFetches.get(cacheKey.url)).clone();
        if (rangeHeader && isCacheableStaticResponse(response, url.pathname)) {
            return createRangeResponse(response, rangeHeader, 'MISS');
        }
        return withCacheStatus(response, 'MISS', url.pathname);
    });

    event.waitUntil(responsePromise.catch(() => undefined));
    event.respondWith(responsePromise.catch(() => networkFetch(event.request)));
});
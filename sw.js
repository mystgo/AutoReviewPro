// 설치 조건을 맞추기 위한 최소 서비스 워커입니다. 캐시하지 않고 네트워크로 그대로 보냅니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

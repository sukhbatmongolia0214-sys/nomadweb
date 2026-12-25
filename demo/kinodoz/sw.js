// Зөвхөн шинэ киноны мэдэгдэл. Хуудас кэшлэхгүй.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => { let d = {}; try { d = e.data.json(); } catch { d = {}; } e.waitUntil(self.registration.showNotification(d.title || "Шинэ кино нэмэгдлээ", { body: d.body || "", icon: "/icon-192.png", image: d.image, tag: d.tag || "new", renotify: true, data: { url: d.url || "/" } })); });
self.addEventListener("notificationclick", (e) => { e.notification.close(); e.waitUntil(self.clients.openWindow(new URL(e.notification.data?.url || "/", self.location.origin).href)); });

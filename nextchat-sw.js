/* NextChat service worker (v11.8.8) — background push, bare wake-up pings only.
   The push carries NO message content (zero-retention): on push, show a
   generic note and let the app poll the relay when it opens. */
self.addEventListener("push", function (event) {
  event.waitUntil(self.registration.showNotification("NextChat", {
    body: "New message — open NextChat to read it.",
    tag: "nextchat-message",
    renotify: true
  }));
});
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ("focus" in list[i]) return list[i].focus(); }
    if (self.clients.openWindow) return self.clients.openWindow("./");
  }));
});

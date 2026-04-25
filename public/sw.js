self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  // Buka aplikasi saat notifikasi diklik
  event.waitUntil(
    clients.openWindow('/')
  );
});
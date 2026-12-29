// Zeigt die Mitteilung auf älteren iPhones. Ab iOS 18.4 zeigt sie das iPhone ohne dieses Skript.
self.addEventListener("push",e=>{const n=(e.data&&e.data.json().notification)||{};e.waitUntil(self.registration.showNotification(n.title||"Büro",{body:n.body||"Etwas wartet auf dich.",data:n.navigate}))});
self.addEventListener("notificationclick",e=>{e.notification.close();if(e.notification.data)e.waitUntil(clients.openWindow(e.notification.data))});

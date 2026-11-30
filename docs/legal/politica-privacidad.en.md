# Privacy policy

*Last updated: 2026-11-20 · Applies to Diapo for Android and iOS, all versions.*

Diapo is a film camera: you pick a film, see it live in the viewfinder and shoot. It is free, works offline, and everything it does happens on your device. This policy explains, briefly, what data is processed, what is not, and what rights you have.

## Who is responsible

Data controller: Daniel Mont Ferrandiz. Contact: diapo@mainshai.com.

In practice the controller never receives any data about you through the app: the app does not talk to anyone, except to ask the store for its rating window (see "Store ratings"), and that request carries no data about you. The controller only receives what you choose to send by email (see "If you write to us"). If you email us, Cloudflare forwards your message to Gmail and we keep a copy in Proton. Resend sends our reply with open and click tracking turned off and keeps a copy and its delivery log. We name the controller so you know whom to write to.

## What data is processed and what is not

All the processing the app does happens on your device, and it is your choice.

| Data | What for | Where it stays |
| --- | --- | --- |
| Camera image | Show the viewfinder with the film applied and take the photo | In memory while you use the camera. The photos you take are saved to your gallery (Android: the `Pictures/Diapo` folder; iOS: an album of its own) at full resolution and with no watermark. |
| Untouched original (optional) | If you turn on "Also save the original", keep the photo as the camera took it as well | In your gallery, in the `Pictures/Diapo/Originales` folder (on iPhone, in the "Diapo Originales" album in Photos; if iOS does not let the app create the album, the photo is still kept in your library). Off by default. |
| Photo metadata (EXIF) | Keep the date and the camera details (model, exposure, aperture, ISO) in the photo, like any phone photo | Inside the photo file, in your gallery. The location is written only if you turn on "Save location" (next row). Otherwise the app does not write it and, if the source photo carries GPS coordinates (for example, a photo you import), they are removed. |
| Location (optional) | If you turn on "Save location", record in each photo where you took it, like the phone's own camera does | The app asks the phone's location system for the position (GPS, or nearby Wi-Fi and cell towers) only while the viewfinder is open on screen, never in the background, and writes it into the photo's metadata (and its original's, if you save it), in your gallery. How the system works that position out depends on your phone's location settings, not on the app. If the phone gives no recent position, the photo is saved without a location. In an undeveloped roll, the coordinates are kept encrypted with the photo until it is developed. If you import photos with the option on, the coordinates the photo already had are kept; the app does not add your position to them. Off by default. Keep in mind that anyone who receives a photo with a location can see where it was taken. |
| Record of your photos | Show your gallery inside the app: which photos you took, with which film, on which date and in which roll | In a database in the app's private storage. It keeps a reference to each photo, not a copy. |
| Undeveloped roll photos | Keep them until the roll is developed, in disposable mode too | Encrypted (AES-256) in the app's private storage, which no other app can read, with the key protected by the system's secure keystore. When the roll is developed they move to your gallery and are deleted from the encrypted storage. They never reach the gallery earlier. |
| Photos you import | Apply a film to them, if you choose "Develop photos from your phone" | You pick them in the system photo picker, and the app receives only those. They are copied briefly to its cache to be processed, and the copy is deleted afterwards. The result is saved to your gallery as a new photo; the original is left untouched. |
| Settings | Remember your preferences (grid, level, sounds, date style, language, theme, default film) and the fine tuning of each film | In the app's private storage. If you use "Export settings", a copy is also saved to a file, wherever you choose with the system picker; the copy holds no photos and no locations. Importing a copy never switches on location saving or the saving of originals. |
| Phone tilt | Draw the horizon level in the viewfinder, if you turn it on | Read from the accelerometer while the viewfinder is open and never stored. Off by default. |

What the app **does not do**:

- It has no accounts or sign-up, and asks for no personal data.
- It does not connect to the internet. Published versions do not declare Android's network permission (`INTERNET`), so they cannot connect to the internet. The app is open source (https://github.com/dferrandizmont/diapo), so anyone can check this in its Android manifest. iOS has no network permission an app can leave undeclared, so that system guarantee does not exist there; but the iOS version contains no code that connects to the internet either (the rating window is shown and handled by iOS), and anyone can check it in the same open code. There are no analytics, crash reports, trackers or advertising in the app; what happens with our email replies is explained in "If you write to us".
- It does not use the microphone. It uses your location only if you turn on "Save location", and never in the background.
- It does not browse your gallery: it only sees the photos it saved itself and the ones you pick when importing.
- It shares data with no one. If you tap Share, the photo is handed to the app you choose through the system share menu; from then on that app's policy applies. If you rate the app, the store receives your rating directly, not us.

## Permissions and what they are for

- **Camera:** only to show the viewfinder and take photos. Without it the camera cannot work.
- **Location (optional):** requested only when you turn on "Save location". You can grant the approximate location instead of the precise one; the photos then carry an approximate position. The app never uses it in the background. If you withdraw the permission, it stops saving the location.
- **Gallery:** to save the photos. On Android 10 or later no permission is needed: they are saved through the system media store, and the app can only see and delete the photos it saved itself. On Android 8 and 9 the classic storage permission is requested, to write the photos and read its own back. That permission technically grants access to the whole shared storage, but the app only writes and reads its own folder. On iPhone, iOS asks you for access to Photos the first time you save a photo. You can give full or limited access. Full access would technically allow reading the whole library, but either way the app only opens the photos it saved itself, to show, share or delete them, and with that access it reads no others. If you refuse, the app cannot save photos.
- **Importing photos:** needs no permission. It uses the system photo picker, which hands the app only the photos you pick.
- **Notifications:** to tell you that your roll is ready to develop. They are local notifications, scheduled by the app on your device; there is no external notification service. If you refuse them you get no reminder, but you can still develop the roll from the app when it is ready.
- **Run at startup (Android):** to schedule the roll reminder again if you restart the phone. It does nothing else.

## Store ratings

Now and then, after you develop your first roll or share a contact sheet, Diapo may ask the store (Google Play or, on iPhone, the App Store) to show you its window for rating the app. The store decides whether to show it, and the app asks no more than three times. You can also open Diapo's store page from Settings › About › "Rate Diapo". For this, on Android the app includes the Google Play ratings library (Play Core) and the Google Play services libraries it relies on; on iPhone it uses the system feature.

Diapo only tells the store which app it is: it does not pass on your photos or any other data about you, and it does not know whether you rated it or what you wrote. On Android the window is shown by the store app, and on iPhone by iOS itself; they are the ones that connect to the internet, not Diapo. You write your rating and review in that window and Google or Apple receives them, with your store account and under their own terms. You can delete them from your store account.

To decide when to ask, the app keeps in its private storage the day you first opened it, on how many different days you have opened it, how many times it has asked for a rating, and when and with which version it last did. These counters never leave the phone: they are not in the settings file you export or in system backups, from which Diapo excludes its private data (see "Backups"), and they are deleted when you uninstall the app or clear its data.

## Deleting photos

If you delete a photo from the app's gallery, it is also deleted from the system gallery, together with its original if you saved one; if the original cannot be deleted, the app tells you it is still in the `Originales` folder (on iPhone, in the "Diapo Originales" album). Android may ask you to confirm; on iPhone, iOS always does, and the photo moves to Photos' recently deleted items, where iOS keeps it for up to 30 days before removing it for good. Photos the app did not save cannot be deleted from it.

## Retention and deletion

Your photos are in your gallery and you manage them. The settings, the record of your photos and the undeveloped roll photos live in the app's private storage. If you uninstall the app or clear its data, all of that is lost, and **undeveloped roll photos are lost with no way to recover them**. Photos already developed or already saved to the gallery are not touched.

If a photo cannot finish saving (for example, because the app was closed halfway), it stays in the app's private cache and is retried the next time you open it. After three attempts it is no longer retried and the file stays there until you clear the app's cache or data. While a roll photo is being captured and developed, a temporary unencrypted copy exists in that cache, and it is deleted when done.

## Backups

The photos in your gallery follow whatever backups you have set up on the device (Google Photos, iCloud or others); that is your choice, not the app's. The app's private data (settings, the record of your photos, the rating counters, and undeveloped roll photos with their key) is excluded from cloud backups and from transfers to a new phone: the key exists only on this device, so on a new phone the app starts from scratch.

## If you write to us

If you write to diapo@mainshai.com, we use your email address, your name if you include it and what you tell us to answer you and deal with your question. If you exercise a data protection right, we process your request to meet our obligations under the GDPR (Art. 6(1)(c)). If we need to keep a conversation for a legal claim, we do so for as long as necessary for our legitimate interest in establishing, exercising or defending that claim (Art. 6(1)(f)). There is no need to send us photos or other personal data: to report a bug, it is enough to tell us what you did, what happened and which phone you have.

These providers take part along the way:

- **Cloudflare** (Cloudflare, Inc., United States) receives the message at our domain and forwards it at once to our Gmail mailbox. It does not keep the message, but it does keep a technical log of the forwarding (sender, recipient, subject, date and result). It keeps that log for the period set by its service. We have not been able to confirm that period or the options for deleting the log; if you ask us for erasure, we will also pass the request on to Cloudflare and tell you the result.
- **Google** (Gmail; Google Ireland Limited) is the mailbox where we read your message, answer you and keep the conversation.
- **Proton** (Proton AG, Switzerland) keeps a copy of the messages we receive, as a backup. We do not reply from there.
- **Resend** (Plus Five Five, Inc., United States) sends our replies, so it processes their content. It sends them from its servers in Ireland, but stores the data in the United States: a copy of each reply (which may include your message, if it is quoted below) and a sending log (recipient, subject, date and whether it was delivered). Resend says it keeps each reply and its sending log for 30 days after sending, and it keeps backups for seven days. We have turned off open and click tracking: our replies carry no tracking image and their links are not changed. Resend uses its own sub-processors (for example, Amazon Web Services for sending), in the United States, listed at https://resend.com/legal/subprocessors.

**Brevo, until 20 November 2026.** Until that date, this policy said that replies were sent through Brevo (Sendinblue SAS, trading as Brevo, France), which adds to emails an invisible image (a pixel) that records whether they are opened and replaces the links with links of its own that record whether they are followed. Before the switch to Resend, the owner used Brevo only to send test emails from diapo@mainshai.com, and no reply to anyone who wrote to us. Brevo keeps the log of those tests and deletes it automatically twelve months after each email is sent (deletion can take up to another day). We will ask Brevo to delete that history sooner and we will close the account.

Cloudflare and Google may process this data in the United States. Cloudflare, Inc. and Google LLC are certified under the EU-US Data Privacy Framework (the European Commission's adequacy decision of 10 July 2023), and Cloudflare's data processing agreement also includes standard contractual clauses. Proton is in Switzerland, which has an adequacy decision from the European Commission. Resend processes the replies as a processor, under the data processing agreement (Art. 28 GDPR) that applies to all its accounts (https://resend.com/legal/dpa), and stores them with their log in the United States, even though the emails are sent from Ireland; that transfer relies on Resend's participation in the EU-US Data Privacy Framework and on the European Commission's standard contractual clauses (module 2) included in that agreement; you can also ask us for information at the contact email. Brevo, the intended sending service until 20 November 2026, is a French company and, according to its documentation, hosts the data in the European Union.

We keep the conversation in Gmail and the copy in Proton for at most one year after the last message of the conversation, unless we need to keep them longer to deal with a complaint. We clean up every three months, and each time we delete whatever would reach one year before the next clean-up. Resend says it keeps each reply and its sending log for 30 days after sending, and it keeps backups for seven days. Where the right to erasure applies, we delete the messages from Gmail and Proton and ask Resend to delete any replies and sending logs it still holds (this can only be done by asking its support team). If we need to keep any data, we will explain what we keep and why.

## Legal basis

The app's processing happens on your device, by your own decision, when you use it. Within the meaning of Regulation (EU) 2016/679, the General Data Protection Regulation (GDPR), and of the Spanish Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (Organic Law on Personal Data Protection and Digital Rights, LOPDGDD), the controller does not collect, store or access any personal data of yours through the app. If you write to us, we process your address and your message to answer you, on the basis of your request and of our legitimate interest in dealing with it (Article 6(1)(f) GDPR). If you exercise a data protection right, we process your request to meet our obligations under the GDPR (Article 6(1)(c)); if we need to keep a conversation for a legal claim, we do so for as long as necessary for our legitimate interest in establishing, exercising or defending that claim (Article 6(1)(f)).

## Your rights

You have the right to access your data, rectify it, erase it, restrict or object to its processing, and to data portability. The controller does not hold the data the app processes, so it cannot act on such requests for that data: everything is on your device and you control it directly (delete photos from the gallery, clear the app's data, uninstall, turn off "Save location" or withdraw the permission; a location already written into a photo stays there until you delete the photo). For the emails you have sent us, you can exercise these rights by writing to diapo@mainshai.com, and we will answer within one month. Rights over a published review are exercised with the store (Google or Apple).

If you believe your rights are not being respected, you can lodge a complaint with the Agencia Española de Protección de Datos (Spanish Data Protection Agency, AEPD), www.aepd.es, or with the supervisory authority of your country.

## Children

The app is not directed at children, but we know that many families photograph their kids. So we say it plainly: the photos you take never leave your device; the app does not analyse them or send them anywhere. Once in your gallery, they depend on the permissions you give other apps and on your backups. The app collects data from no one, children included. If you turn on "Save location", remember that the photo carries the place where it was taken when you share it.

## Changes

If the app changes in a way that affects this policy (for example, if it ever sent crash reports or included advertising), we will update it before releasing that version and say so in the release notes. The current version is always available in the app and at diapo.mainshai.com.

## Contact

Daniel Mont Ferrandiz · diapo@mainshai.com

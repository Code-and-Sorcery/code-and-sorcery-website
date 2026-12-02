import type { LegalDocument, LegalIndexGroup } from "./types";

const primzPrivacy: LegalDocument = {
  eyebrow: "Primz",
  title: "Privacy Policy",
  updated: "June 1, 2026",
  lead: "How the Primz mobile app handles information, and why most of it never leaves your device.",
  sections: [
    {
      id: "introduction",
      heading: "Introduction",
      blocks: [
        {
          p: "This Privacy Policy describes how the mobile application **Primz** (“the App”) handles information when you use it. Primz is developed by **Code and Sorcery** (“we,” “us,” or “our”).",
        },
        {
          p: "Primz is a private journal on your phone for children you care about: first times, everyday moments, photos, short notes, and related content. The App is designed to keep your primary data on your device, not on our servers.",
        },
      ],
    },
    {
      id: "local-first",
      heading: "Local-first by design",
      blocks: [
        {
          p: "Primz stores your content **on your device**, within the App’s private storage. This may include, depending on how you use the App:",
        },
        {
          ul: [
            "**Profiles**: such as a name, optional birth date, and profile photo;",
            "**Firsts**: milestone entries, dates, notes, and linked media;",
            "**Memories**: moments you choose to keep, with titles, categories, dates, and media;",
            "**Gems**: short highlights with a title, optional description, date, and media;",
            "**App settings**: such as language, theme, accessibility options, notification preferences, and app-lock settings.",
          ],
        },
        {
          p: "We do not operate a user account system in the App for syncing your personal content to our servers, and the App is not designed to upload your full dataset to Code and Sorcery for storage or processing.",
        },
        {
          p: "Because your primary data remains on the device, you control it through the App and your device settings, for example, by editing or deleting entries, exporting media, using cleanup options, or uninstalling the App.",
        },
      ],
    },
    {
      id: "permissions",
      heading: "Permissions",
      blocks: [
        {
          p: "The App may request access to the following, depending on how you use it:",
        },
        {
          ul: [
            "**Photos and media library**: to pick images and videos (for example, profile photos or media linked to entries). You can decline access; some features will then be unavailable.",
            "**Camera**: to take photos or record video directly in the App. You can decline access; camera features will then be unavailable.",
            "**Microphone**: to record audio when you capture video or add audio media. You can decline access; related features will then be unavailable.",
            "**Notifications**: to show local reminders you enable in the App (for example, monthly milestone reminders). You can decline or disable them in the App or system settings.",
            "**Biometric authentication** (where supported): only to unlock the App on your device, using the platform’s secure APIs. We do not receive your biometric data.",
          ],
        },
        {
          p: "Where the App offers to **copy** media into its own folder, that copy is stored locally to keep it available offline; your originals in the gallery remain under your control.",
        },
      ],
    },
    {
      id: "notifications",
      heading: "Notifications",
      blocks: [
        {
          p: "If you enable notifications, Primz schedules **local reminders on your device**: for example, monthly milestone reminders based on a profile’s birth date. These notifications are generated and delivered on your device; we do not send push notifications from our servers and we do not receive the content of your journal through notification features.",
        },
      ],
    },
    {
      id: "no-advertising",
      heading: "No advertising or tracking",
      blocks: [
        {
          p: "Primz does **not** include third-party advertising, sell your personal data, or use cross-app tracking for marketing purposes. Routine use of the App does not require creating an account with Code and Sorcery or sending your timeline or media to us.",
        },
      ],
    },
    {
      id: "data-you-send",
      heading: "Data you might send to us",
      blocks: [
        {
          p: "The App is built so that everyday use does **not** require sending your content to us. If you contact us (for example, by email) with a question, feedback, or support request, we will process the information you choose to include in that message, such as your email address and the content of your request, to respond and improve our services as appropriate.",
        },
      ],
    },
    {
      id: "app-stores",
      heading: "App stores and system services",
      blocks: [
        {
          p: "When you download or update the App from the Apple App Store or Google Play, those companies process certain information in line with their own policies (for example, device and download metadata). Your use of the App is also subject to the platform terms that apply to your device.",
        },
      ],
    },
    {
      id: "children",
      heading: "Children and families",
      blocks: [
        {
          p: "Primz is intended to help families document milestones. If you add information that relates to a child, you should only do so as a parent or legal guardian, or with appropriate consent, and in line with the laws that apply to you. We do not knowingly solicit personal information from children for profiling or marketing through the App.",
        },
      ],
    },
    {
      id: "retention",
      heading: "Export, retention, and deletion",
      blocks: [
        {
          p: "Data stored in the App remains on your device until you remove it (for example, by editing or deleting entries or profiles, using cleanup or reset features, or uninstalling the App).",
        },
        {
          p: "The App may offer export options, for example, exporting copied media as a file you can save or share through your device. Export is initiated by you; once shared outside the App, that copy is under your control.",
        },
        {
          p: "Uninstalling may delete local App data according to your platform’s rules. Use export or backup options before removal if you need to keep a copy.",
        },
      ],
    },
    {
      id: "security",
      heading: "Security",
      blocks: [
        {
          p: "We design the App to keep your data in its private app sandbox on the device. Sensitive preferences (such as app-lock settings) may be stored using the platform’s secure storage APIs.",
        },
        {
          p: "No method of storage or transmission is 100% secure. You should protect your device with a passcode, biometrics, and system updates, and avoid sharing an unlocked device with untrusted people.",
        },
      ],
    },
    {
      id: "international",
      heading: "International users",
      blocks: [
        {
          p: "The App is distributed through global app marketplaces. If you contact us from another country, your message will be processed according to this policy and applicable law. Local privacy laws may give you additional rights.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      blocks: [
        {
          p: "We may update this Privacy Policy from time to time. The “Last updated” date at the top will change when we do. We encourage you to review this page periodically. Continued use of the App after changes means you accept the updated policy, to the extent permitted by law.",
        },
      ],
    },
    {
      id: "terms",
      heading: "Terms of use",
      blocks: [
        {
          p: "Your use of the App is also governed by our [Terms of Use](/primz/terms). If this Privacy Policy and the Terms of Use conflict on personal data matters, this Privacy Policy prevails for those matters.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          p: "For questions about this Privacy Policy or Primz, you can contact Code and Sorcery at [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
        },
      ],
    },
  ],
};

const primzTerms: LegalDocument = {
  eyebrow: "Primz",
  title: "Terms of Use",
  updated: "June 1, 2026",
  lead: "The licence, the responsibilities, and the legal terms that come with using Primz.",
  sections: [
    {
      id: "acceptance",
      heading: "Introduction and acceptance",
      blocks: [
        {
          p: "These Terms of Use (“Terms”) govern your access to and use of the mobile application **Primz** (“the App”), published by **Code and Sorcery** (“we,” “us,” or “our”).",
        },
        {
          p: "By downloading, installing, or using the App, you agree to be bound by these Terms. If you do not accept them, you must not use the App.",
        },
      ],
    },
    {
      id: "service",
      heading: "Description of the service",
      blocks: [
        {
          p: "Primz is a mobile app for documenting and organizing meaningful moments, first times, memories, photos, notes, and related content, about children or people you follow.",
        },
        {
          p: "The App is designed with a **local-first** approach: your content is primarily stored **on your device** in the App’s private storage. Primz is not designed to sync your full dataset to Code and Sorcery servers or to provide an online account for cloud backup.",
        },
        { p: "Features may include, without limitation:" },
        {
          ul: [
            "creating and managing profiles;",
            "recording firsts, memories, and gems on a timeline;",
            "attaching media (photos, videos, audio);",
            "export and data management options;",
            "app lock using device biometrics or passcode;",
            "local notifications, depending on your settings.",
          ],
        },
      ],
    },
    {
      id: "eligibility",
      heading: "Eligibility and permissions",
      blocks: [
        {
          p: "The App is intended for **adults** who can enter into a binding agreement under applicable law. If you use Primz on behalf of a minor or to document information about a child, you represent that you are a parent, legal guardian, or otherwise authorized to do so.",
        },
        {
          p: "Primz is available on **iOS** and **Android**. You are responsible for using a compatible device and keeping your operating system reasonably up to date.",
        },
        {
          p: "Some features require system permissions (photos, camera, microphone, notifications, biometric authentication, and others). You may deny these permissions; related features may then be unavailable or limited.",
        },
      ],
    },
    {
      id: "license",
      heading: "License to use",
      blocks: [
        {
          p: "Subject to these Terms and the rules of the relevant app store, we grant you a **personal, non-exclusive, non-transferable, revocable, limited** license to use the App for **private, non-commercial** purposes.",
        },
        { p: "You may not, without our prior written permission:" },
        {
          ul: [
            "copy, modify, adapt, translate, reverse engineer, decompile, or attempt to extract the App’s source code, except where the law allows;",
            "sell, rent, sublicense, or distribute the App;",
            "use the App for unlawful, fraudulent, or infringing purposes;",
            "circumvent security or access controls in the App;",
            "use the App to build a competing product or service in an unfair manner.",
          ],
        },
      ],
    },
    {
      id: "your-content",
      heading: "Your content and responsibility",
      blocks: [
        {
          p: "You retain all rights to content you enter, import, or create in the App (text, dates, media, profiles, and similar items) (“Your Content”).",
        },
        {
          p: "You are solely responsible for Your Content and for ensuring that you have the rights needed to record, reproduce, and keep it, including when it relates to third parties or children.",
        },
        {
          p: "You must not use Primz to store or share content that is illegal, defamatory, abusive, hateful, violent, pornographic, or that infringes privacy, image rights, or intellectual property.",
        },
        {
          p: "Because Your Content stays on your device, Code and Sorcery does not routinely review what you store in the App and is not responsible for content you add.",
        },
      ],
    },
    {
      id: "children",
      heading: "Children and families",
      blocks: [
        {
          p: "Primz is designed to help families document milestones. If you record information about a child, you must do so in compliance with applicable law and with any required consent. The App is not intended for unsupervised use by children.",
        },
      ],
    },
    {
      id: "local-storage",
      heading: "Local storage, backup, and data loss",
      blocks: [
        {
          p: "Your content is mainly kept **on your device**. You acknowledge that loss, theft, failure, or replacement of the device, or uninstalling the App, may result in **permanent loss** of your data if you have not exported or backed it up.",
        },
        {
          p: "Export features (for example, exporting media) are provided to help you keep a copy, but they do **not** constitute automatic backup. Code and Sorcery is not liable for data loss caused by lack of backup, device issues, or actions you take (deletion, reset, and similar).",
        },
      ],
    },
    {
      id: "export",
      heading: "Export, sharing, and deletion",
      blocks: [
        {
          p: "The App may let you export or share content through your device’s system features. Once exported or shared, that content is outside the App and under your control.",
        },
        {
          p: "You may delete Your Content, reset certain settings, or uninstall the App at any time. Deletion may be irreversible.",
        },
      ],
    },
    {
      id: "security",
      heading: "App lock, notifications, and security",
      blocks: [
        {
          p: "If you enable app lock (Face ID, Touch ID, fingerprint, or equivalent), it relies on your device’s secure platform APIs. We do not receive your biometric data.",
        },
        {
          p: "The App may send **local notifications** according to your settings. You can enable or disable them in the App and/or device settings.",
        },
        {
          p: "Protecting your content also depends on securing your device (passcode, updates, and not sharing an unlocked device with unauthorized people). No storage method is completely secure.",
        },
      ],
    },
    {
      id: "support",
      heading: "Support and feedback",
      blocks: [
        {
          p: "You may contact us with questions about the App or these Terms (see [Contact](#contact)). If you send a report, support request, or feedback, please avoid including sensitive personal information that is not necessary to resolve your request, unless you choose to do so.",
        },
      ],
    },
    {
      id: "ip",
      heading: "Intellectual property",
      blocks: [
        {
          p: "The App, its name, logo, interface, design, code, documentation, and all related elements (excluding Your Content) are owned by Code and Sorcery or its licensors and are protected by applicable intellectual property laws.",
        },
        {
          p: "Nothing in these Terms grants you ownership of the App or our trademarks.",
        },
      ],
    },
    {
      id: "third-parties",
      heading: "App stores and third-party services",
      blocks: [
        {
          p: "The App is distributed through the Apple App Store and/or Google Play. Your use is also subject to the terms and policies of the relevant store and platform.",
        },
        {
          p: "Some features rely on third-party or system services (operating system, sharing, local storage, and others). We are not responsible for third-party services or their terms.",
        },
      ],
    },
    {
      id: "updates",
      heading: "Updates and changes to the service",
      blocks: [
        {
          p: "We may update, modify, suspend, or discontinue all or part of the App for maintenance, security, compliance, or improvement reasons. Updates may be required to continue using certain features.",
        },
      ],
    },
    {
      id: "warranties",
      heading: "Disclaimer of warranties",
      blocks: [
        {
          p: "To the fullest extent permitted by applicable law, the App is provided **“as is”** and **“as available,”** without express or implied warranties of performance, fitness for a particular purpose, error-free operation, or uninterrupted availability.",
        },
        {
          p: "Mandatory consumer protection rules remain applicable where the law does not allow them to be waived.",
        },
      ],
    },
    {
      id: "liability",
      heading: "Limitation of liability",
      blocks: [
        {
          p: "To the fullest extent permitted by applicable law, Code and Sorcery and its officers, employees, and partners shall not be liable for indirect, incidental, special, or consequential damages, loss of data, loss of profits, or harm arising from Your Content, your use of the App, or use by a third party on your device.",
        },
        {
          p: "Where permitted by law, our total liability for any claim relating to the App or these Terms is limited to the amount you paid for the App in the twelve (12) months before the event giving rise to the claim, or zero if the App is free.",
        },
      ],
    },
    {
      id: "termination",
      heading: "Termination",
      blocks: [
        {
          p: "You may stop using the App at any time by uninstalling it. We may suspend or withdraw access if you breach these Terms or if required by law.",
        },
        {
          p: "Sections that by nature should survive (intellectual property, disclaimers, limitations of liability, governing law, and similar) continue to apply after you stop using the App.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to these Terms",
      blocks: [
        {
          p: "We may update these Terms from time to time. The “Last updated” date at the top will change when we do. Continued use of the App after changes take effect means you accept the updated Terms, to the extent permitted by law.",
        },
      ],
    },
    {
      id: "law",
      heading: "Governing law and disputes",
      blocks: [
        {
          p: "These Terms are governed by **French law**, subject to mandatory consumer rules in your country of residence.",
        },
        {
          p: "If a dispute cannot be resolved amicably, the courts of France shall have jurisdiction, subject to mandatory rules on consumer jurisdiction.",
        },
      ],
    },
    {
      id: "privacy",
      heading: "Privacy policy",
      blocks: [
        {
          p: "How information is handled in connection with the App is described in our [Privacy Policy](/primz/privacy). If these Terms and the Privacy Policy conflict on personal data matters, the Privacy Policy prevails for those matters.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          p: "For questions about these Terms or Primz, contact Code and Sorcery at [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
        },
      ],
    },
  ],
};

const lancePrivacy: LegalDocument = {
  eyebrow: "Lancé",
  title: "Privacy Policy",
  updated: "December 2, 2026",
  lead: "How the Lancé dice app handles information: your game stays on your phone, Play together goes from phone to phone, and only error reports and the problems you report reach us.",
  sections: [
    {
      id: "introduction",
      heading: "Introduction",
      blocks: [
        {
          p: "This Privacy Policy describes how the mobile application **Lancé** (“the App”) handles information when you use it, on iOS and Android. Lancé is published by **Code and Sorcery**, a SASU registered in France (“we,” “us,” or “our”), which is the controller of the personal data described here.",
        },
        {
          p: "Lancé is a 3D dice tray: you throw dice with a tap, a swipe or a shake, compose rolls, keep favorites and a history, and can play together with nearby phones. It works without an account, and everything you do in a game stays on your device. This policy covers the App.",
        },
      ],
    },
    {
      id: "on-device",
      heading: "What stays on your device",
      blocks: [
        {
          p: "The App stores the following **on your device only**, in its private storage:",
        },
        {
          ul: [
            "**Rolls and history**: the dice you threw, their results and when;",
            "**Favorites**: the rolls you saved, with their dice, bonus and options;",
            "**Harmonized mode**: the state of the probability bags that balance results in this mode;",
            "**Sets**: the dice and trays you own, the ones you have equipped, and the sets you unlocked with vouchers;",
            "**Purchase journal**: for each purchase, the item, its store reference, its status and, when the store provides them, its date, amount and refunds, as shown on the Purchases page;",
            "**Settings**: language, appearance, shake to roll, vibration, display preferences and the nickname you use in Play together.",
          ],
        },
        {
          p: "None of this is sent to us, and we cannot see it. On Android, the App excludes its data from Google’s automatic backups. On iOS, it may be included in the backups of your iPhone made with iCloud or a computer, according to your Apple settings.",
        },
      ],
    },
    {
      id: "motion",
      heading: "Motion, Bluetooth and permissions",
      blocks: [
        {
          p: "Shake to roll is off until you turn it on in Settings. When it is on, Lancé reads your phone’s **motion sensors** (accelerometer and gyroscope) so that a shake throws the dice. Motion is processed in real time on the device, to move the dice, and is never recorded or sent anywhere. The Roll button and the swipe work without it.",
        },
        {
          p: "Play together uses **Bluetooth** (see below). iOS asks for Bluetooth access the first time you open Play together; on Android 12 and later, the App asks for the Nearby devices permission, declared so that Bluetooth is never used to work out your location. The App does not ask for access to your location, contacts, photos, camera or microphone. On Android, it declares network access, for the exchanges described below, Google Play’s billing permission, for purchases, Bluetooth, for Play together, and vibration, for haptic feedback, which you can turn off in Settings.",
        },
      ],
    },
    {
      id: "play-together",
      heading: "Play together",
      blocks: [
        {
          p: "**Play together** links phones close to one another into a room, over Bluetooth Low Energy, without the internet and without any server. Your nickname and your rolls go **directly to the phones in your room**; nothing is sent to Code and Sorcery or to anyone else. This happens only while you are in a room, at your request.",
        },
        {
          p: "Other players’ rolls stay in the App’s memory and are cleared when you leave the room: only your own rolls are kept, in your History. A room’s code keeps neighboring tables apart but does **not encrypt** what is exchanged, so a nearby device listening on Bluetooth could pick it up: put nothing private in your nickname. On iOS, a room stays connected while the screen is locked.",
        },
      ],
    },
    {
      id: "no-tracking",
      heading: "No account, no ads, no tracking",
      blocks: [
        {
          p: "Lancé has **no account** and asks for no name, email address or other information about who you are. It contains **no advertising**, no advertising identifier and no analytics or tracking tool: we do not follow how you play, we do not build profiles, and we do not sell or rent any data.",
        },
      ],
    },
    {
      id: "crash-reports",
      heading: "Error reports",
      blocks: [
        {
          p: "When the App hits an unexpected error, crashes or freezes, it sends us a **technical report** so that we can find and fix the bug. A report contains:",
        },
        {
          ul: [
            "the error message and its stack trace (the code that was running) and, for a display error, the names of the screen components involved;",
            "the App’s version and build number, and whether the error closed the App;",
            "the operating system and its version, and the device model on Android or the device type (phone or tablet) on iOS;",
            "for a crash outside the App’s JavaScript code, the thread involved and the memory the App was using; for a crash or a freeze, the screen on display and, for a freeze, how long it lasted;",
            "the time of the error.",
          ],
        },
        {
          p: "A report contains **no game data** (no rolls, favorites or purchases), no identifier of you or of your device, and no account information. An error is sent as it happens, a freeze once it ends; a crash or freeze the App could not report in time is sent at the next launch. On iOS, those crashes are handed to the App by MetricKit, Apple’s diagnostics service. The App limits how many reports it sends, and reports an error that keeps repeating only once.",
        },
        {
          p: "Reports travel over an encrypted connection (HTTPS) to a private channel on **Discord**, a messaging service operated by Discord Inc. (United States), which we use to receive them. Like any server receiving a request over the internet, Discord receives the IP address of the connection, under its own [privacy policy](https://discord.com/privacy).",
        },
        {
          p: "This processing rests on our **legitimate interest** in keeping the App stable. We keep reports for as long as we need to fix the error, and no longer than **12 months** after we receive them. You can object to this processing by writing to us (see Contact).",
        },
      ],
    },
    {
      id: "problem-reports",
      heading: "Problem reports",
      blocks: [
        {
          p: "From Settings, you can **report a problem**. The report sends us the title and description you write, the App’s version and build, the operating system and its version, the device model on Android or the device type on iOS, the language the App uses and, **only if you give it**, your email address so that we can answer you. The App shows you this information before you send it. A report carries no game or purchase data.",
        },
        {
          p: "Reports travel over an encrypted connection (HTTPS) to the same private Discord channel as error reports. We process them to handle your report and answer you, at your request. We keep a report for as long as it takes to handle it and its follow-up, and no longer than **3 years** after our last exchange.",
        },
      ],
    },
    {
      id: "purchases",
      heading: "Purchases, subscription and vouchers",
      blocks: [
        {
          p: "Sets of dice and trays are sold as one-time in-app purchases, and a subscription lends every set on sale while it is active. **Payment and renewal are handled entirely by Google Play or the App Store**, which process your card details and the purchase proof under their own policies. The App checks, confirms and restores your purchases and subscription **on your device, directly with the store**; **no purchase information is sent to Code and Sorcery**, which keeps no copy of it. An item refunded or revoked by the store is withdrawn at the next check; when the subscription ends, only the sets it lent are withdrawn. Vouchers, and the sets you unlock with them, are counted and recorded on your device only. The purchase journal shown in the App stays on your device.",
        },
      ],
    },
    {
      id: "store-services",
      heading: "App stores and system services",
      blocks: [
        {
          p: "When it opens, the App asks its store whether a **newer version** is available: on Android through Google Play’s in-app update service, on iOS through the App Store’s public lookup, with the App’s identifier and the country of your App Store. No identifier of you comes with that request.",
        },
        {
          p: "On Android, at launch, the App also asks Google Play for your **age range** (for example 13 to 15, or 18 and over) and, for a supervised account, whether your parents approved its significant changes, as some laws require, including in Texas. Google Play only provides them where a law calls for it, and may first ask whether you agree to share them. The App keeps them in memory for the session, never saves them or sends them to us, and uses them only to suit what it offers to your age: no advertising, no analytics, no profiling.",
        },
        {
          p: "Downloads, updates, ratings and payments are handled by Google or Apple under their own policies: [Google Privacy Policy](https://policies.google.com/privacy), [Apple Privacy Policy](https://www.apple.com/legal/privacy/). If you have agreed, in your device settings, to share usage and diagnostic data with app developers, Google or Apple may also give us **aggregated** crash and performance statistics, which do not identify you.",
        },
      ],
    },
    {
      id: "messages",
      heading: "Messages you send us",
      blocks: [
        {
          p: "If you write to us, for example for support, we process your email address and whatever you choose to include, in order to answer you. Do not include a full purchase proof, a token or card details: the reference shown on the App’s Purchases page is enough to find a purchase. We keep these exchanges for as long as it takes to handle your request and its follow-up, and no longer than 3 years after our last exchange.",
        },
      ],
    },
    {
      id: "recipients",
      heading: "Who receives data",
      blocks: [
        {
          p: "We do not sell, rent or share your data for advertising. Within the limits described above, data only reach:",
        },
        {
          ul: [
            "**Code and Sorcery**, which develops and operates the App;",
            "**Google** and **Apple**, for payments, purchase verification, updates and the services of their stores;",
            "**Discord**, which carries error and problem reports to us;",
            "**the players in your Play together room**, who receive your nickname and rolls straight from your phone.",
          ],
        },
        {
          p: "We may also disclose data where the law requires it, for example at the request of a competent authority.",
        },
      ],
    },
    {
      id: "international",
      heading: "Transfers outside the European Union",
      blocks: [
        {
          p: "Google, Apple and Discord may process data outside the European Union, including in the United States. Those transfers rely on the safeguards the GDPR provides, such as the European Commission’s adequacy decision for companies certified under the EU–US Data Privacy Framework, or standard contractual clauses.",
        },
      ],
    },
    {
      id: "retention",
      heading: "Retention",
      blocks: [
        {
          ul: [
            "**Data on your device**: until you clear them in the App or uninstall it;",
            "**Error reports**: 12 months at most;",
            "**Problem reports**: 3 years at most after our last exchange;",
            "**Other players’ rolls in Play together**: until you leave the room;",
            "**Your messages**: 3 years at most after our last exchange.",
          ],
        },
      ],
    },
    {
      id: "rights",
      heading: "Your choices and rights",
      blocks: [
        {
          p: "In the App, you can turn shake to roll and vibration on or off in Settings, and clear saved rolls from History. Clearing history does not reset the bags of Harmonized mode and does not remove your purchases. Uninstalling the App deletes its local data; your purchases can then be restored with the same store account.",
        },
        {
          p: "Under the GDPR and French data protection law, you have the right to access, rectify and erase your personal data, to restrict or object to its processing and, where it applies, to data portability. You can also give instructions on what happens to your data after your death. To exercise these rights, write to [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr); we answer within one month.",
        },
        {
          p: "Lancé has no account and sends us no purchase data: the only data we hold are error reports, which carry no identifier, the problem reports you send, and your emails. To exercise your rights over a problem report, give us the email address it carried, or its title and date. Your purchases are managed by Google Play or the App Store: to exercise your rights over them, contact Google or Apple.",
        },
        {
          p: "If you believe your rights are not being respected, you can lodge a complaint with the **CNIL**, the French data protection authority ([cnil.fr](https://www.cnil.fr)), or with the authority of the country where you live.",
        },
      ],
    },
    {
      id: "deletion",
      heading: "Deleting your data",
      blocks: [
        {
          p: "Here is what you can delete, and how:",
        },
        {
          ul: [
            "**Data on your device** (rolls, favorites, bags, settings, sets unlocked with vouchers, purchase journal) never reaches us: clear History in the App, or uninstall the App to delete all of it.",
            "**Error reports** carry no identifier, so we cannot find the ones that concern you. They are deleted automatically no later than 12 months after we receive them.",
            "**Problem reports**: write to us with the email address the report carried, or its title and date. We delete it and confirm it to you within one month.",
            "**Play together**: other players’ rolls are cleared when you leave the room. The rolls you sent stay on the other phones only until their players leave it.",
            "**Your emails**: write to [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr) with the subject “Lancé – data deletion”. We delete our exchanges and confirm it to you within one month.",
            "**Your purchases** are kept by Google Play or the App Store, under their own policies: we hold no copy of them.",
          ],
        },
      ],
    },
    {
      id: "children",
      heading: "Children",
      blocks: [
        {
          p: "Lancé is a dice app for players of all ages. It asks for no information about who you are, and we do not knowingly collect personal data from children. If you think a child has sent us personal data, for example by email, contact us and we will delete it.",
        },
      ],
    },
    {
      id: "security",
      heading: "Security",
      blocks: [
        {
          p: "Error and problem reports are sent over an encrypted connection (HTTPS). Play together exchanges between phones are not encrypted (see Play together). Local data stay in the App’s private storage on your device, and purchases are checked with the store through the system’s billing services. No method of storage or transmission is 100% secure: protect your device with a screen lock and keep its system up to date.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      blocks: [
        {
          p: "We will update this policy when the App or its services change, for example if a feature starts processing new data. The “Last updated” date at the top shows the current version; for a significant change, we will also let you know in the App or in its release notes.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          p: "For questions about this policy or requests about your data: Code and Sorcery, SASU registered in France, [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
        },
      ],
    },
  ],
};

const lanceTerms: LegalDocument = {
  eyebrow: "Lancé",
  title: "Terms of Use",
  updated: "December 2, 2026",
  lead: "The rules of the table: what Lancé offers, what you buy in it, and what each of us answers for.",
  sections: [
    {
      id: "about",
      heading: "About these Terms",
      blocks: [
        {
          p: "These Terms of Use (“Terms”) govern your use of the mobile application **Lancé** (“the App”) on iOS and Android. Lancé is published by **Code and Sorcery**, a SASU registered in France (“we,” “us,” or “our”).",
        },
        {
          p: "By installing or using the App, you accept these Terms. If you do not accept them, do not use the App. On the App Store, Apple’s standard licensed application end user agreement also applies, alongside these Terms.",
        },
      ],
    },
    {
      id: "the-app",
      heading: "What Lancé is",
      blocks: [
        {
          p: "Lancé is a 3D dice roller for tabletop role-playing and board games. You compose a roll, throw the dice with a tap, a swipe or a shake, and keep your favorite rolls and a history. It needs no account and shows no advertising.",
        },
        {
          p: "Lancé is made for playing. It is not designed for gambling, betting or any decision with money or other real stakes, and must not be used for them.",
        },
      ],
    },
    {
      id: "results",
      heading: "How results are drawn",
      blocks: [
        {
          p: "In **Physical mode**, the dice roll in a physics simulation and the face on top gives the result. In **Harmonized mode**, results are drawn from bags of values that balance them over a series of rolls: they are then deliberately less streaky, and no longer independent from one roll to the next. You choose the mode in the App.",
        },
        {
          p: "Dice and trays, whether included or bought, change how the game looks, **never the odds**. Neither we nor other players can steer a result.",
        },
      ],
    },
    {
      id: "license",
      heading: "Your license to use the App",
      blocks: [
        {
          p: "Subject to these Terms and to the rules of your app store, we grant you a **personal, non-exclusive, non-transferable and revocable** license to use the App for your own play. Showing the App while you play, including in videos or live streams of your games, is part of that use.",
        },
        { p: "You may not, without our written permission:" },
        {
          ul: [
            "copy, modify, decompile or reverse engineer the App, except where the law allows it;",
            "extract its 3D models, textures, sounds or other assets, or use them outside the App;",
            "sell, rent, sublicense or distribute the App or its content;",
            "get around its purchase checks, or unlock paid content other than through the ways the App itself offers;",
            "use the App for unlawful or fraudulent purposes.",
          ],
        },
      ],
    },
    {
      id: "purchases",
      heading: "Sets and purchases",
      blocks: [
        {
          p: "Some dice and trays are included for everyone. Others are sold as **sets**: each set is a one-time purchase that stays yours. The price is the one your store shows in the App, taxes included where they apply.",
        },
        {
          p: "Payment, receipts and the purchase proof are handled by **Google Play** or the **App Store**, under their own terms: we never see your card details. A purchase belongs to the store account that made it, and can be restored from the App with that account. Purchases made on Google Play and on the App Store are separate.",
        },
        {
          p: "A purchase the store refunds or revokes is withdrawn from the App at its next check. Your statutory rights as a consumer, including any right of withdrawal or refund the law grants you, are not affected.",
        },
      ],
    },
    {
      id: "subscription",
      heading: "Subscription",
      blocks: [
        {
          p: "The subscription lends you every set on sale for as long as it is active. It is paid in advance, at the price shown when you subscribe, and **renews automatically** at the end of each period unless you cancel it beforehand from your Google Play or Apple account. The App links to the store page where you manage it.",
        },
        {
          p: "Cancelling takes effect at the end of the period already paid for. When the subscription ends, the sets it lent are withdrawn; the sets you bought or unlocked with a voucher stay. Periods already paid for are refunded only where the store’s policy or the law provides for it. A price change is announced by the store, under its rules, before it applies to you.",
        },
        {
          p: "Uninstalling the App does **not** cancel the subscription: cancel it from your store account.",
        },
      ],
    },
    {
      id: "vouchers",
      heading: "Vouchers",
      blocks: [
        {
          p: "The App may give you **vouchers**, for example to welcome you or as you buy sets, under the conditions it shows. A voucher unlocks the set of your choice, for good, once you confirm.",
        },
        {
          p: "Vouchers are a gift: they are never sold, have **no monetary value**, and cannot be exchanged for money, transferred or used outside the App.",
        },
        {
          p: "The sets you unlock with vouchers are recorded **on your device only**. If the App’s data are erased, for example when you uninstall it or change phones, those choices are lost and your vouchers are counted again from your purchases. If a purchase that earned a voucher is refunded, that voucher is withdrawn and, if it was used, so is the last set unlocked with one.",
        },
        {
          p: "We may change how vouchers are earned in a future version. Sets already unlocked stay unlocked.",
        },
      ],
    },
    {
      id: "play-together",
      heading: "Play together",
      blocks: [
        {
          p: "**Play together** links nearby phones over Bluetooth into a room, without the internet or a server. The players in your room see your nickname and your rolls.",
        },
        {
          p: "Choose a nickname that offends no one and impersonates no one, and play fair. What players exchange goes straight from phone to phone: we neither see nor moderate it. A room’s code keeps neighboring tables apart but does not encrypt what is exchanged, so do not share anything private there.",
        },
      ],
    },
    {
      id: "safety",
      heading: "Shaking safely",
      blocks: [
        {
          p: "Shake to roll, which you turn on in Settings, means moving your phone. Hold it firmly and mind the people and objects around you. The Roll button and the swipe throw the dice just as well. You remain responsible for how you handle your phone.",
        },
      ],
    },
    {
      id: "your-data",
      heading: "Your game on your device",
      blocks: [
        {
          p: "Your rolls, favorites, history, settings and the bags of Harmonized mode stay on your device. Uninstalling the App or clearing its data deletes them for good, and we cannot bring them back. Purchases and the subscription can be restored from the store.",
        },
      ],
    },
    {
      id: "reports",
      heading: "Problem reports and messages",
      blocks: [
        {
          p: "You can report a problem from Settings or write to us. Give what helps us understand it, but nothing sensitive: never card details, a token or a full purchase proof. When the App hits an error, it also sends us a technical report. What we receive and how long we keep it is described in the [Privacy Policy](/lance/privacy).",
        },
        {
          p: "We may use the ideas and feedback you send us to improve the App, with no obligation or payment owed for them.",
        },
      ],
    },
    {
      id: "ip",
      heading: "Intellectual property",
      blocks: [
        {
          p: "The App, its name and logo, its dice, trays, 3D models, textures, sounds, texts and code belong to Code and Sorcery or to its licensors, and are protected by intellectual property law. The open-source components the App uses, and their licenses, are listed in the App under Licenses and credits.",
        },
        {
          p: "Buying a set gives you the right to use it in the App, not ownership of its design.",
        },
      ],
    },
    {
      id: "updates",
      heading: "Updates and availability",
      blocks: [
        {
          p: "We may update the App, change or withdraw features, and change which sets are on sale, for reasons of maintenance, security, compliance or improvement. A set we stop selling stays available to those who bought it. Some features, such as Play together, need compatible hardware or a recent version of the system.",
        },
      ],
    },
    {
      id: "warranties",
      heading: "Conformity and warranties",
      blocks: [
        {
          p: "We work to keep the App stable, but cannot promise that it will be free of errors or always available.",
        },
        {
          p: "As a consumer, you benefit from the **legal guarantee of conformity** that applies to digital content and services, and from the other protections the law grants you. Nothing in these Terms limits them.",
        },
      ],
    },
    {
      id: "liability",
      heading: "Liability",
      blocks: [
        {
          p: "To the extent permitted by law, Code and Sorcery is not liable for indirect damage, for the loss of data you did not keep, for use of the App by someone else on your device, or for the outcome of a game or of any decision based on a result.",
        },
        {
          p: "Where the law allows it, our total liability for any claim relating to the App is limited to the amount you paid for it in the twelve (12) months before the event giving rise to the claim. None of this limits liability for intentional misconduct or gross negligence, for personal injury, or any other liability the law does not allow to be limited.",
        },
      ],
    },
    {
      id: "ending",
      heading: "Ending your use",
      blocks: [
        {
          p: "You can stop using the App at any time by uninstalling it; remember to cancel the subscription separately from your store account. The sections that by nature outlive your use (intellectual property, liability, governing law) still apply afterwards.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to these Terms",
      blocks: [
        {
          p: "We will update these Terms when the App or its offer changes. The “Last updated” date at the top shows the current version; for a significant change, we will also let you know in the App or in its release notes. A change does not take back purchases you have already made. Continuing to use the App after a change takes effect means you accept the updated Terms, to the extent permitted by law.",
        },
      ],
    },
    {
      id: "law",
      heading: "Governing law and disputes",
      blocks: [
        {
          p: "These Terms are governed by **French law**, without depriving you of the mandatory consumer protections of the country where you live.",
        },
        {
          p: "If you have a complaint, write to us first: most problems are settled that way. Failing an amicable solution, the competent courts are those designated by the rules on consumer jurisdiction.",
        },
      ],
    },
    {
      id: "privacy",
      heading: "Privacy",
      blocks: [
        {
          p: "How the App handles information is described in its [Privacy Policy](/lance/privacy). Where these Terms and the Privacy Policy differ on personal data, the Privacy Policy prevails.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          p: "For questions about these Terms or about Lancé: Code and Sorcery, SASU registered in France, [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
        },
      ],
    },
  ],
};

const legalIndexGroups: LegalIndexGroup[] = [
      {
        slug: "primz",
        name: "Primz",
        note: "iOS & Android · in development",
        entries: [
          {
            title: "Privacy Policy",
            body: "What Primz stores, what it asks permission for, and why almost nothing reaches us.",
            path: "/primz/privacy",
          },
          {
            title: "Terms of Use",
            body: "Licence, responsibilities, liability and governing law.",
            path: "/primz/terms",
          },
        ],
      },
      {
        slug: "lance",
        name: "Lancé",
        note: "iOS & Android · in development",
        entries: [
          {
            title: "Privacy Policy",
            body: "What stays on the phone, what reaches us and the other players, and how to delete it.",
            path: "/lance/privacy",
          },
          {
            title: "Terms of Use",
            body: "Purchases, subscription and vouchers, Play together, liability and governing law.",
            path: "/lance/terms",
          },
        ],
      },
      {
        slug: "env-checker",
        name: "Env Checker",
        note: "VS Code · MIT",
        entries: [
          {
            title: "No separate policy",
            body: "The extension runs entirely inside your editor, with no account, no telemetry and no network call. There is nothing for a privacy policy to describe, and no terms to accept beyond the licence.",
          },
          {
            title: "MIT licence",
            body: "The source is public and the licence text sits in the repository.",
            href: "https://github.com/Code-and-Sorcery/vscode-env-checker/blob/main/LICENSE",
          },
        ],
      },
      {
        name: "Code and Sorcery",
        note: "SASU · France",
        entries: [
          {
            title: "Publisher",
            body: "Code and Sorcery, SASU registered in France, publishes the apps listed above. Written enquiries and legal notices: [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
          },
        ],
      },
    ];

export const en = {
  htmlLang: "en",
  localeName: "English",
  switchLanguage: "Read this page in French",

  nav: {
    apps: "Apps",
    studio: "Studio",
    legal: "Legal",
    home: "Home",
    skipToContent: "Skip to content",
    menu: "Menu",
    theme: "Switch theme",
    close: "Close",
  },

  common: {
    updated: "Last updated",
    onThisPage: "On this page",
    copy: "Copy",
    copied: "Copied",
    copyAria: "Copy to clipboard",
    open: "Open",
    readMore: "Read more",
    contact: "Contact",
    backHome: "Back to the entrance",
    backToApps: "Back to apps",
    license: "Licence",
    status: "Status",
    platform: "Platform",
    stack: "Stack",
    external: "opens in a new tab",
  },

  status: {
    live: "Live",
    building: "In development",
  },

  splash: {
    tagline: "Independent software studio",
    subtitle: "Apps, tools, onchain, built with a bit of magic.",
    enter: "See the apps",
    contact: "Contact me",
  },

  studio: {
    eyebrow: "The studio",
    titleParts: ["Cast the spell"],
    lead: "Code and Sorcery is a one-person software studio registered in France as a SASU. I design, build and ship products end to end, and I publish my own apps under the same name.",
    facts: [
      { label: "Structure", value: "SASU · France" },
      { label: "Practice", value: "Web · Mobile · Onchain" },
      { label: "Languages", value: "French · English" },
    ],
    workTitle: "What I build",
    work: [
      {
        title: "Product engineering",
        body: "I build complete web applications, from user interfaces to APIs and databases, using TypeScript, Next.js and Node.js.",
      },
      {
        title: "Mobile apps",
        body: "I create iOS and Android apps with React Native and Expo, adding local storage and offline support when the project calls for them.",
      },
      {
        title: "Onchain work",
        body: "I develop Solidity smart contracts and the web interfaces that connect to them, from the first prototype through preparation for an audit.",
      },
      {
        title: "Quality as a feature",
        body: "I set up automated tests, component documentation and release checks to prevent regressions and make applications easier to maintain.",
      },
    ],
    stackTitle: "Incantation components",
    elsewhereTitle: "Links",
    elsewhere: [
      { label: "GitHub", value: "Varadiell", key: "github" },
      { label: "LinkedIn", value: "williamsimonvezo", key: "linkedin" },
      { label: "Résumé", value: "Curriculum vitae", key: "resume" },
    ],
    ctaTitle: "Something to build?",
    ctaBody:
      "Product work, greenfield builds, audits, or a codebase that grew faster than its foundations, tell me what you are up against.",
    ctaAction: "Contact me",
  },

  apps: {
    eyebrow: "Catalogue",
    title: "Apps from the anvil",
    lead: "Everything Code and Sorcery has published or is preparing to publish. Legal documents for each one live in the Legal section.",
    entries: {
      "env-checker": {
        tagline: "Read, document and compare .env files inside VS Code.",
        summary:
          "A custom editor that turns a dotenv file into a table: comments become documentation, and a second file shows you exactly which keys are missing or left over.",
      },
      primz: {
        tagline: "Keep track of all your first times.",
        summary:
          "A private journal for the children you care about, firsts, memories, photos, audio and small notes, kept on the phone and nowhere else.",
      },
      lance: {
        tagline: "All your dice, in your pocket.",
        summary:
          "A dice tray with real physics: D4 to D100 thrown with a tap, a swipe or a shake, rolls composed with a bonus, advantage and held dice, favourites and history kept on the phone, and a room to play together on nearby phones. No account, no ads.",
      },
    },
    forgeTitle: "Still on the anvil",
    forgeBody:
      "Hammered on, not public yet. Each one moves up into the catalogue when it is ready, not before.",
  },

  envChecker: {
    eyebrow: "VS Code extension",
    lead: "Open a .env file in a structured view. Comments become documentation next to each key, and comparing two variants shows what is missing or left over at a glance.",
    screenshotCaption:
      ".env checked against .env.example, shared keys, one extra key, and two missing keys.",
    installTitle: "Install",
    installNote:
      "Or search for “Env Checker” in the Extensions view of your editor.",
    requirements: "VS Code 1.85.0 or newer",
    featuresTitle: "Features",
    features: [
      {
        title: "Custom editor",
        body: "Opening .env or .env.* files uses the Env Checker view. One command takes you back to the plain text editor whenever you want.",
      },
      {
        title: "Formatted table",
        body: "Keys, values, and documentation merged from the # lines above each key plus the optional inline comment after the value.",
      },
      {
        title: "Side-by-side comparison",
        body: "Pick a base file and a comparison file from the same folder. When both exist, .env against .env.example is the default.",
      },
      {
        title: "Live updates",
        body: "Editing an env file in that folder refreshes the view, and unsaved buffer content is used when the file is open in a tab.",
      },
      {
        title: "Dotenv language",
        body: "A dotenv language id is registered for the usual filename patterns, so plain-text editing behaves properly too.",
      },
      {
        title: "Hidden values",
        body: "Values are hidden by default in the table. Reveal them with the dedicated button, then hide them again with one click.",
      },
    ],
    commandsTitle: "Commands",
    commandsPalette: "Command Palette · VS Code",
    commandsHelp: "In VS Code, press F1, then search for “Env Checker” to run one of these commands.",
    commandsNote:
      "Also available from the Explorer context menu and the editor title bar when the file is an env file.",
    commands: [
      {
        name: "Env Checker: Open formatted view",
        body: "Opens the comparison panel for the active env file.",
      },
      {
        name: "Env Checker: Compare with .env.example (and related)",
        body: "The same panel, focused on your example and related files.",
      },
      {
        name: "Env Checker: Compare env files…",
        body: "Choose files from a dialog; the first selection sets the folder context.",
      },
      {
        name: "Env Checker: Reopen as text editor",
        body: "Opens the same file in the default text editor.",
      },
    ],
    settingsTitle: "Settings",
    settingsLead: "Search for “Env Checker” in VS Code settings to customize which files are offered for comparison.",
    settingKeyLabel: "Setting",
    settingTypeLabel: "Expected value",
    settingsExampleLabel: "Example · settings.json",
    settings: [
      {
        name: "envChecker.relatedFileNames",
        title: "Add files to the comparison",
        valueType: "List of file names",
        body: "List the files to offer alongside .env and .env.* files. They must be in the same folder as the active file.",
        exampleValues: [".env.example", "config.env"],
        exampleNote: "This example also offers config.env for comparison. Replace it with the name of your file.",
      },
    ],
    parserTitle: "Parser notes",
    parser: [
      "An optional `export` before `KEY=value` is supported.",
      "Comment lines immediately above a key attach to it as documentation; two or more consecutive blank lines break that link, one is still fine.",
      "Quoted values support escaping the way common dotenv implementations do.",
    ],
    privacyTitle: "Nothing leaves the editor",
    privacyBody:
      "Env Checker reads the files you open and nothing else. There is no account, no telemetry and no network call, which is why it has no separate privacy policy. The source is MIT licensed and public.",
  },

  primz: {
    eyebrow: "iOS & Android",
    lead: "A private journal for the children you care about. Firsts, memories, photos, audio and small notes, kept on the phone, with no account and no server in the middle.",
    statusTitle: "Not on the stores yet",
    statusBody:
      "Primz is still in development. Its terms and privacy policy are already published here so the app can point at a stable address from day one.",
    pillarsTitle: "The idea",
    pillars: [
      {
        title: "Local-first, not cloud-first",
        body: "No account to create, no sync to trust. Your timeline lives in the app’s private storage on your device, and the app is not built to upload it anywhere.",
      },
      {
        title: "Every first, kept",
        body: "Firsts, memories and gems on a single timeline, with photos, video, audio and dates, plus one profile per child.",
      },
      {
        title: "Yours to take out",
        body: "Export what you want, share with a nearby phone over Bluetooth without a server, or turn a memory into something printed.",
      },
    ],
    featuresTitle: "Inside the app",
    features: [
      { title: "Timeline", body: "Every entry in order, per profile." },
      { title: "Firsts", body: "Milestones with dates, notes and media." },
      { title: "Memories", body: "Moments worth keeping, by category." },
      { title: "Gems", body: "Short highlights, one line and an image." },
      { title: "Album", body: "Everything visual, in one place." },
      { title: "Audio notes", body: "The voice, not just the words." },
      { title: "Calendar", body: "Look back by date instead of by list." },
      { title: "Achievements", body: "Quiet nudges to keep the journal alive." },
      { title: "Postcards & prints", body: "Turn a memory into paper." },
      { title: "Share nearby", body: "Bluetooth handoff, no server involved." },
      { title: "App lock", body: "Face ID, Touch ID or fingerprint." },
      { title: "Reminders", body: "Local notifications, scheduled on device." },
    ],
    legalTitle: "Legal",
    legalBody:
      "Both documents are published at stable URLs referenced from the app and the stores.",
  },

  lance: {
    eyebrow: "iOS & Android",
    lead: "A 3D dice roller for tabletop RPGs and board games. The dice really roll across a tray, from D4 to D100, your rolls, favorites and history stay on your phone, and nearby friends can join you, each on their own phone. No account, no ads.",
    statusTitle: "Not on the stores yet",
    statusBody:
      "Lancé is getting ready for Google Play and the App Store. Its privacy policy and terms of use are already published here, so the stores can point at stable addresses from day one.",
    galleryTitle: "A look inside",
    galleryLabel: "Screens from Lancé",
    previous: "Previous screen",
    next: "Next screen",
    gallery: [
      "All your dice, in your pocket: an ivory D20, a held emerald D6 and a D4 on the tray, 29 with a +3 bonus.",
      "D4 to D100, with bonus and advantage: choosing the dice of a roll, a D4, a D6 and a D20 in one group.",
      "Critical successes, celebrated: a natural 20 on the D20, in a burst of light.",
      "Your usual rolls, one tap away: sword attack with advantage, fire damage, initiative.",
      "Physical or Harmonized, choose your luck: Harmonized mode draws each result from two bags of values.",
      "Every roll has a story: today’s and yesterday’s rolls, with the mode of each.",
      "Play together, each on their own phone: Camille’s table, four players and the rolls of the room.",
      "Light or dark, your choice: the appearance settings in the dark theme.",
    ],
    pillarsTitle: "The idea",
    pillars: [
      {
        title: "Dice that really roll",
        body: "Tap Roll, swipe across the tray or, once you turn it on, shake the phone. The dice bounce, knock into each other and settle, and the face on top is your result.",
      },
      {
        title: "Rolls the way you play",
        body: "Mix dice from D4 to D100 in one roll, add a bonus, roll the D20 with advantage or disadvantage, hold the good dice and reroll the rest.",
      },
      {
        title: "Your game stays yours",
        body: "No account, no ads, no network needed. Rolls, favorites and history stay on the device, and Play together goes from phone to phone. Only error reports, and the problems you choose to report, ever reach us.",
      },
    ],
    featuresTitle: "Inside the app",
    features: [
      { title: "D4 to D100", body: "Seven dice types, mixed in one roll." },
      { title: "Bonus & advantage", body: "Modifiers, advantage and disadvantage." },
      { title: "Hold & reroll", body: "Keep the good dice, throw the others." },
      { title: "Favorites", body: "Your usual rolls, named, one tap away." },
      { title: "History", body: "Every roll, with each die’s result." },
      { title: "Physical mode", body: "The face on top decides." },
      { title: "Harmonized mode", body: "Results drawn from two bags of values." },
      { title: "Criticals", body: "Critical successes and failures stand out." },
      { title: "Light & dark", body: "Two themes, or follow the system." },
      { title: "Accessibility", body: "Larger results, more contrast, a button for every gesture." },
      { title: "Play together", body: "A room over Bluetooth, each on their own phone." },
      { title: "Sets & trays", body: "Some included, more in the shop, never changing the odds." },
    ],
    legalTitle: "Legal",
    legalBody:
      "The privacy policy and the terms of use are published at stable URLs referenced from the app and the stores.",
  },

  legalIndex: {
    eyebrow: "Legal",
    title: "App documents",
    lead: "Terms of use, privacy policies and licences for everything Code and Sorcery publishes.",
    groups: legalIndexGroups,
  },

  legal: {
    primzPrivacy,
    primzTerms,
    lancePrivacy,
    lanceTerms,
  },

  notFound: {
    eyebrow: "404",
    title: "Nothing at this sigil",
    lead: "The page you asked for is not here. It may have been renamed, or it may never have existed.",
  },

  footer: {
    tagline: "Independent software studio. Apps, tools and onchain work.",
    siteTitle: "Site",
    appsTitle: "Apps",
    elsewhereTitle: "Links",
    legalTitle: "Legal",
    rights: "Code and Sorcery · SASU registered in France",
  },
};

export type Dictionary = typeof en;

<img src="media/icon-128.png" alt="" width="64" height="64" align="right">

# LibreHost YT Links

A browser extension for Firefox and LibreWolf that opens YouTube links in your own
[LibreHost YT](https://github.com/rjc3rd/LibreHostYT) instead of on youtube.com.

When you click a YouTube link in an email, paste one into the address bar, type `youtube.com` or
open a bookmark, the extension sends you to the same video, Short, playlist, channel or search in
your LibreHost YT, and the address bar shows your app's address. The browser makes the switch
before it sends anything, so YouTube never receives the visit.

![A YouTube link opening in LibreHost YT: the address bar shows yt.librehost.lan instead of youtube.com](media/screenshot-link.webp)

## What it opens in the app

| YouTube address | Opens in LibreHost YT |
| --- | --- |
| `youtube.com` | Subscriptions |
| `youtube.com/watch?v=…` and `youtu.be/…` | the video, starting at the same time if the link has one |
| `youtube.com/shorts/…` and `youtube.com/live/…` | the video |
| `youtube.com/playlist?list=…` | the playlist |
| `youtube.com/channel/UC…` | the channel |
| `youtube.com/results?search_query=…` | the search |

![Typing youtube.com opens Subscriptions in LibreHost YT](media/screenshot-subscriptions.webp)

Everything else stays on YouTube, including channel names that start with @ (`youtube.com/@name`),
YouTube Music and YouTube Studio, because the app can't open those yet.

The extension never changes YouTube's embedded player, either inside LibreHost YT or on other
websites. Links you open from LibreHost YT itself, such as its Watch on YouTube button for videos
that can't play in the app, go to YouTube as you meant them to.

## Other front ends

LibreHost YT Links was made for LibreHost YT, but it simply sends YouTube addresses to the address
you choose, in YouTube's own layout. That also suits other front ends that use the same addresses,
such as an Invidious instance: enter its address on the Options page. Piped writes search addresses
differently, so searches won't land there.

## Install

The extension needs a LibreHost YT that you can already open in your browser.

1. Install LibreHost YT Links from Mozilla's add-on site (the link will be here once Mozilla has
   reviewed it).
2. Open the extension's options (`about:addons` → LibreHost YT Links → Options) and type the
   address you open your LibreHost YT with, for example `https://yt.librehost.lan` or
   `http://192.168.1.50`. The extension starts with `https://yt.librehost.lan`.

To turn the extension off for a while, click its button in the toolbar. It then shows "off", and
YouTube links open on YouTube until you click it again.

A version for Chromium-based browsers (Chrome, Brave, Edge, Vivaldi) is planned.

## Privacy

The extension collects nothing and sends nothing anywhere. It has no servers of its own. It reads
the address of each page you open on youtube.com, youtu.be and m.youtube.com, only to decide
whether to send you to your LibreHost YT, and it stores two things in your browser: your app's
address and whether the extension is turned on.

When you install it, Firefox asks you to allow access to your data for sites in the youtube.com
domain and for youtu.be. The extension needs that to see those addresses and send you to your app
instead. It has no access to any other website. It also uses permissions that Firefox does not
ask about separately: `webRequest` and `webRequestBlocking`, which let an extension redirect a
page before the request is sent, and `storage`, which remembers your app's address and the on/off
button.

The full privacy policy is in [PRIVACY.md](PRIVACY.md).

## For developers

```
npm test        # which addresses go where, and which stay on YouTube
bash build.sh   # tests, then librehost-yt-links-<version>.xpi
```

The extension itself is in `extension/`: `redirect.js` decides where an address goes,
`background.js` does the redirecting, and `options.html` with `options.js` is the options page.
There is no build step beyond zipping these files, and nothing is minified.

## License

MIT. See [LICENSE](LICENSE).

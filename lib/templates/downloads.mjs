import { Installer } from "../installer.mjs"
import { notes } from "./notes.mjs"

// The download section: the version, what changed in it, Linux's install and uninstall lines, and each installer with its size,
// checksum and install steps, all from the feed. The notes stand on the page itself, as text: the site links to GitHub only for the
// installers' files. The install and uninstall scripts read the feed when they run, so a new release changes nothing in them.
export function downloads( { feed } ) {
	return `		<section>
			<h2>Download</h2>
			<p class="muted">Version ${ feed.version }</p>
${ notes( feed.changes ) }
			<h3>macOS (Apple silicon)</h3>
			<p><a href="${ feed.url( Installer.mac ) }">↓ Marktone-arm64.dmg</a> <span class="muted">${ feed.size( Installer.mac ) } · <a href="${ feed.checksumUrl( Installer.mac ) }">SHA-256</a></span></p>
			<p>Open the <code>.dmg</code> and drag Marktone into Applications. Marktone is ad hoc signed and not notarised by Apple. macOS may block the first launch.</p>
			<p>If macOS blocks Marktone, dismiss the warning, go to <strong>System Settings → Privacy & Security</strong>, and choose <strong>Open Anyway</strong> for Marktone. Confirm <strong>Open Anyway</strong> and authenticate if prompted.</p>
			<p>This approves only Marktone; leave Gatekeeper enabled. <a href="https://support.apple.com/en-us/102445">Apple’s first-launch guidance</a>.</p>

			<h3>Linux (x86-64)</h3>
			<p>Install Marktone, or update it, with one line in a terminal. It puts Marktone, its menu entry and its icon in your own folders under <code>~/.local</code>, and needs no <code>sudo</code>:</p>
${ command( "curl -fsSL https://marktone.app/install.sh | sh", "Copy the install line" ) }
			<p>Remove it with this line. It removes only what the installer put in place, and keeps your settings and your Markdown files:</p>
${ command( "curl -fsSL https://marktone.app/uninstall.sh | sh", "Copy the uninstall line" ) }
			<p>Or download a package:</p>
			<p><a href="${ feed.url( Installer.appimage ) }">↓ Marktone-x86_64.AppImage</a> <span class="muted">${ feed.size( Installer.appimage ) } · <a href="${ feed.checksumUrl( Installer.appimage ) }">SHA-256</a></span><br>For a portable copy, make it executable with <code>chmod +x Marktone-x86_64.AppImage</code>, then run it. To install the AppImage with a menu entry and Markdown file associations, use <code>curl -fsSL https://marktone.app/install.sh | sh -s -- --appimage</code>.</p>
${ legacyDebianDownload( feed ) }			<p><a href="${ feed.url( Installer.tarball ) }">↓ Marktone-x86_64.tar.gz</a> <span class="muted">${ feed.size( Installer.tarball ) } · <a href="${ feed.checksumUrl( Installer.tarball ) }">SHA-256</a></span><br>Unpack it and run <code>marktone</code> in the unpacked folder; its desktop file and icon are beside it.</p>
		</section>
`
}

// Keep the link in already published feeds until the next release replaces them.
function legacyDebianDownload( feed ) {
	const installer = { feedKey: "linux-x86_64-deb", publishedName: "Marktone-amd64.deb" }
	if( !feed.has( installer ) ) return ""
	return `			<p><a href="${ feed.url( installer ) }">↓ ${ installer.publishedName }</a> <span class="muted">${ feed.size( installer ) } · <a href="${ feed.checksumUrl( installer ) }">SHA-256</a></span><br>On Debian or Ubuntu: <code>sudo apt install ./${ installer.publishedName }</code></p>
`
}

// A line to copy into a terminal, with a button at its right end that copies it. The button stays hidden until copy.js shows it, so a
// browser without scripts shows the line alone, to be selected by hand. The icon is two sheets, one over the other; the tick that
// replaces it for a moment after a copy is drawn beside it, hidden until then, and so is the place for the keys that copy the line by
// hand when the browser copies nothing.
function command( line, label ) {
	return `\t\t\t<div class="command">
				<pre><code>${ line }</code></pre>
				<button type="button" class="copy" aria-label="${ label }" hidden><svg class="copy-sheets" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8"/><path d="M10.5 3.5v-1h-8v8h1"/></svg><svg class="copy-done" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.5 3.5 6.5-8"/></svg><span class="copy-hint" aria-hidden="true"></span></button>
			</div>`
}

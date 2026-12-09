# Chriswick Productions Studio Uploads

The uploader runs alongside the Vite portfolio as a private Node.js service. Safari on iPad and browsers on your computer send original files in 4 MiB requests to a computer or NAS you control. The server writes to that machine’s disk. The app has no configured total file-size cap and uses no cloud storage account.

## Start on the storage computer

Install Node.js 22 or later and run these commands from the repository folder. The first command generates an upload key. Keep it private and save it for use after a restart.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Create `studio-uploads/.env` with the generated key and the absolute path to the media drive. On Windows, a path like `D:/Chriswick Media` works. Start the server after making sure the intended drive is mounted. Choose a directory outside the Git checkout.

```dotenv
UPLOAD_TOKEN=PASTE_GENERATED_KEY_HERE
UPLOAD_DIR="/path/to/Chriswick Media"
```

```sh
node --env-file=studio-uploads/.env studio-uploads/server.mjs
```

Open **http://localhost:3000/** on that computer. Keep one server process running per storage directory. Keep the host awake during transfers.

## Use from an iPad or another computer

For a private connection, install Tailscale on the storage computer and iPad or laptop and sign in to the same tailnet. Enable Tailscale Serve when prompted, then run this on the storage computer with the uploader running.

```sh
tailscale serve --bg http://127.0.0.1:3000
```

Open the HTTPS URL printed by Tailscale Serve in Safari or your computer browser. Enter your upload key and choose files from Files or your photo library. Use **Files** to select original exports already saved there. The uploader stores the exact bytes the browser supplies. If you use your own HTTPS reverse proxy, use a dedicated hostname and allow requests of at least 4 MiB. The public portfolio can keep its existing hosting.

## Find and resume uploads

Each upload gets a subfolder under `UPLOAD_DIR`. After completion, the original bytes are in `file-<filename>`, with a Windows-safe filename. The original name is recorded in `upload.json`. After a disconnect or server restart, reopen the same uploader URL and select the same file from the same browser profile. Keep the browser in the foreground during large uploads, particularly on iPad. Partial uploads consume disk space and remain available for resume. To clear a discarded transfer, remove its subfolder while the service is stopped.

The practical limits are drive capacity, the drive’s filesystem maximum file size, and the transfer speed. Use a filesystem suitable for large media, such as NTFS, APFS, or ext4.

## Link from the existing Studio Upload page

Set `STUDIO_LOCAL_UPLOAD_URL` to the private HTTPS uploader URL in the production Cloudflare Worker’s variables. If you manage variables in Git, add the value under `vars` in `wrangler.worker.json` and deploy the Worker. Use the uploader URL only. Keep `UPLOAD_TOKEN` on the storage computer.

After you sign in to `/studio-upload` with your studio owner account, **Upload to your own drive** opens the private uploader. Use that link for new files you want saved to your drive. Existing R2 files and sharing links remain accessible through the studio page.

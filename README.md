# Parallax

Party games for the office's Looking Glass display, served at
https://parallax.adrienlcp.com. The display shows the scene inside its alcove;
up to 6 phones join by scanning its QR code and act as the controllers. Four
games so far: a sumo of spinning tops, a tower to stack, a claw machine and a
geography quiz on a globe.

`apps/game` is the web app (display and phone), `apps/server` the Cloudflare
Worker that serves it and holds the rooms, `packages/protocol` the messages
between them. What the product is: [apps/game/PRODUCT.md](apps/game/PRODUCT.md);
how the display behaves: [docs/display-hardware.md](docs/display-hardware.md).

## Develop

```powershell
corepack pnpm install
corepack pnpm dev
```

The app opens on `http://127.0.0.1:5560`; its local Worker takes about 30 s to
start the first time. `pnpm fake-phones <CODE>` stands in for players.

`pnpm validate` runs every check CI runs. Operations — deploy, dependencies,
hosting, secrets, troubleshooting — are in
[docs/operations](docs/operations/README.md).

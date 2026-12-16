# VELOCE

An independent supercar showroom built with Next.js App Router, TypeScript, Tailwind CSS, GSAP and Framer Motion.

![Showroom and design studio](template/previews/showroom-1440.png)

[Mobile preview](template/previews/showroom-390.png) · [Frontend guide](frontend/README.md)

## Explore

Browse three cars, compare power, acceleration and top speed, then save favorites in the browser. Select Build on a model to try four finishes, forged wheels and a cognac interior. The SVG concept sketch and USD estimate update as options change.

Photos are illustrative, and the sketch is a stylized side view. Prices and specifications are sample data. The test drive form validates locally and never sends a request or stores personal details. This project is independent of the manufacturers.

## Development

Use Node 24 and pnpm 10.28.2 from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Visit http://127.0.0.1:8270. To serve a production export, stop the development server and run the following.

```sh
pnpm lint
pnpm build
docker compose up -d
```

Nginx serves frontend/out on localhost. Use docker compose down to stop it. The root .env.example documents the Docker port. The frontend example controls the title at build time.

## Browser checks

With a server running, install Python Playwright and run the suite in another terminal.

```sh
python -m pip install playwright
python -m playwright install chromium
pnpm test
```

Checks cover gallery navigation, persistence after reload, option pricing, form interaction and horizontal overflow at 320, 390 and 1440 pixels. Set CAPTURE=1 to refresh screenshots.

## Photography

Local images from [Unsplash](https://unsplash.com/license).

- [Huracán · Krispy Exotics](https://images.unsplash.com/photo-1612825173281-9a193378527e)
- [McLaren](https://images.unsplash.com/photo-1542362567-b07e54358753)
- [Porsche](https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e)

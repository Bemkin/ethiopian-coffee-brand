# Ethiopian coffee brand (demo)

A one-page demo site for an invented coffee brand, "Kaffa Roasters". It is a front-end and animation exercise. The company is not real, and the cart does not take orders.

Live: https://ethiopian-coffee-brand.vercel.app

## What's in it

- **Scroll-driven hero:** 192 images are drawn to a canvas as you scroll (`components/FrameSequencer.tsx`).
- **Horizontal gallery and video section:** animated with GSAP ScrollTrigger (`components/HorizontalSourceScroll.tsx`, `components/VideoPortal.tsx`).
- **Flavour picker:** a flat picture with moving light in a small three.js scene (`components/FlavorMatrix.tsx`).

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, Framer Motion and React Three Fiber.

## Run it

```bash
npm install
npm run dev
```

## Limits

- The cart is a front-end demo. It sends nothing and stores nothing.
- Some of the images and video are AI-generated with Google Flow and Veo.
- The hero images are about 40 MB in total, so the first load is heavy.
- There are no automated tests.

---
title: 'My Christmas Break Project: Giving an Old Raspberry Pi a New Life'
date: '2026-12-29'
excerpt: 'My Raspberry Pi 4 was sitting in a drawer for years. Over the Christmas break I gave it a new life, with a 3D printed case, a real power button and my first soldering.'
readingTime: '3 min read'
coverImage: 'retro-console/cover.webp'
shareImage: 'retro-console/share.jpg'
coverAlt: 'The finished console on a table, with an orange lid, a fan, a black button and a pixel cat'
---

I had a Raspberry Pi 4 Model B sitting in a drawer for years, doing nothing.

This Christmas break I decided to turn it into a retro game console. I already had a 3D printer, a Bambu Lab P2S, and my girlfriend gave me two great gifts: tools for soldering, and metal inserts for my prints. With those I could make something more interesting than a plastic box.

It took me two days, and I did a few things for the first time. This is how it went.

## What I used

- The Raspberry Pi 4, with [Batocera](https://batocera.org/)
- A 40 mm fan (5V)
- A 16 mm push button
- A 5 mm LED and a 220 Ω resistor
- M2.5 and M3 inserts, with their screws
- About 70 g of PLA filament

## The design

I made the 3D models with Claude. I used Opus 5.6, because it’s better at creating 3D designs.

I started with three ideas, and I picked the low one because it needs fewer parts and less filament.

![Renders of three ideas: a mini arcade, a cube with a smiling face and a low wedge](/blog/retro-console/concepts.webp)

This is the final design, with the real sizes:

[![Blueprint with the top, front and side views of the case, with sizes in millimetres](/blog/retro-console/blueprint.svg)](/blog/retro-console/blueprint.svg)

It has two parts. The Pi goes in the bottom. The fan and the button go in the lid.

[![Drawing with the button, the lid, the Raspberry Pi and the bottom separated from each other](/blog/retro-console/exploded.svg)](/blog/retro-console/exploded.svg)

## A small test first

I didn’t want to print the whole case and then find out that something didn’t fit. So I printed a small piece first, with holes of different sizes, and tried everything there.

![The white test piece, with the black button and the yellow LED in their holes](/blog/retro-console/fit-test.webp)

It was a good idea. The LED was a bit loose, so the final design got a holder for it.

## My first inserts

I used the same test piece to practise with the inserts. The first one went in well, and it was solid.

![The box of inserts, and the test piece with the first insert in place](/blog/retro-console/inserts.webp)

The smaller ones didn’t fit in the 3.3 mm hole I had planned, but they did in the 3.5 mm one. Better to learn that on a test piece than on the real case.

## Printing the case

I printed the bottom first, and the Pi fitted on the first try. It’s fixed with four screws, thanks to the inserts.

![The Raspberry Pi inside the black bottom part](/blog/retro-console/pi-in-case.webp)

The lid came next, in two colours. It took an hour and a half and it came out great, except for one of the thin strips between the USB ports, which broke.

## My first time soldering

I thought the button had screws for the cables. It didn’t, so it became my first soldering.

![Two small photos: the soldered button, and the LED with its resistor](/blog/retro-console/soldering.webp)

Then I did the LED, which also needs a resistor. I had to stop for a moment when I saw that its two legs have different sizes. The long one is the positive.

It’s not pretty, but it works.

## The button did nothing

I turned on the Pi, Batocera started, and the button did nothing. The soldering was fine. It was only missing a setting:

```sh
batocera-settings-set system.power.switch PIN56PUSH
```

The LED needed one too, in `/boot/config.txt`:

```ini
[all]
gpio=17=op,dh
```

After that, the button turned the console on and off, and the LED followed. Then I put everything in the case and closed it.

## What’s next

It works great, but there are things to improve in version 2:

- The fan keeps spinning until I unplug the console. A small transistor should fix it.
- The case only has two screws, both at the front. It needs more to feel solid.
- The strips between the USB ports are too thin. One broke.

I also want to take the design further and print cartridges that hold the USB drive with the games, like old consoles did.

The Pi is not in the drawer anymore, and now I know how to use inserts and solder.

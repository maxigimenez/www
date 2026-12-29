---
title: 'My Christmas Break Project: Giving an Old Raspberry Pi a New Life'
date: '2026-12-29'
excerpt: 'My Raspberry Pi 4 was sitting in a drawer for years. Over the Christmas break I gave it a new life, with a 3D printed case, a real power button and my first soldering.'
readingTime: '3 min read'
coverImage: 'retro-console/cover.webp'
coverAlt: 'The finished console on a table, with an orange lid, a fan, a black button and a pixel cat'
---

I had a Raspberry Pi 4 Model B sitting in a drawer for years, doing nothing.

This Christmas break I decided to turn it into a retro game console. I already had a 3D printer, a Bambu Lab P2S, and my girlfriend gave me two great gifts: tools for soldering, and metal inserts for my prints. With those I could make something more interesting than a plastic box.

It took me two days. These are the steps, in case you also have an old Pi in a drawer.

## What I used

- The Raspberry Pi 4, with [Batocera](https://batocera.org/)
- A 40 mm fan (5V)
- A 16 mm push button
- A 5 mm LED and a 220 Ω resistor
- M2.5 and M3 inserts, with their screws
- About 70 g of PLA filament

## 1. Design the case

I made the 3D models with Claude. I used Opus 5.6, because it’s better at creating 3D designs.

I started with three ideas, and I picked the low one because it needs fewer parts and less filament.

![Renders of three ideas: a mini arcade, a cube with a smiling face and a low wedge](/blog/retro-console/concepts.webp)

This is the final design, with the real sizes:

[![Blueprint with the top, front and side views of the case, with sizes in millimetres](/blog/retro-console/blueprint.svg)](/blog/retro-console/blueprint.svg)

It has two parts. The Pi goes in the bottom. The fan and the button go in the lid.

[![Drawing with the button, the lid, the Raspberry Pi and the bottom separated from each other](/blog/retro-console/exploded.svg)](/blog/retro-console/exploded.svg)

## 2. Print a small test

Before the real case, I printed a small piece with holes of different sizes, to try the button, the LED and the inserts.

![The white test piece, with the black button and the yellow LED in their holes](/blog/retro-console/fit-test.webp)

These sizes worked for me: 16.2 mm for the button, 4.6 mm for the M3 inserts and 3.5 mm for the M2.5 ones. My first plan for the M2.5 was 3.3 mm, and it was too small.

## 3. Add the inserts

I set the iron to 210 °C, put the insert on the hole and let it go down slowly, almost without pushing.

![The box of inserts, and the test piece with the first insert in place](/blog/retro-console/inserts.webp)

## 4. Print the case

I printed the bottom first, to check that the Pi fits. It has four inserts, so the Pi is fixed with real screws.

![The Raspberry Pi inside the black bottom part](/blog/retro-console/pi-in-case.webp)

The lid took an hour and a half, in two colours. No supports needed.

## 5. Solder the button and the LED

This was my first time soldering, with the iron at 350 °C. The button needs two cables. The LED needs two cables and the resistor, which goes on the long leg.

![Two small photos: the soldered button, and the LED with its resistor](/blog/retro-console/soldering.webp)

It’s not pretty, but it works. I covered the metal with tape, and connected the cables with the Pi unplugged:

- **Button:** pins 5 and 6
- **LED:** pin 11 for the long leg, pin 9 for the short one

## 6. Turn them on

The button did nothing at first, because Batocera needs to know it’s there. I connected to the Pi with SSH and ran this:

```sh
batocera-settings-set system.power.switch PIN56PUSH
```

For the LED, I added this at the end of `/boot/config.txt`:

```ini
[all]
gpio=17=op,dh
```

After a restart, the button turns the console on and off, and the LED shows when it’s on.

## 7. Close the case

The fan goes under the lid with four M3 × 16 screws and nuts, blowing air towards the Pi. The button has its own nut.

Then I closed the case with two M3 × 20 screws from below.

## What’s next

It works great, but there are things to improve in version 2:

- The fan keeps spinning until I unplug the console. A small transistor should fix it.
- The case only has two screws, both at the front. It needs more to feel solid.
- The strips between the USB ports are too thin. One broke.

I also want to take the design further and print cartridges that hold the USB drive with the games, like old consoles did.

The Pi is not in the drawer anymore, and now I know how to use inserts and solder.

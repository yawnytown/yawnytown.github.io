---
title: How it was made
---
The ideas, the direction and the original music are mine. Claude (Opus 5.6) wrote all the code and did most of the drawing. There are no image generators anywhere: the village is all 3D models, and the ink and pencil are drawn on top by code while you play.

## Picking the look

I didn’t start by describing a style. I asked for the same village in nine looks, then picked between two at a time until they were all in order.

![The same village in nine looks: glossy toy, clay, felt, storybook toy, watercolor, ink and wash, painted paper, pastel and colored pencil](PICS/looks.webp)

I thought I wanted watercolor and it came last. Ink and wash won, with colored pencil second. So I got a second round with mixes of the ones I liked, and ink over pencil won that one.

![The same village in ink over pencil](PICS/made-ink.webp)

## The models

Most of the models come from Blender, but nobody modelled them by hand. Claude writes Python scripts, and Blender runs them without even opening its window. A deer is a short script: a few tubes and balls, where the legs bend, which part is which color. To get a fox you start from the dog and change some numbers.

There are more than 1,800 models now, counting all the variants. The houses you stack and the trees are built by code right in the browser, because they have to change while you build.

The models have no textures. Each part only carries a number that says which color it is, from one list shared by the whole game.

## From a model to a drawing

This is the same corner of a village, one layer at a time. The game does all of this again for every frame, with three.js and a shader (a small program that runs on the graphics card).

**1. The shapes.** Only the models, the light and the shadows.

![A cottage, a well, a cow, a cat and two villagers as plain grey shapes](PICS/step1.webp)

**2. The colors.** Flat, straight from the list.

![The same scene in flat colors, without shadows](PICS/step2.webp)

**3. The ink.** The code looks for places where one thing ends and another begins, or where a surface bends sharply, and puts a line there. It does it twice, with a wobble, and the two lines never quite agree. That’s most of what makes it look drawn by a hand.

![The same scene with only the ink lines on paper](PICS/step3.webp)

**4. The pencil.** Strokes in the color of each thing, and a second darker layer going another way where there’s shadow. Some paper is left showing, and the color doesn’t always reach the line.

![The same scene colored in with pencil, without ink lines](PICS/step4.webp)

**5. Together.**

![The finished scene, ink over pencil](PICS/step5.webp)

## Keeping the strokes still

In the first versions the pencil strokes slid around every time you turned the camera.

![An early version: the strokes on the same roof change when the camera turns](PICS/made-turn.webp)

The fix was to attach them to the things and not to the screen. The strokes on a roof now belong to that roof, and so does the wobble of the line. When you zoom in they get finer, little by little.

## Keeping it consistent

Because the drawing happens at the end, a new model gets the same ink and pencil as everything else without doing anything. It only has to use colors from the list.

Buttons and icons don’t get this for free. If I don’t repeat "hand drawn" every time, they come out looking like vectors.

## Working with Claude

- I ask for options and pick, even when I think I know what I want.
- Then I play and write down everything that bothers me, with screenshots. I don’t try to write perfect prompts, I just say what I don’t like and what I’d want instead.
- Every part of the game has its own chat (weather, music, animals and so on), otherwise they step on each other.
- Decisions and things I like or don’t like go in a set of notes, so I don’t have to say them again.

## What went wrong

- The first villagers were all super quirky and the writing tried way too hard. I had it rewritten more normal and it’s much better.
- Claude loves putting little explanations under every setting. I keep taking them out.
- The child’s room was made of toy plastic for a while. It was a good idea that looked bad, so now it’s soft watercolor and pastel and stays in the background.
- Drawing everything again for every frame is heavy. It needs a decent computer, and phones are still slow.

And one time everything came out black.

![The village with every house and tree filled in black](PICS/made-black.webp)

Everything made by other people, from the recordings to the lettering, is in [With thanks to](THANKS).

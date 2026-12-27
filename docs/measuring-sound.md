# Measuring the sound of a cabinet

A microphone, an audio interface and a free program show how loud a cabinet plays at each frequency. The program compares
the test signal with what the microphone hears. Size and weight have [a page of their own](../sdwa5-3d/docs/measuring.md).

## What it takes

- **Measurement microphone** with a stand and its calibration file
- **Audio interface** with two inputs, two outputs and 48 V for the microphone
- **Cable from output 2 to input 2**, which tells the program what was played
- **[Open Sound Meter](https://opensoundmeter.com/)**, free software for Windows, macOS and Linux

## Set-up

![Cables of a measurement. Output 1 feeds the amplifier and the cabinet, output 2 leads straight back to input 2, and the microphone feeds input 1](assets/measuring/setup.svg)

1. Place the cabinet outdoors and away from walls if you can, because a room adds peaks and dips of its own to the bass.
2. Put the microphone on the axis of the cabinet, 1 m in front of it.
3. Connect output 1 to the amplifier, output 2 to input 2 and the microphone to input 1.
4. Turn the amplifier down before you switch it on.

## Measurement

1. In the generator, choose the signal "Pink" and send it to outputs 1 and 2.
2. In the measurement, choose input 1 as "M" and input 2 as "R", and open the calibration file of the microphone.
3. Start the generator and turn the amplifier up until the microphone is well above the noise of the place. Stay at a
   moderate level, because the noise also holds notes below the tuning of the cabinet, where
   [its cone moves freely](sound-reinforcement/14-loudspeakers.md#how-loudspeakers-fail).
4. Click the estimated delay to apply it. It covers the way of the sound to the microphone, 2.9 ms for 1 m, and the
   delay of the devices.
5. Switch the averaging on, wait until the curve stands still, and store it.

## Reading the curve

- **Magnitude** is the level at each frequency.
- **Coherence** tells how much of what the microphone hears comes from the test signal. Where it is low, the curve does
  not count.
- **One place in a room** can move the bass below 300 Hz by several dB. Cabinets compare well only on the same spot.

![Level of the SKRAM, the Achenbach 18 and the Flexy at 1 m](https://sdwa5.org/docs/dsp/speakers/skram-level.svg)

These are three of our subwoofers. 0 dB is each curve's own mean from 40 to 125 Hz.

## How our graphs were made

SdWa5 measures with its own command, [`sdwa5-dsp:measure`](../sdwa5-dsp/docs/automation.md#measurements-sdwa5-dspmeasure),
which plays the test noise of our DSP. The steps above follow the documentation of Open Sound Meter, and nobody at SdWa5 has
run them with that program yet.

For the graph above, one cabinet of each type played pink noise for 10 s indoors on 2026-09-29, with the microphone about
1 m in front of it. The curves are the levels at the microphone in third octaves. The measurements page has
[the set-up](https://sdwa5.org/docs/dsp/measurements.html#setup-of-the-speaker-test) and
[the numbers](https://sdwa5.org/docs/dsp/measurements.html#s2-subs).

## More

- [Chapter 16](sound-reinforcement/16-measurement.md) of the handbook explains the analyzers and where a microphone
  stands. It also shows what [the impedance curve](sound-reinforcement/16-measurement.md#the-impedance-curve) says about
  a box.
- [Chapter 20](sound-reinforcement/20-system-design-and-tuning.md) tunes a whole system with these measurements.

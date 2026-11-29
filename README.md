# Nano Cortex Editor (unofficial)

A desktop editor for the **Neural DSP Nano Cortex**. It talks to the pedal over Bluetooth and shows the whole preset
on one screen: the signal chain, the capture and the cab, the gate and all five effects with every control. It runs
in the browser (Chrome, Edge) or as a Mac app.

![The editor's main screen](docs/screenshot.png)

**Open it:** **https://drd85.github.io/nano-cortex-editor/** (Chrome or Edge) · **Mac app:** [Releases](../../releases) ·
**Deutsch:** [Kurzanleitung auf Deutsch](README.de.md) · **Details:** [the manual](docs/manual.md)

> **Unofficial community project.** Not affiliated with, endorsed by or supported by Neural DSP.
> "Nano Cortex", "Quad Cortex" and "Neural DSP" are trademarks of Neural DSP Technologies.
> The editor writes to your device. Use it at your own risk and keep backups of your presets
> (for example with the official Cortex Cloud app).
>
> The whole project is done with the help of Claude Code.

**Contents:** [What it does](#what-it-does) · [Get started](#get-started) · [How to use it](#how-to-use-it) ·
[With a USB cable](#with-a-usb-cable-level-spectrum-monitor-jam-tracks) ·
[The projects around it](#the-projects-around-it) · [More](#more) · [Build the Mac app](#build-the-mac-app)

## What it does

- **The whole preset at a glance** – signal chain, capture, cab, gate and five effects, every control live
- **Presets** – switch, rename, save, copy to another slot, export and import as files, compare with **A/B**
- **Effects** – every model of the Nano (NanOS 2.3.0 included), named **FX presets**, an **info page** with
  starting points and players' sounds, and the **focus view**: one effect on a pad with a sound in each corner
- **Captures and cabs** – the 25 slots and the whole library on the Nano, with search and filters; listen before
  you load; choose a cab's mic and its position
- **EQ view** – the EQ models as a curve with points to drag
- **Three views** – every block as a card, the chain as a pedalboard, or a small window with one block
- **Tuner, expression pedal, the Nano's footswitches, tempo and metronome**
- **MIDI Learn** for any MIDI controller, and a bank export for the Morningstar MC6 Pro
- **With a USB-C cable (Mac app):** output level, **Auto level**, a spectrum behind the EQ, a monitor output and
  a backing-track player that plays every track at the same loudness
- **Shared presets** from other players, each checked against the captures on your Nano
- **Neural Capture (V1)**, guided step by step

## Get started

| | How |
|---|---|
| **In the browser** | Open **https://drd85.github.io/nano-cortex-editor/** in **Chrome** or **Edge** (macOS, Windows, ChromeOS, Android) |
| **As a Mac app** | Download the zip from [Releases](../../releases), unzip it and move **Nano Cortex Editor.app** to *Applications*. On the first start, right-click it and choose **Open** (the app is not signed with an Apple Developer ID) |
| **On an iPhone or iPad** | The **Bluefy** browser (Safari has no Web Bluetooth) |

1. Switch the Nano on. Close the Cortex Cloud app, also on your phone: the Nano takes one Bluetooth connection
   at a time.
2. Click **Connect** and choose your Nano Cortex. Its name must contain "Nano Cortex".
3. The editor reads the presets and shows the one that is loaded. Everything you change is heard at once;
   **Save** stores it in the preset.

<details>
<summary><b>The Nano is not in the list, or the browser does not connect</b></summary>

| Browser | |
|---|---|
| Chrome, Edge | works |
| Brave | works after enabling Web Bluetooth: `brave://flags` → **Web Bluetooth API** → *Enabled*, relaunch; if Connect still does nothing, turn the Shields off for the editor page |
| Safari, Firefox | no Web Bluetooth – not possible |

- While something else holds the Nano's connection (Cortex Cloud, a Nano Cortex Controller board), the Nano is
  missing from the browser's list. Close the other app, wait about ten seconds and try again. If it still does not
  appear, switch the Nano off and on.
- **Connect** first tries the Nano it was connected to last. After **Disconnect** it opens the list again.
- Mac app: if macOS says the app is damaged, run `xattr -cr "/Applications/Nano Cortex Editor.app"` once in
  Terminal. macOS asks for Bluetooth access at the first connection.
- Mac app: zoom with **⌘ +**, **⌘ −** and **⌘ 0**. The window has no title bar; the editor's top bar moves it.

</details>

## How to use it

### The main screen

![The main screen with numbers](docs/guide-main.png)

1. **Preset**: the arrows step through the presets, the list chooses one. Its last entry copies the loaded preset
   to another slot. A dot marks unsaved changes
2. **Save** (turns green when there is something to save) and **rename**
3. **A | B**: [compare](#ab-compare) your changes with the settings you started from
4. **Tuner**, **expression pedal**, the **Nano's footswitches**, **MIDI** and the **jam tracks** – hover an icon
   for its name
5. **Connect** shows the connection. **…** holds the rest: views, preset files, shared presets, the capture
   organiser, a new Neural Capture, refresh, keyboard shortcuts, the log
6. The **signal chain**, as on the Quad Cortex: Gate → Pre FX 1–2 → Capture → Cab → Post FX 1–3
7. **IN** and **OUT** are switches: they mute the Nano's guitar input and output
8. **Meter**: the Nano's output level (Mac app with a USB-C cable). A click opens the large meter with **Auto level**
9. **Capture**: the slot or a capture from the library, its switch, and Gain, Bass, Mid, Treble, Level and Volume
10. **Cab / IR**: the slot or library entry, level, high pass and low pass; for factory cabs the mic and its place
11. **Gate**
12. One **card per effect**: the symbol opens the [focus view](#focus-view-and-effect-info), **i** the effect's
    info, the switch turns it on or off
13. The effect's **model**
14. **FX presets**: named settings of this model. **+** saves the settings as they are as a new favourite, **All presets** lists them,
    **ORIG** goes back to what was read from the Nano. Up to four favourites sit here as buttons
15. The **controls**. Drag a slider, scroll over it, or click the number to type a value

### The signal chain

<img src="docs/chain.gif" alt="Signal chain: click a block, double-click to switch it, click IN to mute" width="800">

Every block has its colour: **filled** when it is on, **outlined** when it is off, dashed when the slot is empty.
A **click** on a block makes its card light up below, so you find it at once. A **double-click** switches the block
on or off. **IN** and **OUT** at the two ends mute the guitar input and the guitar output; the Nano keeps these two
settings, also after the editor is closed.

### Sliders, knobs and the three views

<img src="docs/views.gif" alt="Views: sliders, knobs, pedal view, minimal view" width="800">

**…** chooses how the editor looks, and remembers it:

- **Sliders or knobs** – the same controls, as bars filled by their value or as round knobs
- **Full view** – every block as a card (the pictures above)
- **Pedal view** – the chain as a pedalboard. Click a pedal for its controls, double-click switches it
- **Minimal view** – a small window with the chain and the block you click. The Mac app shrinks its window for it

<table>
<tr>
<td width="56%"><img src="docs/pedal-view.png" alt="Pedal view"></td>
<td width="44%"><img src="docs/minimal-view.png" alt="Minimal view"></td>
</tr>
</table>

### Focus view and effect info

<img src="docs/focus.gif" alt="Focus view: drag the lens between four sounds" width="760">

Click an effect's **symbol**: the effect fills a pad with a sound in each corner. Drag the lens and the controls
move between the four sounds; the centre is the effect as it was when you opened the view. **▾** on a corner puts
another sound there: a starting point, a player's sound, or the settings as they are now.

<table>
<tr>
<td width="55%"><img src="docs/effect-info.png" alt="Effect info: based on, starting points, players' sounds"></td>
<td>

**i** on an effect's card opens its info: what the model does and – where Neural DSP names it – the original it is
based on, **starting points** and **players' sounds** to set with **Apply**, and tips for its controls.

The players' sounds follow documented rigs; each note says where a setting comes from. Names of players, bands and
products only say what a setting is modelled on: no affiliation or endorsement.

</td>
</tr>
</table>

### A/B compare

<img src="docs/ab.gif" alt="A/B: remember A, change, switch between A and B" width="800">

Click **A | B** (or press **A**): the settings as they are now are remembered as A. Change what you like, then switch
between **A** and your changes **B** to hear the difference. It covers the capture and its volume, the cab, the gate
and all five effects with their models. **Save** keeps the side you hear, **×** ends the compare.

### EQ view

<img src="docs/eq.gif" alt="EQ view: drag a point for gain and frequency" width="760">

The Nano's EQ models (Parametric 3, Graphic 9, Low-High Cut) show a curve in place of rows of knobs: small in the
card, large after a click. **Drag** a point for frequency and gain, **scroll** over it for Q or the slope,
**double-click** switches a band or sets a fader back to 0 dB. With a USB-C cable the Mac app draws the spectrum of
the Nano's sound behind the curve. More: [manual](docs/manual.md#eq-view).

### Captures, cabs and the Nano's footswitches

<table>
<tr>
<td width="58%"><img src="docs/capture-library.png" alt="Capture library with filters"></td>
<td width="42%"><img src="docs/footswitches.png" alt="The Nano's footswitches 1A, 1B, 2A, 2B"></td>
</tr>
<tr>
<td>

**Capture library** (the shelf icon in the Capture card): everything on the Nano, with search and filters for
source, Neural Capture version, type and tags. **▶** plays a capture without loading it; a click loads it into a
slot of your choice. The cab's library works the same way. **Organize…** shows all slots and the library together:
swap slots, load, delete what you do not need.

</td>
<td>

**Footswitches of the Nano** (the footswitch icon): which preset each of **1A, 1B, 2A, 2B** calls up. **This
preset** puts the loaded one on a slot. The change is stored on the Nano at once; the preset list shows the slot
beside the name.

</td>
</tr>
</table>

### Tuner, tempo and expression pedal

<table>
<tr>
<td width="40%"><img src="docs/tuner.png" alt="Tuner"></td>
<td>

- **Tuner** (or press **T**): note and cents, the reference pitch (400–480 Hz) and a mute for the output
- **Tempo and metronome** (NanOS 2.3.0): the tempo tile in the signal chain sets the tempo, for this preset or for
  all, and switches the Nano's metronome
- **Expression pedal**: what the pedal moves in this preset – Gain, Bass, Mid, Treble, Level, the gate or an
  effect's amount, each with its range – and how it switches an effect on (Heel-Toe, Switch, Stop)

</td>
</tr>
</table>

### Mouse and keyboard at a glance

| Do this | Where | What happens |
|---|---|---|
| **Click** | a block in the signal chain | its card lights up (pedal and minimal view: its controls show) |
| | an effect's symbol | the focus view |
| | **i** on a card | the effect's info, starting points and players' sounds |
| | the number of a control | type the value |
| | IN / OUT | mute the guitar input / output |
| | the small curve of an EQ | the large EQ view |
| **Double-click** | a block in the signal chain, a pedal | on / off |
| **Drag** | a slider or knob | change the value |
| **Scroll** | over a slider or knob | change the value in small steps |
| **Right-click** or **hold** | an FX preset button | save over it, rename, delete |
| **Drop** | a preset file on the window | import it into the current preset |
| **⌘S** | | save the preset (Ctrl instead of ⌘ on Windows) |
| **← →** | | previous / next preset |
| **A** · **T** · **Space** · **?** | | A/B · tuner · jam tracks play / pause · all shortcuts |
| **⌘E** · **⌘I** | | export / import a preset file |

## With a USB cable: level, spectrum, monitor, jam tracks

The Nano is also an audio interface over USB-C: channels 1/2 carry the dry guitar, **3/4 the sound with capture and
effects**. With the cable plugged in beside the Bluetooth connection, the **Mac app** can do more:

<table>
<tr>
<td width="50%"><img src="docs/output-level.png" alt="Output level and Auto level"></td>
<td width="50%"><img src="docs/jam-tracks.png" alt="Jam tracks"></td>
</tr>
<tr>
<td>

**Output level and Auto level** – peaks and loudness (LUFS) of the Nano's sound. Choose **Clean**, **Edge**,
**Drive**, **Fuzz** or **Lead**, press **Start** and play for four seconds: the capture volume is set so that the
preset lands on the loudness of its kind. [How the targets are made](docs/manual.md#output-level-and-auto-level)

</td>
<td>

**Jam tracks** – a player along the bottom of the window. Choose the folder with your backing tracks once: every
track is measured and played at one loudness, just below your presets. The files stay as they are.
[More](docs/manual.md#jam-tracks)

</td>
</tr>
</table>

- **Gain reduction** in a compressor's card: estimated from the Nano's sound and the compressor's knobs (the Nano
  does not report it)
- **Spectrum** behind the curve of the [EQ view](#eq-view)
- **Monitor** (under **…**): plays the Nano's USB sound through another audio device – an audio interface, speakers,
  headphones. [More](docs/manual.md#monitor)

A browser on the Mac opens the Nano's eight channels as stereo and only gets the dry channels 1/2, so these
functions need the Mac app.

## The projects around it

The editor is one of several projects for the Nano Cortex. They work on their own and together:

<table>
<tr>
<td width="42%"><a href="https://github.com/DrD85/nano-cortex-controller"><img src="https://raw.githubusercontent.com/DrD85/nano-cortex-controller/main/docs/images/photos/7inch-looper.jpg" alt="The Nano Cortex Controller's 7-inch board in looper mode"></a></td>
<td>

**[Nano Cortex Controller](https://github.com/DrD85/nano-cortex-controller)** – a touch screen with eight
footswitches for the Nano, on an ESP32 display board (7" or 4.3"): preset banks, scenes, an FX editor, a tuner;
the 7" board adds a looper, a drum machine and backing tracks.

- The editor can connect **through** the board: choose **Nano Cortex Controller** in the list (the Mac app picks
  it by itself). The status shows *Connected via controller*, and editor and board work at the same time
- The board's eight fields then appear below the editor: a click presses a footswitch, **···** on a field (or a
  right-click) sets what it does
- **…** → *Back up controller settings…* saves everything the board stores in one file, *Restore…* writes it
  back. The editor also keeps the last ten states by itself
- Your FX preset favourites are shared with the board (its four places per model), and the 4.3" board's
  footswitches work the editor's jam tracks in its looper mode
- Needs board firmware 1.2.0 or newer (backup: 1.13.0)

</td>
</tr>
</table>

![The controller's eight fields in the editor](docs/controller-strip.png)

| Project | What it is | With the editor |
|---|---|---|
| **[Nano Cortex Controller](https://github.com/DrD85/nano-cortex-controller)** | The hardware controller above: firmware, wiring and manual for both boards | the editor connects through it, backs it up and shows its footswitches |
| **[Nano Cortex Controller Web](https://github.com/DrD85/nano-cortex-controller-web)** | The 4.3" board's firmware in the browser – [try it](https://drd85.github.io/nano-cortex-controller-web/) without building a board | – |
| **[Jam Player](https://github.com/DrD85/jam-player)** | The editor's jam tracks as a program of its own (Mac), with the LUFS Meter built in | sends tracks and covers to the 7" board over Wi-Fi and fetches the loops saved there |
| **[LUFS Meter](https://github.com/DrD85/lufs-meter)** | The editor's output meter as a program of its own: says by how many dB a preset should be louder or quieter | the same targets as Auto level |

An iPhone app around this editor's page, **Nano Cortex Pocket** (Bluetooth from the app, the Nano's USB audio,
layouts for a foldable iPhone), exists but is not public yet.

## More

The [manual](docs/manual.md) has every function in detail:

- [Every function](docs/manual.md#every-function) – the full list
- [Output level and Auto level](docs/manual.md#output-level-and-auto-level) – the meter, the targets, Quiet and
  Rehearsal
- [Jam tracks](docs/manual.md#jam-tracks) – one level for all tracks, corrections by ear, footswitches
- [EQ view](docs/manual.md#eq-view) and [Monitor](docs/manual.md#monitor)
- [Shared presets](docs/manual.md#shared-presets) – load presets others have shared, share your own
- [Neural Capture (V1)](docs/manual.md#neural-capture-v1) – capture an amp, a cab or a pedal with the Nano
- [MIDI controller](docs/manual.md#midi-controller) and [Morningstar MC6 Pro](docs/manual.md#morningstar-mc6-pro)
- [Pedal pictures](docs/manual.md#pedal-pictures) – your own pictures beside the model choice
- [How it works](docs/manual.md#how-it-works) – the Bluetooth protocol in short

## Build the Mac app

Requires [Node.js](https://nodejs.org) on an Apple Silicon Mac, and the Swift compiler of Xcode or its command line
tools (`xcode-select --install`).

```bash
cd mac-app
./build.sh            # app for yourself, includes your pedal pictures from ../img if present
./build.sh --public   # release build without pedal pictures, plus a zip in ../release
```

The app is a small [Electron](https://www.electronjs.org) shell around `index.html` (Safari/WKWebView has no Web
Bluetooth), plus three small helpers written in Swift – the level meter, the monitor and the spectrum, for what a
page cannot do with the Nano's USB audio. It connects to the first Bluetooth device whose name contains "Nano" or
"Cortex": the Nano itself or the Nano Cortex Controller. The version in `mac-app/package.json` must match
`EDITOR_VERSION` in `index.html`; `build.sh` checks it. Tests without a Nano: `tests/run.sh` (headless Chrome).

## Credits

- [IBM Plex Sans](https://github.com/IBM/plex) by IBM (SIL Open Font License 1.1, `fonts/OFL-IBM-Plex-Sans.txt`) –
  the typeface of the editor (Latin subset, embedded unchanged in `index.html`)
- [rixrix/deskop-nano-cortex](https://github.com/rixrix/deskop-nano-cortex) (Apache-2.0): its protocol
  notes helped with the state dump layout and the preset-change acknowledgement.

The screenshots and GIFs show example presets. They are made from the editor's own page without a Nano.

## License

[MIT](LICENSE)

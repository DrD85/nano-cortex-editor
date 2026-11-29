# Nano Cortex Editor (inoffiziell)

Ein Editor für den **Neural DSP Nano Cortex**. Er spricht per Bluetooth mit dem Pedal und zeigt das ganze Preset
auf einem Bildschirm: Signalkette, Capture und Cab, Gate und alle fünf Effekte mit jedem Regler. Er läuft im
Browser (Chrome, Edge) oder als Mac-App. Die Oberfläche ist englisch.

![Der Hauptbildschirm des Editors](docs/screenshot.png)

**Öffnen:** **https://drd85.github.io/nano-cortex-editor/** (Chrome oder Edge) · **Mac-App:** [Releases](../../releases) ·
**English:** [README](README.md) · **Alle Details (englisch):** [Handbuch](docs/manual.md)

> **Inoffizielles Community-Projekt.** Keine Verbindung zu Neural DSP, nicht von Neural DSP unterstützt.
> „Nano Cortex“, „Quad Cortex“ und „Neural DSP“ sind Marken von Neural DSP Technologies.
> Der Editor schreibt auf dein Gerät. Die Nutzung erfolgt auf eigene Gefahr; sichere deine Presets vorher
> (zum Beispiel mit der offiziellen Cortex-Cloud-App).

## Loslegen

| | So geht es |
|---|---|
| **Im Browser** | **https://drd85.github.io/nano-cortex-editor/** in **Chrome** oder **Edge** öffnen (macOS, Windows, ChromeOS, Android) |
| **Als Mac-App** | Zip unter [Releases](../../releases) laden, entpacken, **Nano Cortex Editor.app** in *Programme* legen. Beim ersten Start per Rechtsklick → **Öffnen** starten (die App ist nicht signiert) |
| **Auf iPhone oder iPad** | Im Browser **Bluefy** (Safari kann kein Web Bluetooth) |

1. Nano einschalten. Die Cortex-Cloud-App schließen, auch auf dem Handy: Der Nano nimmt nur eine
   Bluetooth-Verbindung an.
2. **Connect** klicken und den Nano Cortex wählen. Sein Name muss „Nano Cortex“ enthalten.
3. Der Editor liest die Presets und zeigt das geladene. Jede Änderung hörst du sofort; **Save** speichert sie
   im Preset.

Taucht der Nano nicht in der Liste auf: die andere App schließen, etwa zehn Sekunden warten und noch einmal
versuchen, sonst den Nano aus- und einschalten. Safari und Firefox können kein Web Bluetooth; in Brave muss es
erst eingeschaltet werden (`brave://flags` → **Web Bluetooth API**).

## Bedienung

### Der Hauptbildschirm

![Der Hauptbildschirm mit Nummern](docs/guide-main.png)

1. **Preset**: Die Pfeile gehen durch die Presets, die Liste wählt eines. Ihr letzter Eintrag kopiert das
   geladene Preset auf einen anderen Platz. Ein Punkt zeigt ungespeicherte Änderungen
2. **Save** (wird grün, wenn es etwas zu speichern gibt) und **Umbenennen**
3. **A | B**: [Vergleich](#ab-vergleich) deiner Änderungen mit dem Ausgangsstand
4. **Tuner**, **Expression-Pedal**, die **Fußschalter des Nano**, **MIDI** und die **Jamtracks** – der Name
   erscheint, wenn die Maus über einem Symbol steht
5. **Connect** zeigt die Verbindung. Unter **…** liegt der Rest: Ansichten, Preset-Dateien, geteilte Presets,
   Captures ordnen, neues Neural Capture, Neu laden, Tastenkürzel, das Log
6. Die **Signalkette** wie am Quad Cortex: Gate → Pre FX 1–2 → Capture → Cab → Post FX 1–3
7. **IN** und **OUT** sind Schalter: Sie schalten den Gitarren-Eingang und -Ausgang des Nano stumm
8. **Meter**: der Ausgangspegel des Nano (Mac-App mit USB-C-Kabel). Ein Klick öffnet den großen Pegelmesser mit
   **Auto level**
9. **Capture**: Slot oder Capture aus der Library, Schalter, dazu Gain, Bass, Mid, Treble, Level und Volume
10. **Cab / IR**: Slot oder Library-Eintrag, Level, High Pass und Low Pass; bei Werks-Cabs Mikrofon und Position
11. **Gate**
12. Eine **Karte je Effekt**: Das Symbol öffnet die [Fokus-Ansicht](#fokus-ansicht-und-effekt-info), **i** die
    Infos zum Effekt, der Schalter schaltet ihn ein oder aus
13. Das **Modell** des Effekts
14. **FX-Presets**: benannte Einstellungen dieses Modells. **+** speichert den aktuellen Stand als Favorit,
    **All presets** listet alle, **ORIG** geht zurück zum Stand vom Nano. Bis zu vier Favoriten liegen hier als Knöpfe
15. Die **Regler**. Ziehen, mit dem Mausrad drehen oder auf die Zahl klicken und den Wert eintippen

### Die Signalkette

<img src="docs/chain.gif" alt="Signalkette: Block anklicken, Doppelklick schaltet, IN schaltet stumm" width="800">

Jeder Block hat seine Farbe: **gefüllt** = an, **umrandet** = aus, gestrichelt = leer. Ein **Klick** auf einen
Block lässt seine Karte unten aufleuchten. Ein **Doppelklick** schaltet den Block ein oder aus. **IN** und **OUT**
an den Enden schalten Gitarren-Eingang und -Ausgang stumm; der Nano merkt sich das, auch nach dem Schließen des
Editors.

### Schieberegler, Drehknöpfe und die drei Ansichten

<img src="docs/views.gif" alt="Ansichten: Schieberegler, Drehknöpfe, Pedal-Ansicht, Minimal-Ansicht" width="800">

Unter **…** wählst du, wie der Editor aussieht:

- **Schieberegler oder Drehknöpfe** (Knobs) – dieselben Regler, als gefüllte Balken oder runde Knöpfe
- **Full view** – jeder Block als Karte
- **Pedal view** – die Kette als Pedalboard. Ein Klick auf ein Pedal zeigt seine Regler, ein Doppelklick schaltet es
- **Minimal view** – ein kleines Fenster mit der Kette und dem angeklickten Block

### Fokus-Ansicht und Effekt-Info

<img src="docs/focus.gif" alt="Fokus-Ansicht: die Linse zwischen vier Sounds ziehen" width="760">

Ein Klick auf das **Symbol** eines Effekts: Der Effekt liegt auf einer Fläche mit einem Sound in jeder Ecke. Ziehst
du die Linse, wandern die Regler zwischen den vier Sounds; die Mitte ist der Effekt, wie er beim Öffnen war. **▾**
an einer Ecke legt einen anderen Sound dorthin.

**i** auf der Karte eines Effekts öffnet seine Infos: was das Modell macht, auf welchem Original es beruht (wo
Neural DSP es nennt), **Startpunkte** und **Sounds bekannter Spieler** zum Übernehmen mit **Apply** und Tipps zu
den Reglern. Namen von Spielern, Bands und Produkten sagen nur, woran sich eine Einstellung orientiert.

### A/B-Vergleich

<img src="docs/ab.gif" alt="A/B: A merken, ändern, zwischen A und B wechseln" width="800">

**A | B** klicken (oder Taste **A**): Der jetzige Stand wird als A gemerkt. Ändere, was du willst, und schalte dann
zwischen **A** und deinen Änderungen **B** hin und her. **Save** behält die Seite, die du gerade hörst, **×** beendet
den Vergleich.

### EQ-Ansicht

<img src="docs/eq.gif" alt="EQ-Ansicht: einen Punkt ziehen" width="760">

Die EQ-Modelle des Nano (Parametric 3, Graphic 9, Low-High Cut) zeigen eine Kurve statt Knopfreihen: klein in der
Karte, groß nach einem Klick. Einen Punkt **ziehen** ändert Frequenz und Gain, das **Mausrad** über dem Punkt Q oder
Flankensteilheit, ein **Doppelklick** schaltet ein Band oder setzt einen Fader auf 0 dB. Mit USB-C-Kabel zeichnet
die Mac-App das Spektrum des Nano-Tons hinter die Kurve.

### Captures, Cabs, Tuner, Fußschalter

<table>
<tr>
<td width="58%"><img src="docs/capture-library.png" alt="Capture-Library mit Filtern"></td>
<td width="42%"><img src="docs/footswitches.png" alt="Die Fußschalter des Nano: 1A, 1B, 2A, 2B"></td>
</tr>
</table>

- **Capture-Library** (Regal-Symbol in der Capture-Karte): alles auf dem Nano, mit Suche und Filtern. **▶** spielt
  ein Capture an, ohne es zu laden; ein Klick lädt es in einen Slot deiner Wahl. Die Cab-Library funktioniert genauso.
  **Organize…** zeigt alle Slots und die Library zusammen: Slots tauschen, laden, löschen
- **Fußschalter des Nano**: welches Preset **1A, 1B, 2A, 2B** aufrufen. **This preset** legt das geladene auf einen Platz
- **Tuner** (Taste **T**): Note und Cent, Referenzton (400–480 Hz), Stummschalten
- **Tempo und Metronom** (NanOS 2.3.0): die Tempo-Kachel in der Signalkette
- **Expression-Pedal**: was das Pedal in diesem Preset bewegt und wie es einen Effekt einschaltet

### Tastenkürzel

**⌘S** speichern · **← →** voriges / nächstes Preset · **A** A/B · **T** Tuner · **Leertaste** Jamtracks ·
**⌘E / ⌘I** Preset-Datei exportieren / importieren · **?** alle Kürzel (Strg statt ⌘ unter Windows)

## Mit USB-Kabel: Pegel, Spektrum, Monitor, Jamtracks

Der Nano ist über USB-C auch ein Audio-Interface: Kanäle 1/2 tragen die trockene Gitarre, **3/4 den Sound mit
Capture und Effekten**. Steckt das Kabel zusätzlich zur Bluetooth-Verbindung, kann die **Mac-App** mehr:

<table>
<tr>
<td width="50%"><img src="docs/output-level.png" alt="Ausgangspegel und Auto level"></td>
<td width="50%"><img src="docs/jam-tracks.png" alt="Jamtracks"></td>
</tr>
</table>

- **Ausgangspegel und Auto level**: **Clean**, **Edge**, **Drive**, **Fuzz** oder **Lead** wählen, **Start** drücken
  und vier Sekunden spielen – die Capture-Lautstärke wird so gestellt, dass das Preset die Lautheit seiner Art trifft
- **Jamtracks**: ein Player unten im Fenster. Ordner wählen, und jeder Track läuft gleich laut, knapp unter deinen
  Presets. Die Dateien bleiben unverändert
- **Gain Reduction** in der Karte eines Kompressors, **Spektrum** hinter der EQ-Kurve
- **Monitor** (unter **…**): spielt den USB-Ton des Nano über ein anderes Audiogerät ab

Ein Browser bekommt am Mac nur die trockenen Kanäle 1/2; diese Funktionen brauchen deshalb die Mac-App.

## Die Projekte drumherum

<table>
<tr>
<td width="42%"><a href="https://github.com/DrD85/nano-cortex-controller"><img src="https://raw.githubusercontent.com/DrD85/nano-cortex-controller/main/docs/images/photos/7inch-looper.jpg" alt="Das 7-Zoll-Board des Nano Cortex Controllers im Looper-Modus"></a></td>
<td>

**[Nano Cortex Controller](https://github.com/DrD85/nano-cortex-controller)** – ein Touchscreen mit acht
Fußschaltern für den Nano (7" oder 4,3"): Preset-Bänke, Scenes, FX-Editor, Tuner; das 7"-Board hat dazu Looper,
Drumcomputer und Backing-Tracks.

Der Editor kann sich **durch** das Board verbinden (in der Liste **Nano Cortex Controller** wählen), zeigt dann die
acht Felder des Boards unter dem Editor und sichert die Einstellungen des Boards in eine Datei.

</td>
</tr>
</table>

| Projekt | Was es ist |
|---|---|
| **[Nano Cortex Controller](https://github.com/DrD85/nano-cortex-controller)** | Der Hardware-Controller: Firmware, Verdrahtung und Anleitung für beide Boards |
| **[Nano Cortex Controller Web](https://github.com/DrD85/nano-cortex-controller-web)** | Die Firmware des 4,3"-Boards im Browser – [ausprobieren](https://drd85.github.io/nano-cortex-controller-web/), ohne ein Board zu bauen |
| **[Jam Player](https://github.com/DrD85/jam-player)** | Die Jamtracks des Editors als eigenes Programm (Mac), mit eingebautem LUFS Meter; schickt Tracks per WLAN ans 7"-Board |
| **[LUFS Meter](https://github.com/DrD85/lufs-meter)** | Der Pegelmesser des Editors als eigenes Programm: sagt, um wie viele dB ein Preset lauter oder leiser sein sollte |

## Mehr

Das [Handbuch](docs/manual.md) (englisch) beschreibt jede Funktion im Detail: Auto level und seine Zielwerte,
Jamtracks, EQ-Ansicht, Monitor, geteilte Presets, Neural Capture (V1), MIDI Learn, den Export für das Morningstar
MC6 Pro und eigene Pedalbilder. Wie die Mac-App gebaut wird, steht in der [englischen README](README.md#build-the-mac-app).

## Lizenz

[MIT](LICENSE)

<script>
// The controls' ranges are the Nano's own (the Quad Cortex's of the same model, MODEL_PARAM_META / PARAM_SKEW): the
// Nano's defaults, read on 2026-11-27 right after each model was loaded (0-1 by control), must show the QC's default
// values. Then: an own focus corner kept under the old ranges is moved once, and a frequency typed into the EQ view
// comes back as typed (the control's skew applies).
setTimeout(async () => {
  const out = []; const ok = (n, c) => out.push((c ? 'PASS ' : 'FAIL ') + n);
  writeC304 = async () => true;
  try {
    const all = {};
    for (const key of FX_SLOT_KEYS) for (const m of state.blocks[key].models) all[m.name] = all[m.name] || m;
    // [model, control, the Nano's 0-1, the QC's default in its unit]
    const DEFAULTS = [
    ["Legendary 87 (M)", "Input", 0.6875, -15.0],
    ["Legendary 87 (M)", "Attack", 1.0, 0.8],
    ["Legendary 87 (M)", "Release", 0.9414, 1.0],
    ["Legendary 87 (M)", "Makeup", 0.5417, 4.0],
    ["Legendary 87 (M)", "Mix", 1.0, 100.0],
    ["Legendary 87 (ST)", "Input", 0.6875, -15.0],
    ["Legendary 87 (ST)", "Attack", 1.0, 0.8],
    ["Legendary 87 (ST)", "Release", 0.9414, 1.0],
    ["Legendary 87 (ST)", "Makeup", 0.5417, 4.0],
    ["Legendary 87 (ST)", "Mix", 1.0, 100.0],
    ["Solid State Comp (M)", "Threshold", 0.1667, -40.0],
    ["Solid State Comp (M)", "Attack", 0.3378, 5.0],
    ["Solid State Comp (M)", "Release", 0.5872, 0.5],
    ["Solid State Comp (M)", "Makeup", 0.6458, 14.0],
    ["Solid State Comp (M)", "Mix", 1.0, 100.0],
    ["Solid State Comp (ST)", "Threshold", 0.1667, -40.0],
    ["Solid State Comp (ST)", "Attack", 0.3378, 5.0],
    ["Solid State Comp (ST)", "Release", 0.5872, 0.5],
    ["Solid State Comp (ST)", "Makeup", 0.6458, 14.0],
    ["Solid State Comp (ST)", "Mix", 1.0, 100.0],
    ["Low-High Cut", "HPF Freq", 0.0, 20.0],
    ["Low-High Cut", "LPF Freq", 0.9352, 16000.0],
    ["Low-High Cut", "Output", 0.5, 0.0],
    ["Transpose", "Mix", 1.0, 100.0],
    ["Transpose", "Semitones", 0.5, 0.0],
    ["Transpose", "Pitch Fine", 0.5, 0.0],
    ["Analog Delay", "Mix", 0.35, 35.0],
    ["Analog Delay", "Feedback", 0.25, 25.0],
    ["Analog Delay", "High Pass", 0.2916, 120.0],
    ["Analog Delay", "Low Pass", 0.2985, 3000.0],
    ["Analog Delay", "Delay Time", 0.5173, 500.0],
    ["Analog Delay", "Mod Rate", 0.1458, 0.5],
    ["Analog Delay", "Mod Depth", 0.1, 10.0],
    ["Analog Delay", "Width", 0.6, 60.0],
    ["Analog Delay", "Drive", 0.5, 50.0],
    ["Room", "Decay", 0.6387, 1.0],
    ["Room", "Pre Delay", 0.2498, 10.0],
    ["Room", "High Pass", 0.2146, 80.0],
    ["Room", "Low Pass", 0.6311, 6000.0],
    ["Room", "Mix", 0.35, 35.0],
    ["VCA Comp (M)", "Threshold", 0.2778, -40.0],
    ["VCA Comp (M)", "Ratio", 0.4353, 4.0],
    ["VCA Comp (M)", "Attack", 0.1467, 15.0],
    ["VCA Comp (M)", "Release", 0.4898, 400.0],
    ["VCA Comp (M)", "Makeup", 0.5833, 8.0],
    ["VCA Comp (M)", "Mix", 1.0, 100.0],
    ["VCA Comp (ST)", "Threshold", 0.2778, -40.0],
    ["VCA Comp (ST)", "Ratio", 0.4353, 4.0],
    ["VCA Comp (ST)", "Attack", 0.1467, 15.0],
    ["VCA Comp (ST)", "Release", 0.4898, 400.0],
    ["VCA Comp (ST)", "Makeup", 0.5833, 8.0],
    ["VCA Comp (ST)", "Mix", 1.0, 100.0],
    ["Graphic 9", "HPF", 0.0, 19.0],
    ["Graphic 9", "65Hz", 0.5, 0.0],
    ["Graphic 9", "125Hz", 0.5, 0.0],
    ["Graphic 9", "250Hz", 0.5, 0.0],
    ["Graphic 9", "500hz", 0.5, 0.0],
    ["Graphic 9", "1kHz", 0.5, 0.0],
    ["Graphic 9", "2kHz", 0.5, 0.0],
    ["Graphic 9", "4kHz", 0.5, 0.0],
    ["Graphic 9", "8kHz", 0.5, 0.0],
    ["Graphic 9", "16kHz", 0.5, 0.0],
    ["Graphic 9", "LPF", 1.0, 20001.0],
    ["Graphic 9", "Output", 0.5, 0.0],
    ["Mind Hall", "Mix", 0.35, 35.0],
    ["Mind Hall", "Decay", 0.7, 70.0],
    ["Mind Hall", "Pre Delay", 0.5445, 60.0],
    ["Mind Hall", "High Pass", 0.4804, 200.0],
    ["Mind Hall", "Low Pass", 0.4532, 3100.0],
    ["Mind Hall", "Damping", 0.5, 50.0],
    ["Tremolo", "Rate", 0.4313, 5.0],
    ["Tremolo", "Depth", 0.5, 50.0],
    ["Tremolo", "Duty Cycle", 0.5, 0.0],
    ["Tremolo", "Width", 0.0, 0.0],
    ["Tremolo", "Smoothing", 0.0, 0.0],
    ["Tremolo", "Fade In", 0.3805, 1000.0],
    ["Tremolo", "Fade Out", 0.3805, 1000.0],
    ["Tremolo", "Boost", 0.0, 0.0],
    ["Digital Delay (ST)", "Mix", 0.5, 50.0],
    ["Digital Delay (ST)", "Feedback", 0.25, 25.0],
    ["Digital Delay (ST)", "High Pass", 0.2916, 120.0],
    ["Digital Delay (ST)", "Low Pass", 0.2985, 3000.0],
    ["Digital Delay (ST)", "Delay Time", 0.2234, 500.0],
    ["Digital Delay (ST)", "Mod Rate", 0.1458, 0.5],
    ["Digital Delay (ST)", "Mod Depth", 0.4, 40.0],
    ["Digital Delay (ST)", "Width", 0.6, 60.0],
    ["Digital Delay (ST)", "Dyn Depth", 0.3413, 10.0],
    ["Digital Delay (ST)", "Threshold", 0.7455, -24.0],
    ["Digital Delay (ST)", "Attack", 0.2505, 200.0],
    ["Digital Delay (ST)", "Release", 0.4349, 500.0],
    ["Digital Delay (ST)", "Knee", 0.1579, 4.0],
    ["Digital Delay (ST)", "Feedback Depth", 0.8, 80.0],
    ["Dual Delay", "Mix", 0.5, 50.0],
    ["Dual Delay", "Delay Time L", 0.2234, 500.0],
    ["Dual Delay", "Feedback L", 0.25, 25.0],
    ["Dual Delay", "X-Feedback", 0.0, 0.0],
    ["Dual Delay", "Delay Time R", 0.2741, 700.0],
    ["Dual Delay", "Feedback R", 0.25, 25.0],
    ["Dual Delay", "High Pass", 0.2916, 120.0],
    ["Dual Delay", "Low Pass", 0.2985, 3000.0],
    ["Dual Delay", "Mod Rate", 0.1458, 0.5],
    ["Dual Delay", "Mod Depth", 0.4, 40.0],
    ["Dual Delay", "Dyn Depth", 0.3413, 10.0],
    ["Dual Delay", "Threshold", 0.7455, -24.0],
    ["Dual Delay", "Attack", 0.2505, 200.0],
    ["Dual Delay", "Release", 0.4349, 500.0],
    ["Dual Delay", "Knee", 0.1579, 4.0],
    ["Dual Delay", "Feedback Depth", 0.8, 80.0],
    ["Dual Reverse Delay", "Mix", 0.5, 50.0],
    ["Dual Reverse Delay", "Delay Time L", 0.2811, 500.0],
    ["Dual Reverse Delay", "Feedback L", 0.25, 25.0],
    ["Dual Reverse Delay", "X-Feedback", 0.0, 0.0],
    ["Dual Reverse Delay", "Delay Time R", 0.3464, 700.0],
    ["Dual Reverse Delay", "Feedback R", 0.25, 25.0],
    ["Dual Reverse Delay", "Overlap", 0.2, 20.0],
    ["Dual Reverse Delay", "Trig Threshold", 0.4, -24.0],
    ["Dual Reverse Delay", "Dyn Depth", 0.3413, 10.0],
    ["Dual Reverse Delay", "Threshold", 0.7455, -24.0],
    ["Dual Reverse Delay", "Attack", 0.2505, 200.0],
    ["Dual Reverse Delay", "Release", 0.4349, 500.0],
    ["Dual Reverse Delay", "Knee", 0.1579, 4.0],
    ["Dual Reverse Delay", "Feedback Depth", 0.8, 80.0],
    ["Dual Reverse Delay", "High Pass", 0.2146, 80.0],
    ["Dual Reverse Delay", "Low Pass", 0.8678, 16000.0],
    ["Circular Delay", "Mix", 0.5, 50.0],
    ["Circular Delay", "Delay Time", 0.4364, 888.0],
    ["Circular Delay", "Feedback", 0.3158, 30.0],
    ["Circular Delay", "Diffusion", 0.42, 42.0],
    ["Circular Delay", "High Pass", 0.0, 20.0],
    ["Circular Delay", "Low Pass", 1.0, 20000.0],
    ["Circular Delay", "Mod Rate", 0.4048, 0.5],
    ["Circular Delay", "Mod Depth", 0.0, 0.0],
    ["Parametric 3", "1 Gain", 0.5, 0.0],
    ["Parametric 3", "1 Freq", 0.2071, 125.0],
    ["Parametric 3", "1 Q", 0.0613, 0.707],
    ["Parametric 3", "2 Gain", 0.5, 0.0],
    ["Parametric 3", "2 Freq", 0.4048, 1000.0],
    ["Parametric 3", "2 Q", 0.0613, 0.707],
    ["Parametric 3", "3 Gain", 0.5, 0.0],
    ["Parametric 3", "3 Freq", 0.6163, 4000.0],
    ["Parametric 3", "3 Q", 0.0613, 0.707],
    ["Parametric 3", "Output", 0.5, 0.0],
    ["Envelope Filter", "Sens", 0.3704, 20.0],
    ["Envelope Filter", "Attack", 0.0101, 20.0],
    ["Envelope Filter", "Decay", 0.2424, 250.0],
    ["Envelope Filter", "LP/BP/HP", 0.5, 0.0],
    ["Envelope Filter", "Level", 0.6019, 3.0],
    ["Envelope Filter", "Freq", 0.1751, 50.0],
    ["Envelope Filter", "Freq Depth", 0.675, 3500.0],
    ["Envelope Filter", "Reso", 0.9274, 8.0],
    ["Envelope Filter", "Mix", 1.0, 100.0],
    ["Love Meat", "Sensitivity", 1.0, 10.0],
    ["Love Meat", "Attack", 0.16, 1.6],
    ["Love Meat", "Decay", 0.4, 4.0],
    ["Love Meat", "Color", 1.0, 10.0],
    ["Love Meat", "Intensity", 1.0, 10.0],
    ["Love Meat", "Blend", 1.0, 10.0],
    ["Love Meat", "Level", 0.5, 0.0],
    ["Blossom (ST)", "Mix", 0.7, 70.0],
    ["Blossom (ST)", "Decay", 0.5563, 5.0],
    ["Blossom (ST)", "Pre Delay", 0.0, 0.0],
    ["Blossom (ST)", "High Pass", 0.4699, 200.0],
    ["Blossom (ST)", "Low Pass", 0.3078, 2800.0],
    ["Blossom (ST)", "E.R. Length", 1.0, 100.0],
    ["Blossom (ST)", "Diffusion", 1.0, 100.0],
    ["Blossom (ST)", "Bass", 0.505, 0.0],
    ["Blossom (ST)", "Treble", 0.3275, -3.0],
    ["Blossom (ST)", "Ducking", 0.0, 0.0],
    ["Blossom (ST)", "Modulation", 0.5, 50.0],
    ["Shimmer", "Mix", 0.35, 35.0],
    ["Shimmer", "Decay", 0.4353, 8.0],
    ["Shimmer", "Brightness", 0.5, 50.0],
    ["Shimmer", "Feedback", 0.4, 40.0],
    ["Shimmer", "Pitch", 0.75, 12.0],
    ["Shimmer", "Pre Delay", 0.2034, 15.0],
    ["Shimmer", "Damping", 0.5, 50.0],
    ["Shimmer", "High Pass", 0.2146, 80.0],
    ["Shimmer", "Rand Pitch", 0.2903, 11.0],
    ["Shimmer", "Mod Speed", 0.4299, 1.3],
    ["Shimmer", "Mod Depth", 0.1, 10.0],
    ["Hall", "Decay", 0.5173, 4.0],
    ["Hall", "Pre Delay", 0.3714, 20.0],
    ["Hall", "High Pass", 0.2146, 80.0],
    ["Hall", "Low Pass", 0.6311, 6000.0],
    ["Hall", "Mix", 0.35, 35.0],
    ["Ambience", "Pre Delay", 0.1657, 5.0],
    ["Ambience", "High Pass", 0.2146, 80.0],
    ["Ambience", "Low Pass", 0.6311, 6000.0],
    ["Ambience", "Mix", 0.35, 35.0],
    ["Cave", "Decay", 0.3807, 8.0],
    ["Cave", "Pre Delay", 0.5745, 80.0],
    ["Cave", "Damping", 0.5, 50.0],
    ["Cave", "High Pass", 0.2146, 80.0],
    ["Cave", "Low Pass", 0.8226, 6000.0],
    ["Cave", "Mix", 0.35, 35.0],
    ["Modulated", "Decay", 0.5173, 4.0],
    ["Modulated", "Pre Delay", 0.2443, 20.0],
    ["Modulated", "Mod Speed", 0.4081, 1.2],
    ["Modulated", "Mod Depth", 0.4, 40.0],
    ["Modulated", "High Pass", 0.2146, 80.0],
    ["Modulated", "Low Pass", 0.6311, 6000.0],
    ["Modulated", "Mix", 0.35, 35.0]
    ];
    const bad = [];
    for (const [model, control, n, want] of DEFAULTS) {
      const p = all[model] && all[model].params.find(x => x.name === control);
      if (!p) { bad.push(model + ' / ' + control + ': not there'); continue; }
      const got = normalizedToParamValue(p, n), tol = Math.max(p.meta.step || 0.1, Math.abs(want) * 0.005) + 1e-9;
      if (Math.abs(got - want) > tol) bad.push(model + ' / ' + control + ': ' + n + ' shows ' + got + ', the Nano has ' + want);
    }
    ok('the Nano\'s defaults of ' + DEFAULTS.length + ' controls show the QC\'s values' + (bad.length ? ': ' + bad.slice(0, 6).join('; ') : ''), bad.length === 0);
    const room = all['Room'].params.find(p => p.name === 'Pre Delay');
    ok('Room\'s Pre Delay 0.2498 reads 10.0 ms: ' + paramDisplayValue(Object.assign({}, room, { value: normalizedToParamValue(room, 0.2498) })),
      paramDisplayValue(Object.assign({}, room, { value: normalizedToParamValue(room, 0.2498) })) === '10.0 ms');
    const sync = all['Analog Delay'].params.find(p => p.name === 'Sync Note');
    ok('Analog Delay\'s Sync Note has the QC\'s 13 values, 0.5 = 1/4: ' + sync.meta.options[normalizedToParamValue(sync, 0.5)],
      sync.meta.options.length === 13 && sync.meta.options[normalizedToParamValue(sync, 0.5)] === '1/4');

    // every starting point, player's sound and corner lies inside its control's range
    const out_of = [];
    for (const m of Object.values(all)) {
      const lists = [(fxInfoOf(m.name) || {}).starts || [], fxArtistsOf(m.name), FOCUS_CORNERS[focusModelKey(m.name)] || []];
      for (const list of lists) for (const st of list) for (const [name, value] of Object.entries(st.values || {})) {
        const p = m.params.find(x => x.name.toLowerCase() === name.toLowerCase());
        if (p && p.meta.kind === 'range' && typeof value === 'number' && (value < p.meta.min - 1e-9 || value > p.meta.max + 1e-9)) out_of.push(m.name + ' / ' + st.name + ': ' + name + ' ' + value);
      }
    }
    ok('every starting point, player\'s sound and corner is inside its ranges' + (out_of.length ? ': ' + out_of.slice(0, 5).join('; ') : ''), out_of.length === 0);

    // an own corner kept before 2026-11-27 (Chief OD1's Level in per cent, Room's Pre Delay on 1-100 ms) is moved once
    localStorage.removeItem('nanoFocusCornersQC');
    localStorage.setItem('nanoFocusCorners', JSON.stringify({ 'Chief OD1': [{ name: 'Mine', values: { Gain: 2, Level: 70 } }, null, null, null],
      'Room': [null, { name: 'Small', values: { Mix: 30, 'Pre Delay': 25.7, Decay: 1 } }, null, null] }));
    const moved = focusOwn();
    const od1 = moved['Chief OD1'][0].values, rm = moved['Room'][1].values;
    ok('Chief OD1\'s Level 70 % becomes 7, Gain stays 2: ' + JSON.stringify(od1), od1.Level === 7 && od1.Gain === 2);
    ok('Room\'s Pre Delay 25.7 ms of 1-100 ms becomes its 0-1 on the real range (10.0 ms): ' + rm['Pre Delay'], Math.abs(rm['Pre Delay'] - 10) < 0.15 && rm.Mix === 30);
    ok('... and it is kept so: ' + localStorage.getItem('nanoFocusCornersQC'), JSON.parse(localStorage.getItem('nanoFocusCorners'))['Chief OD1'][0].values.Level === 7);
    ok('it is moved only once: ' + focusOwn()['Chief OD1'][0].values.Level, focusOwn()['Chief OD1'][0].values.Level === 7);
    localStorage.removeItem('nanoFocusCorners');

    // a frequency typed into an EQ block comes back as typed, also on a control with a skew (Low-High Cut's 0.3)
    const b = state.blocks.post2, cut = b.models.find(m => m.name === 'Low-High Cut');
    Object.assign(b, { model: cut.name, params: structuredClone(cut.params), on: true });
    const hpf = b.params.find(p => p.name === 'HPF Freq');
    const askWas = askText;
    askText = async () => '1000';
    await eqView.typeFrequency('post2', hpf);
    askText = askWas;
    const hz = eqView.toHz(paramValueToNormalized(hpf), 20, 20000);
    ok('Low-High Cut: 1000 Hz typed comes back as ' + hz.toFixed(2) + ' Hz (' + eqView.frequencyText(hpf) + ')', Math.abs(hz - 1000) < 0.5);
  } catch (e) { out.push('ERROR ' + e.message); }
  document.title = out.join(' | ');
}, 900);
</script>

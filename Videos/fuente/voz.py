"""Genera la narración con voz grave y ronca.
Uso:  python3 voz.py <modelo.onnx> <salida_dir> [clave ...]
1) Piper (TTS libre, sin internet) lee el texto de narracion.json con la voz es-carlfm.
2) ffmpeg baja el tono (rubberband) para que suene más grave.
3) numpy añade la "ronquera": una modulación lenta de amplitud (como la vibración irregular de unas cuerdas
   vocales gastadas), un poco de aire/soplo que sigue al volumen de la voz y una saturación suave.
4) ffmpeg ecualiza (más pecho, menos nasal), comprime, agrega una sala pequeña y normaliza a -16 LUFS."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
modelo, out = sys.argv[1], sys.argv[2]
textos = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'narracion.json'), encoding='utf-8'))
claves = sys.argv[3:] or list(textos)
os.makedirs(out, exist_ok=True)
SR = 44100
def leer(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; return x
def escribir(p, x):
    w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
for k in claves:
    with tempfile.TemporaryDirectory() as td:
        a, b, c = (os.path.join(td, n) for n in ('a.wav', 'b.wav', 'c.wav'))
        subprocess.run([sys.executable, '-m', 'piper', '-m', modelo, '-f', a, '--length-scale', '1.18', '--noise-scale', '0.55', '--noise-w', '0.6'], input=textos[k].encode('utf-8'), check=True, stderr=subprocess.DEVNULL)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', a, '-af', 'aresample=%d,rubberband=pitch=0.80:tempo=1.0' % SR, '-ac', '1', b], check=True)
        x = leer(b); t = np.arange(len(x)) / SR
        env = np.sqrt(np.convolve(x * x, np.ones(441) / 441, 'same')); env /= env.max() + 1e-9
        rng = np.random.default_rng(7)
        jit = np.convolve(rng.standard_normal(len(x)), np.ones(400) / 400, 'same'); jit /= np.abs(jit).max() + 1e-9
        am = 1 + 0.22 * np.sin(2 * np.pi * (46 * t + 3 * np.cumsum(jit) / SR)) * np.clip(env * 3, 0, 1)
        y = x * am
        n = rng.standard_normal(len(x)); n = n - np.convolve(n, np.ones(9) / 9, 'same')
        y += 0.05 * n * env
        y = np.tanh(2.0 * y / (np.abs(y).max() + 1e-9)) / np.tanh(2.0)
        y = np.concatenate([np.zeros(int(0.15 * SR)), y, np.zeros(int(0.6 * SR))])
        escribir(c, y * 0.8)
        af = ('highpass=f=60,equalizer=f=115:t=q:w=1:g=5,equalizer=f=420:t=q:w=1.2:g=-2.5,equalizer=f=2600:t=q:w=1:g=2,'
              'acompressor=threshold=-20dB:ratio=3:attack=8:release=160:makeup=2,aecho=0.85:0.55:38|74:0.16|0.09,loudnorm=I=-16:TP=-1.5:LRA=9')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', c, '-af', af, '-ar', str(SR), '-ac', '1', os.path.join(out, k + '.wav')], check=True)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(out, k + '.wav')], capture_output=True, text=True).stdout)
    print('%-20s %.2f s' % (k, d), flush=True)

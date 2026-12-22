"""One-off fixes to the prebuilt Academy course bundles (Dec 2026).

1. Lesson widgets kept state across lessons (model answers already revealed,
   answers pre-selected). Remount per lesson / reset on lesson change.
2. Correct answer was always the first option. Shuffle choices deterministically.
3. Foundations quiz distractors were implausible. Rewritten.
4. Lesson and course durations were 5-8x the real content. Set from measured length.
"""
import json, re, subprocess, os, math
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'shadcn-ui', 'public')
A = os.path.join(ROOT, 'assets')
BUNDLE = os.path.join(A, 'AcademyPages-DVAoT1cs.js')
t = open(BUNDLE, encoding='utf-8').read()

def sub1(old, new, count=1):
    global t
    n = t.count(old)
    assert n == count, (n, count, old[:90])
    t = t.replace(old, new)

# ---------- 1. per-lesson state ----------
sub1('e.jsx(Ue,{lesson:o}),e.jsx(Fe,{lessonId:o.id})', 'e.jsx(Ue,{lesson:o},"ue-"+o.id),e.jsx(Fe,{lessonId:o.id},"fe-"+o.id)')
sub1('e.jsx(Be,{lesson:o})', 'e.jsx(Be,{lesson:o},"be-"+o.id)')
sub1('e.jsx(Je,{lesson:n})', 'e.jsx(Je,{lesson:n},"je-"+n.id)')
sub1('e.jsx(na,{lesson:n})', 'e.jsx(na,{lesson:n},"na-"+n.id)')
sub1('ue[n.id]&&e.jsx(ea,{checkpoint:ue[n.id]})', 'ue[n.id]&&e.jsx(ea,{checkpoint:ue[n.id]},"ea-"+n.id)')
# Ve (Deep Dive five checks): reset when the lesson label changes
sub1('function Ve({questions:s,label:a,onMiss:t}){const[i,r]=u.useState({}),[d,c]=u.useState({}),l=Object.keys(i).length;return',
     'function Ve({questions:s,label:a,onMiss:t}){const[i,r]=u.useState({}),[d,c]=u.useState({}),l=Object.keys(i).length;u.useEffect(()=>{r({}),c({})},[a]);return')
# ia (Builder five checks): reset when the lesson changes
sub1('function ia({lesson:s,onMiss:a}){const[t,i]=u.useState({}),[r,d]=u.useState({});return',
     'function ia({lesson:s,onMiss:a}){const[t,i]=u.useState({}),[r,d]=u.useState({});u.useEffect(()=>{i({}),d({})},[s.id]);return')
# te (Builder phase check): reset when the phase changes
sub1('function te({phase:s}){const a=ra[s],t=a.lessons.flatMap(o=>o.questions).slice(0,6),[i,r]=u.useState({}),[d,c]=u.useState(!1),l=t.filter((o,n)=>i[n]===o.answer).length;return',
     'function te({phase:s}){const a=ra[s],t=a.lessons.flatMap(o=>o.questions).slice(0,6),[i,r]=u.useState({}),[d,c]=u.useState(!1),l=t.filter((o,n)=>i[n]===o.answer).length;u.useEffect(()=>{r({}),c(!1)},[s]);return')

# ---------- 2. deterministic shuffle ----------
helper = ('function __sh(a,k){if(!Array.isArray(a)||a.length<2)return a;let h=7;k=String(k||"");'
          'for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))|0;h=Math.abs(h);const n=a.length,r=h%n,'
          'b=a.slice(r).concat(a.slice(0,r));return(h>>4)&1?b.reverse():b}')
first_import_end = t.find('from"./course-learning-ClaCTfDl.js";') + len('from"./course-learning-ClaCTfDl.js";')
if '__sh(' not in t:
    t = t[:first_import_end] + helper + t[first_import_end:]
sub1('s.choices.map(([c,l])=>e.jsxs("label",{className:a===c', '__sh(s.choices,s.id).map(([c,l])=>e.jsxs("label",{className:a===c')
sub1('o.choices.map(([p,g])=>e.jsxs("label",{className:i[n]===p', '__sh(o.choices,o.prompt).map(([p,g])=>e.jsxs("label",{className:i[n]===p', count=2)
sub1('c.choices.map(([o,n])=>e.jsxs("label",{className:a[l]===o', '__sh(c.choices,c.prompt).map(([o,n])=>e.jsxs("label",{className:a[l]===o')
sub1('c.choices.map(([o,n])=>e.jsxs("label",{className:t[l]===o', '__sh(c.choices,c.prompt).map(([o,n])=>e.jsxs("label",{className:t[l]===o')
sub1('d.choices.map(([l,o])=>e.jsxs("label",{className:s[c]===l', '__sh(d.choices,d.prompt).map(([l,o])=>e.jsxs("label",{className:s[c]===l')

# ---------- 3. Foundations questions ----------
Q = json.load(open(os.path.join(os.path.dirname(__file__), 'foundations_questions.json'), encoding='utf-8'))
def js(s): return json.dumps(s, ensure_ascii=False)
T_START = t.find('T=[{id:"literacy"')
for lid, q in Q['questions'].items():
    i = t.find('{id:"' + lid + '",number:', T_START); assert i > 0, lid
    nxt = t.find(',number:"', i + 20); end = t.rfind('{id:"', i, nxt) if nxt > 0 else len(t)
    seg = t[i:end]
    m = re.search(r'choices:(\[\[.*?\]\]),answer:"(\w+)",feedback:(".*?")(?=[,}])', seg, re.S)
    assert m, lid
    new_seg = seg[:m.start()] + 'choices:' + js(q['choices']) + ',answer:"' + m.group(2) + '",feedback:' + js(q['feedback']) + seg[m.end():]
    t = t[:i] + new_seg + t[end:]
for old, new in Q['capstone_options'].items():
    sub1(js(old), js(new))

# ---------- 4. durations ----------
D = json.load(open(os.path.join(os.path.dirname(__file__), 'durations.json')))
def set_durations(array_start, mins):
    global t
    i = t.find(array_start); assert i >= 0
    for m_ in mins:
        j = t.find('duration:"', i); k = t.find('"', j + 10)
        t = t[:j] + f'duration:"{m_} min"' + t[k + 1:]
        i = j + 10
for start, key in [('T=[{id:"literacy"', 'F'), ('C=[{id:"frame"', 'D'), ('S=[{id:"problem"', 'B')]:
    set_durations(start, D[key]['lessons'])
for old, new in D['phrases'].items():
    t = t.replace(old, new)
open(BUNDLE, 'w', encoding='utf-8').write(t)
print('bundle patched')

# course-learning bundle and static pages
for rel in ['assets/course-learning-ClaCTfDl.js', 'academy/index.html', 'academy/courses/index.html',
            'academy/courses/ai-foundations/index.html', 'academy/courses/ai-deep-dive/index.html', 'academy/courses/ai-builder/index.html']:
    p = os.path.join(ROOT, rel); s = open(p, encoding='utf-8').read(); o = s
    for old, new in D['phrases'].items(): s = s.replace(old, new)
    key = {'ai-foundations': 'F', 'ai-deep-dive': 'D', 'ai-builder': 'B'}.get(rel.split('/')[-2])
    if key:
        mins = D[key]['lessons']
        s = re.sub(r'(Lesson 01 of 12 · )\d+ min', lambda m: f'{m.group(1)}{mins[0]} min', s)
        it = iter(mins)
        s = re.sub(r'(?<!of 12 · )\b\d{2} min\b', lambda m: f'{next(it)} min', s, count=12)
    if s != o: open(p, 'w', encoding='utf-8').write(s); print('updated', rel)

# Foundations enhancement: stop rewriting the duration to 8-10 hours; fix completion wiring
p = os.path.join(A, 'foundations-enhancement.js'); s = open(p, encoding='utf-8').read()
s = s.replace('"12 lessons · 8–10 hours · 100% browser-based"', '"' + D['phrases']['12 lessons · 4–5 hours · 100% browser-based'] + '"')
s = s.replace('"This is an 8–10 hour guided foundation:"', '"' + D['phrases']['This is a 4–5 hour guided foundation:'] + '"')
old_wire_start = s.find('    // "Mark lesson complete"')
old_wire_end = s.find('    // "Reset local progress"')
assert old_wire_start > 0 and old_wire_end > old_wire_start
new_wire = '''    // Lesson footer and capstone buttons. "Mark lesson complete", "Next lesson",
    // "Review course" and "Mark course complete" all record the current lesson.
    // Delegated in the capture phase so the active lesson is read before React navigates.
    if (!document.documentElement.dataset.fdnWired) {
      document.documentElement.dataset.fdnWired = "1";
      document.addEventListener("click", (ev) => {
        const btn = ev.target && ev.target.closest && ev.target.closest("#foundations-lesson footer .academy-actions button, .foundations-action-plan .academy-actions button");
        if (!btn) return;
        const label = (btn.textContent || "").trim();
        if (!/Mark lesson complete|Completed|Next lesson|Review course|Mark course complete/.test(label)) return;
        const prog = loadProgress() || { currentLesson: 0, completed: [] };
        const idx = getCurrentLessonIndex();
        if (!prog.completed.includes(idx)) prog.completed.push(idx);
        prog.currentLesson = /Next lesson/.test(label) ? Math.min(idx + 1, lessonTitles.length - 1) : idx;
        saveProgress(prog);
        setTimeout(refreshProgress, 0);
      }, true);
    }

'''
s = s[:old_wire_start] + new_wire + s[old_wire_end:]
open(p, 'w', encoding='utf-8').write(s); print('enhancement patched')

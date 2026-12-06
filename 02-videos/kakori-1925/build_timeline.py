#!/usr/bin/env python3
"""Builds src/videos/kakori-1925/timeline.json from vo/words.json (every event anchored to a spoken word)."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(f'{H}/vo/words.json'))
OUT = f'{H}/../../00-setup/engine/src/videos/kakori-1925/timeline.json'
def w(word, n=1, end=False):
    k = 0
    for x in W:
        if x['word'].lower().rstrip(',.') == word.lower():
            k += 1
            if k == n: return round(x['end' if end else 'start'], 3)
    raise KeyError(f'{word}#{n}')
VOICE = W[-1]['end']; DUR = round(VOICE + 1.0, 3)
ev = {}
def T(id, t, text, cps, ding=False): ev[id] = {'kind': 'type', 't': round(t, 3), 'text': text, 'cps': cps, 'ding': ding}
def R(id, t, t2, a, b): ev[id] = {'kind': 'roll', 't': round(t, 3), 't2': round(t2, 3), 'from': a, 'to': b}
def E(id, kind, t, dur=0.5): ev[id] = {'kind': kind, 't': round(t, 3), 'dur': dur}
# ---- chapter 1: the chain ----
T('A_cid', 0.05, 'C.I.D. - UNITED PROVINCES', 34)
T('A_day', w('ninth'), '9 AUGUST', 20)
R('A_year', w('nineteen'), w('twenty-five') + 0.35, 1920, 1925)
E('A_ul', 'draw', w('twenty-five', end=True) - 0.1, 0.4)
E('B_map', 'focus', w('Near'))
T('B_kak', w('Kakori'), 'KAKORI', 18)
E('B_route', 'draw', 3.0, 1.5)
T('B_chain', w('pulls'), 'CHAIN PULLED', 22)
E('B_circle', 'draw', w('chain'), 0.5)
E('C_train', 'drop', w('train'))
T('C_l1', w('train') + 0.35, '8 DOWN PASSENGER', 26)
T('C_l2', w('halt'), 'KAKORI - 9 AUG 1925', 28)
E('C_halt', 'hit', w('halt'))
T('C_men', w('Ten'), '10 MEN - ARMED', 20, True)
E('C_ul', 'draw', w('pistols'), 0.3)
E('D_chest', 'drop', w('cash'))
E('D_circle', 'draw', w('chest'), 0.5)
T('D_lab', w('chest') + 0.2, 'GOVT. CASH CHEST', 26)
T('E_h1', w('Hindustan'), 'HINDUSTAN REPUBLICAN ASSOCIATION', 28)
T('E_h2', w('Association'), 'H.R.A. - UNITED PROVINCES', 30)
T('E_h3', w('needed'), 'MOTIVE: MONEY FOR WEAPONS', 26, True)
E('E_ul', 'draw', w('fight'), 0.35)
E('F_bis', 'drop', w('Ram'))
T('F_bl1', w('Prasad'), 'RAM PRASAD BISMIL', 28)
T('F_bl2', w('Bismil') + 0.15, 'LEADER - POET', 24)
E('F_ash', 'drop', w('Ashfaqulla'))
T('F_al1', w('Ashfaqulla') + 0.12, 'ASHFAQULLA KHAN', 28)
E('F_str', 'draw', w('Khan'), 0.4)
E('G_strike', 'draw', w('open'), 0.3)
E('G_card', 'drop', w('about') - 0.1)
ev['G_num'] = {'kind': 'draw', 't': w('four'), 't2': w('rupees'), 'from': 0, 'to': 4601}
T('G_annas', w('rupees') + 0.25, '15 ANNAS - 6 PIES', 24)
E('H_shot', 'hit', w('off'), 0.45)
E('H_card', 'drop', w('passenger') - 0.05)
T('H_name', w('Ahmad'), 'AHMAD ALI', 18)
T('H_role', w('fell'), 'PASSENGER - KILLED', 26)
# ---- chapter 2: the rope ----
E('I_burn', 'hit', w('The', 4))
E('I_card', 'drop', w('About') - 0.15)
ev['I_num'] = {'kind': 'draw', 't': w('forty'), 't2': w('forty') + 0.6, 'from': 0, 'to': 40}
E('I_stamp', 'hit', w('arrested'))
E('J_card', 'drop', w('More'))
T('J_t1', w('two'), 'OVER TWO DOZEN ACCUSED', 30)
T('J_t2', w('trial'), 'TRIAL - LUCKNOW', 22, True)
T('K_month', w('December'), 'DECEMBER', 18)
R('K_year', w('nineteen', 2), w('twenty-seven') + 0.35, 1925, 1927)
E('L_jails', 'focus', w('hanged'))
JAILS = [('P1', 'Bismil', 2, 'GORAKHPUR - 19 DEC'), ('P2', 'Ashfaqulla', 2, 'FAIZABAD - 19 DEC'), ('P3', 'Rajendra', 1, 'GONDA - 17 DEC'), ('P4', 'Roshan', 1, 'NAINI - 19 DEC')]
for id, word, n, lab in JAILS:
    E(f'M_{id}', 'drop', w(word, n)); T(f'M_{id}l', w(word, n) + 0.3, lab, 30)
E('M_s1', 'draw', w('Ashfaqulla', 2) + 0.25, 0.4); E('M_s2', 'draw', w('Rajendra') + 0.25, 0.4); E('M_s3', 'draw', w('Roshan') + 0.1, 0.4)
E('N_azad', 'drop', w('One') + 0.3)
E('N_stamp', 'hit', w('caught'))
T('N_name', w('Chandrashekhar'), 'CHANDRASHEKHAR AZAD', 30)
E('O_wide', 'focus', w('robbery'))
E('O_pen', 'draw', w('small'), 0.5)
T('P_hindu', w('Hindu'), 'HINDU POET', 24)
T('P_muslim', w('Muslim'), 'MUSLIM POET', 24)
E('P_stamp', 'hit', w('day'))
# ---- sfx (gains from the style bible) ----
sfx = [{'t': 0, 'name': 'projector', 'gain': -27, 'loop': True}]
S = lambda t, n, g: sfx.append({'t': round(t, 3), 'name': n, 'gain': g})
for t in [2.45, 5.5, 11.75, 13.4, 19.15, 23.35, 25.2, 26.95, 31.2]: S(t, 'whip', -17)   # camera glides
for t in [33.5, 41.4, 50.75, 52.85]: S(t, 'whip', -14)                                    # long glides
for t in [36.9, 39.45, 43.45, 45.55, 47.55]: S(t, 'whip', -18)
for k, e in ev.items():
    if e['kind'] == 'drop': S(e['t'] - 0.05, 'paper', -15); S(e['t'] + 0.25, 'pin', -20)
    if e['kind'] == 'draw' and k.endswith(('circle', 'ul', 'strike', 'pen')): S(e['t'], 'pen', -15)
    if k.startswith(('F_str', 'M_s')): S(e['t'], 'string', -15)
for k in ['A_year', 'K_year']: S(ev[k]['t2'], 'stamp', -14)
for k in ['B_kak']: S(ev[k]['t'], 'beep', -24)
S(w('screeches') - 0.1, 'screech', -16); S(w('halt'), 'stamp', -16)
S(w('off'), 'burst', -12); S(w('off') + 0.02, 'boom', -17); S(w('off'), 'flash', -20)
S(ev['I_burn']['t'] - 0.1, 'flash', -16)
for k, n in [('G_num', 14), ('I_num', 10)]:
    e = ev[k]
    for i in range(n): S(e['t'] + (e['t2'] - e['t']) * (1 - (1 - i / n) ** 2), 'tick', -20)
    S(e['t2'], 'beep', -24)
for k in ['I_stamp', 'N_stamp', 'P_stamp']: S(ev[k]['t'], 'stamp', -10)
for i in range(4): S(ev['L_jails']['t'] + i * 0.2, 'beep', -26)
json.dump({'fps': 30, 'duration': DUR, 'voice': VOICE, 'ev': ev, 'sfx': sorted(sfx, key=lambda s: s['t'])}, open(OUT, 'w'), indent=1)
print('timeline ok', DUR, 's,', len(ev), 'events,', len(sfx), 'sfx')

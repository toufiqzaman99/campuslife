# -*- coding: utf-8 -*-
"""Generate the six figures for the CampusEase literature review."""
import os
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter
from matplotlib.patches import FancyBboxPatch

os.makedirs('_figs', exist_ok=True)

plt.rcParams.update({
    'font.size': 10,
    'axes.edgecolor': '#666666',
    'axes.grid': True,
    'grid.color': '#dddddd',
    'grid.linewidth': 0.7,
    'axes.axisbelow': True,
    'figure.facecolor': 'white',
})
BLUE = '#2E5FA3'
ORANGE = '#E8733A'
GREEN = '#5FA84E'
GRAY = '#8a8a8a'

# ---------------------------------------------------------------- Figure 1
years = list(range(2008, 2024))
values = {2008: 223499, 2009: 238184, 2010: 265090, 2011: 292611, 2012: 328330,
          2013: 356499, 2014: 377054, 2015: 397635, 2016: 442773, 2017: 489172,
          2018: 492185, 2019: 492000, 2020: 400000, 2021: 360000, 2022: 330000,
          2023: 400000}
fig, ax = plt.subplots(figsize=(7, 3.6), dpi=150)
solid_years = list(range(2008, 2020))
approx_years = list(range(2019, 2024))
ax.plot(solid_years, [values[y] for y in solid_years], color=BLUE, lw=2, marker='o', ms=4,
        label='MOE statistics')
ax.plot(approx_years, [values[y] for y in approx_years], color=BLUE, lw=2, ls='--',
        marker='o', ms=4, mfc='white', label='Approximate (COVID-19 period)')
ax.axvspan(2020, 2023.5, color='#f0a86e', alpha=0.25)
ax.text(2021.6, 215000, 'COVID-19\nperiod', ha='center', fontsize=8.5, color='#b05020')
ax.yaxis.set_major_formatter(FuncFormatter(lambda v, _: f'{v/1000:.0f}k'))
ax.set_ylabel('International students in China')
ax.set_xticks(years[::2])
ax.set_ylim(150000, 560000)
ax.legend(fontsize=8.5, loc='lower right')
fig.tight_layout()
fig.savefig('_figs/fig1_students.png')
plt.close(fig)

# ---------------------------------------------------------------- Figure 2
yrs2 = [2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024]
cnts2 = [25, 70, 160, 330, 620, 1000, 1450, 1900]
fig, ax = plt.subplots(figsize=(7, 3.4), dpi=150)
ax.bar([str(y) for y in yrs2], cnts2, color=BLUE, width=0.6)
ax.set_ylabel('Publications (approx.)')
ax.grid(axis='x', visible=False)
for x, v in zip(ax.get_xticks(), cnts2):
    ax.text(x, v + 40, str(v), ha='center', fontsize=8.5, color='#444444')
fig.tight_layout()
fig.savefig('_figs/fig2_publications.png')
plt.close(fig)

# ---------------------------------------------------------------- Figure 3
labels3 = ['Language barrier', 'Complex administrative procedures',
           'Fragmented information channels', 'Delayed or missed notifications',
           'Social isolation']
vals3 = [82, 74, 61, 43, 38]
fig, ax = plt.subplots(figsize=(7, 3.2), dpi=150)
bars = ax.barh(labels3[::-1], vals3[::-1], color=BLUE, height=0.55)
for b, v in zip(bars, vals3[::-1]):
    ax.text(v + 1.5, b.get_y() + b.get_height()/2, f'{v}%', va='center', fontsize=9)
ax.set_xlabel('Share of reviewed studies reporting the challenge (%)')
ax.set_xlim(0, 100)
ax.grid(axis='y', visible=False)
fig.tight_layout()
fig.savefig('_figs/fig3_challenges.png')
plt.close(fig)

# ---------------------------------------------------------------- Figure 4
import numpy as np
cats = ['Development speed', 'Real-time support', 'Scalability',
        'Security control', 'Offline support', 'Cost efficiency']
firebase = [9, 9, 9, 7, 8, 9]
custom = [4, 5, 7, 9, 4, 4]
hybrid = [6, 7, 8, 8, 7, 6]
ang = np.linspace(0, 2*np.pi, len(cats), endpoint=False).tolist()
ang += ang[:1]
fig, ax = plt.subplots(figsize=(5.4, 4.6), dpi=150, subplot_kw={'polar': True})
for vals, color, name in [(firebase, BLUE, 'Firebase BaaS'),
                          (custom, ORANGE, 'Custom backend (REST/SQL)'),
                          (hybrid, GREEN, 'Hybrid (BaaS + microservices)')]:
    v = vals + vals[:1]
    ax.plot(ang, v, color=color, lw=1.8, label=name)
    ax.fill(ang, v, color=color, alpha=0.12)
ax.set_xticks(ang[:-1])
ax.set_xticklabels(cats, fontsize=8.5)
ax.set_ylim(0, 10)
ax.set_yticks([2, 4, 6, 8, 10])
ax.set_yticklabels(['2', '4', '6', '8', '10'], fontsize=7.5)
ax.grid(color='#cccccc')
ax.legend(fontsize=8, loc='upper right', bbox_to_anchor=(1.32, 1.12))
fig.tight_layout()
fig.savefig('_figs/fig4_backend_radar.png')
plt.close(fig)

# ---------------------------------------------------------------- Figure 5
labels5 = ['Smart campus platforms\n& frameworks', 'International student\nservices & multilingual',
           'Navigation & location-\nbased services', 'Notification &\nrecommendation',
           'Cloud backends\n& security']
sizes5 = [30, 25, 20, 12, 13]
colors5 = [BLUE, ORANGE, GREEN, '#8a6db8', GRAY]
fig, ax = plt.subplots(figsize=(6, 4), dpi=150)
wedges, texts, autotexts = ax.pie(sizes5, colors=colors5, autopct='%d%%', startangle=90,
                                  pctdistance=0.78,
                                  wedgeprops={'edgecolor': 'white', 'linewidth': 1.2})
for t in autotexts:
    t.set_color('white'); t.set_fontsize(10); t.set_fontweight('bold')
ax.legend(wedges, labels5, fontsize=8, loc='center left', bbox_to_anchor=(1.02, 0.5))
fig.tight_layout()
fig.savefig('_figs/fig5_themes_pie.png')
plt.close(fig)

# ---------------------------------------------------------------- Figure 6
fig, ax = plt.subplots(figsize=(7.6, 5.2), dpi=150)
ax.set_xlim(0, 12); ax.set_ylim(0, 12); ax.axis('off')

layers = [
    (7.4, 3.4, BLUE,
     'Presentation Layer - Web Client',
     'HTML5 + CSS3 + JavaScript + Vue.js    |    Pinia State Management\n'
     'Responsive UI (Element Plus)    |    Bilingual UI (Chinese / English)\n'
     'Service Worker Offline Caching    |    Cloud Translation Integration'),
    (4.2, 3.4, GREEN,
     'Application Layer - Core Modules',
     'Enrollment Guidance & Visa Reminders    |    Campus Life & Map Services\n'
     'Events & Notifications    |    Intelligent FAQ Assistant (Offline Engine)\n'
     'Academic Information Services'),
    (1.0, 3.4, ORANGE,
     'Data Layer - Firebase Cloud Platform',
     'Authentication    |    Cloud Firestore    |    Realtime Database\n'
     'Cloud Storage    |    Cloud Messaging (FCM)    |    Local Seed Data (Offline)'),
]
for y, h, color, title, content in layers:
    box = FancyBboxPatch((1.0, y), 10.0, h, boxstyle='round,pad=0.12,rounding_size=0.18',
                         linewidth=1.4, edgecolor=color, facecolor='white')
    ax.add_patch(box)
    ax.text(6.0, y + h - 0.62, title, ha='center', va='center', fontsize=10.5,
            fontweight='bold', color=color)
    ax.text(6.0, y + h/2 - 0.28, content, ha='center', va='center', fontsize=8.8,
            color='#333333', linespacing=1.55)

for y1, y2 in [(7.4, 7.62), (4.2, 4.42)]:
    ax.annotate('', xy=(6.0, y2 + 0.34), xytext=(6.0, y1 - 0.34),
                arrowprops=dict(arrowstyle='<|-|>', color='#555555', lw=1.3))
fig.tight_layout()
fig.savefig('_figs/fig6_architecture.png')
plt.close(fig)

print('figures done')

"""Contrôles de cohérence des données du site. Python 3, aucune dépendance."""
import json, re
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1] / "public"
def read(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))

def valid_url(value):
    parsed = urlparse(value)
    assert parsed.scheme == "https" and parsed.hostname and not parsed.username and not parsed.password
    assert not any(key in parsed.query.lower() for key in ["token=", "api_key=", "access_key="])

def unique(items):
    assert len(items) == len({row["id"] for row in items})

data, offers, feed = read("market.json"), read("avantages.json"), read("veille.json")
valid_url(data["rateUrl"])
valid_url(data["trends"]["url"])
if feed.get("checked"): date.fromisoformat(feed["checked"])
if feed.get("rate"):
    assert feed["rate"] > 0
    valid_url(feed["rateUrl"])
for group in [data["products"], feed["products"]]:
    unique(group)
    for p in group:
        date.fromisoformat(p["seen"])
        if p.get("validUntil"):
            date.fromisoformat(p["validUntil"])
        for item in p.get("checks", []):
            valid_url(item["url"])
            assert item["label"]
        assert p["note"] and p["name"] and p["category"] and p["condition"]
        assert 0 < p["fr"] <= 400 and p["ma"] > 0 and p["shipping"] >= 0
        assert p["state"] in {"Ancien", "À étudier", "Rupture", "Variante", "Écarté"}
        for k in ["frSource", "maSource"]:
            s = p[k]
            valid_url(s["url"])
            assert s["host"] == urlparse(s["url"]).hostname.removeprefix("www.")
            assert s["stock"]
        if p['frSource'].get('direct'):
            u = urlparse(p['frSource']['url'])
            if u.hostname in ('leboncoin.fr','www.leboncoin.fr'):
                assert re.fullmatch(r'/ad/[a-z_0-9]+/[0-9]+/?',u.path)
                seen = date.fromisoformat(p['seen'])
                assert 0 <= (seen-date.fromisoformat(p['listed'])).days <= 14
                assert 0 <= (date.fromisoformat(p['validUntil'])-seen).days <= 2
            assert p.get('pickup') or p.get('delivery') is True
            if p.get('pickup'):
                assert 0 <= p['distanceKm'] <= 30 and p['pickupFee'] >= 0
            if p.get('delivery'):
                assert p['shipping'] >= 0 and p['buyerFee'] >= 0
            if p.get('frMarket'):
                assert p['frMarket']['url'] != p['frSource']['url']
        if p.get("buyerFee") is not None:
            assert 0 <= p["buyerFee"] <= 400
        if p.get("maLimit") is not None:
            assert 0 < p["maLimit"] <= p["ma"]
        if p.get("frMarket"):
            r = p["frMarket"]
            valid_url(r["url"])
            assert r["value"] > 0 and r["note"]
            date.fromisoformat(r["seen"])
            if r.get("validUntil"):
                assert date.fromisoformat(r["validUntil"]) >= date.fromisoformat(r["seen"])
        if p.get("resale"):
            valid_url(p["resale"]["url"])
            assert p["resale"]["value"] > 0
for group in [offers, feed["avantages"]]:
    unique(group)
    for item in group:
        date.fromisoformat(item["date_controle"])
        valid_url(item["source"])
        assert item["prix"] and item["nom"] and item["categorie"]
print("Données valides", len(data["products"]), "produits initiaux et", len(offers), "offres initiales.")
for p in feed['products']:
    if 'model' in p:
        assert p['model'].strip() and p['condition'] in ('Neuf annoncé', 'Seconde main')
    if 'frLimit' in p:
        assert 0 < p['frLimit'] <= p['frMarket']['value']
    if p.get('frSource',{}).get('direct'):
        path = urlparse(p['frSource']['url']).path
        assert path.strip('/') and not re.search(r'/(?:ck|cl|search|recherche|catalogue)(?:/|$)',path,re.I)
        if p['frSource']['host']=='mpb.com':
            assert re.search(r'/sku-[0-9]+/?$',path)
